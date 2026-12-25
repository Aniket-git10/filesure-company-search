// UI rendering, URL state sync, highlighting, keyboard navigation and clipboard handling.
// Search logic lives separately in search.js.

const byId = id => document.getElementById(id)

const queryInput = byId('query')
const stateSelect = byId('region')
const statusSelect = byId('condition')
const sortSelect = byId('sort')
const resetBtn = byId('reset')
const countEl = byId('count')
const rangeNoteEl = byId('rangeNote')
const chipsEl = byId('activeFilters')
const resultsEl = byId('results')
const navEl = document.querySelector('.pagination')
const pageEl = byId('page')
const backBtn = byId('back')
const nextBtn = byId('next')
const liveEl = byId('live')
const tipsDialog = byId('tips')

const PAGE_SIZE = 12
const STATUS_CLASS = {
  'Active': 'green',
  'Strike Off': 'red',
  'Amalgamated': 'blue',
  'Under Liquidation': 'amber'
}
const dateFormat = new Intl.DateTimeFormat('en-IN', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC'
})

const COPY_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>'
const CHECK_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 13 4 4L19 7"/></svg>'

function escapeHtml(text) {
  return String(text ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function announce(message) {
  liveEl.textContent = ''
  requestAnimationFrame(() => {
    liveEl.textContent = message
  })
}

function formatDate(isoDate) {
  const parsed = new Date(isoDate)
  return Number.isNaN(parsed.getTime()) ? escapeHtml(isoDate) : dateFormat.format(parsed)
}

function formatCapital(amount) {
  const num = Number(amount)
  return Number.isFinite(num) ? '₹' + num.toLocaleString('en-IN') : 'Not listed'
}

// Compute safe highlight ranges for non-fuzzy matches only.
function highlightRanges(text, terms) {
  const lower = text.toLowerCase()
  const ranges = []
  for (const term of terms) {
    if (!term) continue
    let from = 0
    while (from < lower.length) {
      const idx = lower.indexOf(term, from)
      if (idx < 0) break
      ranges.push([idx, idx + term.length])
      from = idx + term.length
    }
  }
  if (!ranges.length) return []
  ranges.sort((a, b) => a[0] - b[0] || a[1] - b[1])
  const merged = [ranges[0]]
  for (let i = 1; i < ranges.length; i++) {
    const prev = merged[merged.length - 1]
    const cur = ranges[i]
    if (cur[0] <= prev[1]) prev[1] = Math.max(prev[1], cur[1])
    else merged.push(cur)
  }
  return merged
}

function renderHighlighted(text, terms) {
  const ranges = highlightRanges(text, terms)
  if (!ranges.length) return escapeHtml(text)
  let out = ''
  let pos = 0
  for (const [start, end] of ranges) {
    out += escapeHtml(text.slice(pos, start))
    out += '<mark>' + escapeHtml(text.slice(start, end)) + '</mark>'
    pos = end
  }
  return out + escapeHtml(text.slice(pos))
}

function getHighlightTerms(rawQuery, matchType) {
  if (!rawQuery || matchType === 'close' || matchType === 'close-former' || matchType === 'close-cin' || matchType === 'all') {
    return []
  }
  const qNorm = normalize(rawQuery)
  const qCompact = compact(qNorm)
  if (!qCompact) return []
  if (/\d/.test(qCompact)) return [qCompact]

  const words = qNorm.split(' ')
  const terms = new Set()
  for (const w of words) {
    if (w.length < 2) continue
    terms.add(w)
    if (w === 'private') terms.add('pvt')
    if (w === 'limited') terms.add('ltd')
  }
  return [...terms]
}

async function copyTextToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text)
    return true
  }
  // Fallback for non-secure contexts such as file://
  const area = document.createElement('textarea')
  area.value = text
  area.setAttribute('readonly', '')
  area.style.position = 'fixed'
  area.style.opacity = '0'
  document.body.appendChild(area)
  area.select()
  let copied = false
  try {
    copied = document.execCommand('copy')
  } finally {
    area.remove()
  }
  if (!copied) throw new Error('Clipboard unavailable')
  return true
}

function bindCopyButton(btn, cin, compactMode) {
  let resetTimer = null
  btn.addEventListener('click', async () => {
    clearTimeout(resetTimer)
    try {
      await copyTextToClipboard(cin)
      btn.classList.add('copied')
      btn.innerHTML = CHECK_ICON + (compactMode ? '<span class="copy-label">Copied</span>' : '<span>Copied CIN</span>')
      btn.setAttribute('aria-label', 'Copied CIN ' + cin)
      announce('Copied CIN ' + cin)
    } catch {
      btn.classList.remove('copied')
      btn.textContent = compactMode ? 'Select' : 'Select CIN above to copy'
      btn.setAttribute('aria-label', 'Could not copy automatically. Select ' + cin + ' to copy.')
      announce('Could not copy CIN automatically')
    }
    resetTimer = setTimeout(() => {
      btn.classList.remove('copied')
      btn.innerHTML = COPY_ICON + (compactMode ? '<span class="copy-label">Copy</span>' : '<span>Copy CIN</span>')
      btn.setAttribute('aria-label', 'Copy CIN ' + cin)
    }, 2200)
  })
}

function syncUrl() {
  try {
    const params = new URLSearchParams()
    if (queryInput.value.trim()) params.set('q', queryInput.value.trim())
    if (stateSelect.value) params.set('state', stateSelect.value)
    if (statusSelect.value) params.set('status', statusSelect.value)
    if (sortSelect.value && sortSelect.value !== 'relevance') params.set('sort', sortSelect.value)
    const next = params.toString()
    const url = location.pathname + (next ? '?' + next : '') + location.hash
    history.replaceState(null, '', url)
  } catch {
    // Ignore history API restrictions in restricted origins or file://
  }
}

function restoreFromUrl(validStates, validStatuses) {
  try {
    const params = new URLSearchParams(location.search)
    const q = params.get('q')
    const st = params.get('state')
    const status = params.get('status')
    const sort = params.get('sort')
    if (q) queryInput.value = q
    if (st && validStates.has(st)) stateSelect.value = st
    if (status && validStatuses.has(status)) statusSelect.value = status
    if (sort && ['relevance', 'name', 'newest', 'oldest'].includes(sort)) sortSelect.value = sort
  } catch {
    // Ignore invalid URL state
  }
}

if (typeof companies === 'undefined' || !Array.isArray(companies) || typeof indexCompanies !== 'function') {
  countEl.textContent = 'Data unavailable'
  announce('Company data could not be loaded.')
} else {
  const rows = indexCompanies(companies)
  const validStates = new Set(rows.map(r => r.state))
  const validStatuses = new Set(rows.map(r => r.status))

  for (const [select, values] of [
    [stateSelect, [...validStates].sort()],
    [statusSelect, [...validStatuses].sort()]
  ]) {
    for (const value of values) select.add(new Option(value, value))
  }

  let matches = []
  let lastReason = 'empty-query'
  let page = 1

  restoreFromUrl(validStates, validStatuses)

  function buildRow(r, index) {
    const wrapper = document.createElement('div')
    wrapper.className = 'company-row'
    const panelId = 'company-details-' + index

    const nameTerms = !r.oldMatch && !r.isFuzzy && !/\d/.test(normalize(queryInput.value))
      ? getHighlightTerms(queryInput.value, r.matchType)
      : []
    const formerTerms = r.oldMatch && !r.isFuzzy
      ? getHighlightTerms(queryInput.value, r.matchType)
      : []
    const cinTerms = /\d/.test(normalize(queryInput.value)) && !r.isFuzzy
      ? getHighlightTerms(queryInput.value, r.matchType)
      : []

    const notes = []
    if (r.matchType === 'exact-cin') {
      notes.push('<span class="match-pill pill-exact">Exact CIN</span>')
    }
    if (r.oldMatch && r.old) {
      notes.push('<span class="match-pill pill-former">Former name</span>')
      notes.push('<span class="match-note">Formerly ' + renderHighlighted(r.old, formerTerms) + '</span>')
    }
    if (r.isFuzzy) {
      const label = r.matchType === 'close-cin' ? 'Close CIN match — verify digits' : 'Close match — verify CIN'
      notes.push('<span class="match-pill pill-close">' + label + '</span>')
    }

    const badgeClass = STATUS_CLASS[r.status] || 'blue'
    const formattedDate = formatDate(r.date)

    wrapper.innerHTML =
      '<div class="row-bar">' +
        '<button type="button" class="row-main" aria-expanded="false" aria-controls="' + panelId + '">' +
          '<div class="company-cell">' +
            '<span class="company-name">' + renderHighlighted(r.name, nameTerms) + '</span>' +
            '<span class="cin-line"><code class="cin">' + renderHighlighted(r.number, cinTerms) + '</code></span>' +
            (notes.length ? '<div class="meta-notes">' + notes.join('') + '</div>' : '') +
          '</div>' +
          '<span class="state-cell">' + escapeHtml(r.state) + '</span>' +
          '<time class="date-cell" datetime="' + escapeHtml(r.date) + '">' + formattedDate + '</time>' +
          '<span class="badge ' + badgeClass + '">' + escapeHtml(r.status) + '</span>' +
          '<i class="chev" aria-hidden="true"></i>' +
        '</button>' +
        '<button type="button" class="copy-icon-btn" aria-label="Copy CIN ' + escapeHtml(r.number) + '" title="Copy CIN">' +
          COPY_ICON + '<span class="copy-label">Copy</span>' +
        '</button>' +
      '</div>' +
      '<div class="extra" id="' + panelId + '" hidden>' +
        '<div><span class="extra-label">Former name</span><span class="extra-value">' +
          (r.old ? renderHighlighted(r.old, formerTerms) : 'None listed') +
        '</span></div>' +
        '<div><span class="extra-label">Paid-up capital</span><span class="extra-value">' + formatCapital(r.capital) + '</span></div>' +
        '<div><span class="extra-label">Incorporated</span><span class="extra-value">' + formattedDate + ' · ' + escapeHtml(r.state) + '</span></div>' +
        '<button type="button" class="copy-btn" aria-label="Copy CIN ' + escapeHtml(r.number) + '">' +
          COPY_ICON + '<span>Copy CIN</span>' +
        '</button>' +
      '</div>'

    const trigger = wrapper.querySelector('.row-main')
    const panel = wrapper.querySelector('.extra')
    const toggle = () => {
      const open = trigger.getAttribute('aria-expanded') === 'true'
      trigger.setAttribute('aria-expanded', String(!open))
      panel.hidden = open
      wrapper.classList.toggle('is-open', !open)
    }

    trigger.addEventListener('click', toggle)
    wrapper.addEventListener('keydown', event => {
      if (event.key === 'Escape' && trigger.getAttribute('aria-expanded') === 'true') {
        event.stopPropagation()
        toggle()
        trigger.focus()
      }
    })

    bindCopyButton(wrapper.querySelector('.copy-icon-btn'), r.number, true)
    bindCopyButton(wrapper.querySelector('.copy-btn'), r.number, false)
    return wrapper
  }

  function renderChips() {
    const items = []
    if (stateSelect.value) {
      items.push({ label: 'State: ' + stateSelect.value, clear: () => { stateSelect.value = ''; update() } })
    }
    if (statusSelect.value) {
      items.push({ label: 'Status: ' + statusSelect.value, clear: () => { statusSelect.value = ''; update() } })
    }
    chipsEl.innerHTML = ''
    chipsEl.hidden = items.length === 0
    for (const item of items) {
      const chip = document.createElement('span')
      chip.className = 'chip'
      chip.textContent = item.label
      const btn = document.createElement('button')
      btn.type = 'button'
      btn.className = 'chip-remove'
      btn.setAttribute('aria-label', 'Remove filter ' + item.label)
      btn.textContent = '×'
      btn.addEventListener('click', () => {
        item.clear()
        queryInput.focus()
      })
      chip.appendChild(btn)
      chipsEl.appendChild(chip)
    }
  }

  function renderEmptyState() {
    const len = queryInput.value.trim().length
    const hasFilters = Boolean(stateSelect.value || statusSelect.value)
    let title = 'No companies found'
    let body = 'Try a distinctive word from the company name, a former name, or check the 21-character CIN.'
    const actions = []

    if (lastReason === 'too-long') {
      title = 'Search query is too long'
      body = 'You entered ' + len + ' characters. Shorten your search to 120 characters or fewer.'
      actions.push({
        label: 'Trim to 120 characters',
        primary: true,
        onClick: () => {
          queryInput.value = queryInput.value.trim().slice(0, 120)
          update()
          queryInput.focus()
        }
      })
      actions.push({ label: 'Clear search', onClick: () => clear(true) })
    } else if (lastReason === 'punctuation-only') {
      title = 'Enter a company name or CIN'
      body = 'Punctuation and symbols alone cannot match company records. Try a name like Aarohan Agro or Everline Foods.'
      actions.push({ label: 'Clear search', primary: true, onClick: () => clear(true) })
    } else if (lastReason === 'generic-only') {
      title = 'Add a distinctive company word'
      body = 'Words like Private, Limited, Pvt Ltd and India appear in hundreds of names. Include a specific name word or CIN to narrow your search.'
      actions.push({ label: 'Clear search', primary: true, onClick: () => clear(true) })
    } else if (lastReason === 'filtered-out') {
      title = 'No companies match these filters'
      body = hasFilters
        ? 'Remove one or more state/status filters to see matching companies.'
        : 'Try adjusting your search or clearing filters.'
      actions.push({ label: 'Remove filters', primary: true, onClick: () => clear(false) })
      if (queryInput.value.trim()) actions.push({ label: 'Clear all', onClick: () => clear(true) })
    } else {
      actions.push({ label: 'Clear search', primary: true, onClick: () => clear(true) })
      if (hasFilters) actions.push({ label: 'Remove filters', onClick: () => clear(false) })
    }

    const card = document.createElement('div')
    card.className = 'state-card'
    card.innerHTML = '<h3>' + escapeHtml(title) + '</h3><p>' + escapeHtml(body) + '</p><div class="state-actions"></div>'
    const actWrap = card.querySelector('.state-actions')
    for (const action of actions) {
      const btn = document.createElement('button')
      btn.type = 'button'
      btn.className = 'action-btn' + (action.primary ? ' primary' : '')
      btn.textContent = action.label
      btn.addEventListener('click', action.onClick)
      actWrap.appendChild(btn)
    }
    resultsEl.innerHTML = ''
    resultsEl.appendChild(card)
  }

  function render() {
    const total = matches.length
    const pages = Math.max(1, Math.ceil(total / PAGE_SIZE))
    if (page > pages) page = pages

    countEl.textContent = total.toLocaleString('en-IN') + ' ' + (total === 1 ? 'company' : 'companies')

    if (total > 0) {
      const startIdx = (page - 1) * PAGE_SIZE + 1
      const endIdx = Math.min(page * PAGE_SIZE, total)
      const notes = []
      if (pages > 1) notes.push('Showing ' + startIdx + '–' + endIdx)
      if (!queryInput.value.trim() && sortSelect.value === 'relevance') notes.push('sorted A–Z')
      rangeNoteEl.textContent = notes.join(' · ')
      rangeNoteEl.hidden = notes.length === 0
    } else {
      rangeNoteEl.hidden = true
    }

    navEl.hidden = pages <= 1
    pageEl.textContent = 'Page ' + page + ' of ' + pages
    backBtn.disabled = page <= 1
    nextBtn.disabled = page >= pages

    renderChips()

    if (!total) {
      renderEmptyState()
      return
    }

    resultsEl.innerHTML =
      '<div class="results-head" aria-hidden="true">' +
        '<span>Company / CIN</span>' +
        '<span>State</span>' +
        '<span>Incorporated</span>' +
        '<span>Status</span>' +
        '<span></span>' +
        '<span></span>' +
      '</div>'

    const slice = matches.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
    const frag = document.createDocumentFragment()
    slice.forEach((item, idx) => frag.appendChild(buildRow(item, idx)))
    resultsEl.appendChild(frag)
  }

  function update() {
    page = 1
    const outcome = searchWithMeta(rows, queryInput.value, stateSelect.value, statusSelect.value)
    matches = outcome.results
    lastReason = outcome.reason

    const sort = sortSelect.value
    if (sort === 'name') {
      matches.sort((a, b) => a.name.localeCompare(b.name) || a.state.localeCompare(b.state) || a.number.localeCompare(b.number))
    } else if (sort === 'newest') {
      matches.sort((a, b) => b.date.localeCompare(a.date) || a.name.localeCompare(b.name) || a.number.localeCompare(b.number))
    } else if (sort === 'oldest') {
      matches.sort((a, b) => a.date.localeCompare(b.date) || a.name.localeCompare(b.name) || a.number.localeCompare(b.number))
    }

    resetBtn.hidden = !(queryInput.value.trim() || stateSelect.value || statusSelect.value)
    syncUrl()
    render()
  }

  function clear(clearQuery) {
    if (clearQuery) queryInput.value = ''
    stateSelect.value = ''
    statusSelect.value = ''
    update()
    queryInput.focus()
  }

  byId('searchForm').addEventListener('submit', event => {
    event.preventDefault()
    queryInput.blur()
  })

  resetBtn.addEventListener('click', () => clear(true))
  queryInput.addEventListener('input', update)
  stateSelect.addEventListener('change', update)
  statusSelect.addEventListener('change', update)
  sortSelect.addEventListener('change', update)

  for (const button of document.querySelectorAll('#examples button')) {
    button.addEventListener('click', () => {
      queryInput.value = button.dataset.query || button.textContent
      stateSelect.value = ''
      statusSelect.value = ''
      update()
      queryInput.focus()
    })
  }

  for (const [btn, step] of [[backBtn, -1], [nextBtn, 1]]) {
    btn.addEventListener('click', () => {
      page += step
      render()
      byId('resultsBar').scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  byId('help').addEventListener('click', () => {
    if (typeof tipsDialog.showModal === 'function') tipsDialog.showModal()
    else tipsDialog.setAttribute('open', '')
  })

  // Keyboard navigation without interfering with browser shortcuts
  document.addEventListener('keydown', event => {
    if (tipsDialog.open || event.ctrlKey || event.altKey || event.metaKey) return
    const target = event.target
    const inField = target && (target.tagName === 'INPUT' || target.tagName === 'SELECT' || target.tagName === 'TEXTAREA')

    if (event.key === '/' && !inField) {
      event.preventDefault()
      queryInput.focus()
      queryInput.select()
      return
    }

    if (event.key === 'ArrowDown' && target === queryInput) {
      const firstRow = resultsEl.querySelector('.row-main')
      if (firstRow) {
        event.preventDefault()
        firstRow.focus()
      }
      return
    }

    if ((event.key === 'ArrowDown' || event.key === 'ArrowUp') && target && target.classList?.contains('row-main')) {
      const allRows = [...resultsEl.querySelectorAll('.row-main')]
      const idx = allRows.indexOf(target)
      if (idx >= 0) {
        const nextIdx = event.key === 'ArrowDown' ? idx + 1 : idx - 1
        if (nextIdx >= 0 && nextIdx < allRows.length) {
          event.preventDefault()
          allRows[nextIdx].focus()
        } else if (nextIdx < 0) {
          event.preventDefault()
          queryInput.focus()
        }
      }
    }
  })

  update()
}
