// Text normalization and search ranking for the bundled 600-company dataset.
// Kept dependency-free so it runs identically in the browser and Node tests.

const GENERIC_WORDS = new Set([
  'private', 'limited', 'pvt', 'ltd', 'india', 'and', 'co', 'company', 'llp', 'inc'
])

function normalize(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\bpvt\b/g, 'private')
    .replace(/\bltd\b/g, 'limited')
    .replace(/\s+/g, ' ')
    .trim()
}

const compact = s => s.replaceAll(' ', '')

// Expand legal suffixes typed without spaces, e.g. "AarohanAgroPvtLtd".
// Runs only on compressed tokens so ordinary words inside names are untouched.
function expandCompactSuffix(term) {
  if (term.length <= 6) return term
  return term
    .replace(/privateltd$/, 'privatelimited')
    .replace(/pvtlimited$/, 'privatelimited')
    .replace(/pvtltd$/, 'privatelimited')
    .replace(/ltd$/, 'limited')
}

// Strip optional legal suffix (and optionally "india") for fuzzy comparison
// against compressed misspelled queries like "AarohanAgor" or "BluepeakInfar".
function stripLegalSuffix(normName) {
  return normName.replace(/ (private )?limited$/, '').trim()
}

function stripIndiaToken(normName) {
  return normName.replace(/\bindia\b/g, '').replace(/\s+/g, ' ').trim()
}

function indexName(raw) {
  const norm = normalize(raw)
  if (!norm) return null
  const core = stripLegalSuffix(norm)
  const coreNoIndia = stripIndiaToken(core)
  return {
    norm,
    compact: compact(norm),
    coreCompact: compact(core),
    coreNoIndiaCompact: compact(coreNoIndia),
    words: norm.split(' ')
  }
}

function indexCompanies(rows) {
  return rows.map(row => ({
    ...row,
    id: compact(normalize(row.number)),
    current: indexName(row.name),
    former: indexName(row.old)
  }))
}

// Optimal string alignment (restricted Damerau-Levenshtein) distance.
// Counts insertions, deletions, substitutions and adjacent swaps as 1 edit.
function distance(a, b) {
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i)
  let older
  for (let i = 1; i <= a.length; i++) {
    const next = [i]
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1
      next[j] = Math.min(prev[j] + 1, next[j - 1] + 1, prev[j - 1] + cost)
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        next[j] = Math.min(next[j], older[j - 2] + 1)
      }
    }
    older = prev
    prev = next
  }
  return prev[b.length]
}

// Dynamic typo budget: no fuzzy matching below 4 chars to avoid noisy hits.
function editLimit(len) {
  return len >= 8 ? 2 : len >= 4 ? 1 : 0
}

function nearDistance(a, b) {
  const limit = editLimit(a.length)
  if (!limit || Math.abs(a.length - b.length) > limit) return Infinity
  const d = distance(a, b)
  return d <= limit ? d : Infinity
}

// Match abbreviations with a single typo (e.g. "pvtd" -> "private", "lted" -> "limited").
function expandTokenTypo(part) {
  if (part.length >= 3 && part.length <= 4) {
    if (distance(part, 'pvt') <= 1) return 'private'
    if (distance(part, 'ltd') <= 1) return 'limited'
  }
  return null
}

function isGenericOnly(words) {
  return words.length > 0 && words.every(w => GENERIC_WORDS.has(w))
}

function nameMatch(indexed, qNorm, qCompact, qWords) {
  if (!indexed) return null
  const { norm, compact: key, coreCompact, coreNoIndiaCompact, words } = indexed

  // 1. Exact registered/former name match (after suffix & punctuation normalization)
  if (key === qCompact) return { rank: 0, kind: 'exact', dist: 0 }

  // 2. Strong prefix match on the spaced normalized name
  if (norm.startsWith(qNorm)) return { rank: 1, kind: 'prefix', dist: 0 }

  // 3. Prefix match without spaces (e.g. "AarohanAgro")
  if (key.startsWith(qCompact)) return { rank: 2, kind: 'prefix', dist: 0 }

  // 4. All query words match distinct company words as exact or prefix tokens
  let allExactOrPrefix = true
  let remaining = words.slice()
  for (const part of qWords) {
    const idx = remaining.findIndex(w => w.startsWith(part))
    if (idx < 0) {
      allExactOrPrefix = false
      break
    }
    remaining.splice(idx, 1)
  }
  if (allExactOrPrefix) return { rank: 3, kind: 'token', dist: 0 }

  // 5. Substring match: avoid cross-word noise on very short queries like "DL" or "Co"
  if (qWords.length === 1 && qCompact.length >= 3) {
    if (words.some(w => w.includes(qCompact))) return { rank: 4, kind: 'partial', dist: 0 }
  }
  if (qCompact.length >= 4 && key.includes(qCompact)) {
    return { rank: 4, kind: 'partial', dist: 0 }
  }

  // 6. High-confidence fuzzy match against full name, suffix-free core, or core without "India"
  let bestFull = Math.min(
    nearDistance(qCompact, key),
    nearDistance(qCompact, coreCompact),
    nearDistance(qCompact, coreNoIndiaCompact)
  )
  // Also allow compressed suffix typo matching when query ends with a legal suffix
  if (qCompact.endsWith('privatelimited')) {
    const qCore = qCompact.replace(/privatelimited$/, '')
    if (qCore.length >= 4 && key.endsWith('privatelimited')) {
      bestFull = Math.min(bestFull, nearDistance(qCore, coreCompact))
    }
  } else if (qCompact.endsWith('limited') && !qCompact.endsWith('privatelimited')) {
    const qCore = qCompact.replace(/limited$/, '')
    if (qCore.length >= 4 && key.endsWith('limited') && !key.endsWith('privatelimited')) {
      bestFull = Math.min(bestFull, nearDistance(qCore, coreCompact))
    }
  }
  if (Number.isFinite(bestFull)) {
    return { rank: 5 + bestFull * 0.05, kind: 'fuzzy', dist: bestFull }
  }

  // 7. Word-by-word fuzzy fallback (e.g. "Aarohan Indai", "Aarohan Agro Pvtd Ltd")
  remaining = words.slice()
  let totalDist = 0
  let fuzzyUsed = false
  for (const part of qWords) {
    let idx = remaining.findIndex(w => w.startsWith(part))
    if (idx < 0) {
      let bestWordIdx = -1
      let bestWordDist = Infinity
      for (let i = 0; i < remaining.length; i++) {
        const d = nearDistance(part, remaining[i])
        if (d < bestWordDist) {
          bestWordDist = d
          bestWordIdx = i
        }
      }
      if (bestWordIdx < 0) {
        const alias = expandTokenTypo(part)
        if (alias) {
          bestWordIdx = remaining.findIndex(w => w === alias)
          bestWordDist = 1
        }
      }
      if (bestWordIdx < 0) return null
      idx = bestWordIdx
      totalDist += bestWordDist
      fuzzyUsed = true
    }
    remaining.splice(idx, 1)
  }
  return {
    rank: (fuzzyUsed ? 6 : 3) + Math.min(totalDist, 9) * 0.05,
    kind: fuzzyUsed ? 'fuzzy' : 'token',
    dist: totalDist
  }
}

function searchWithMeta(rows, input, state = '', status = '') {
  const raw = String(input || '')
  const trimmed = raw.trim()
  if (trimmed.length > 120) {
    return { results: [], reason: 'too-long', query: '' }
  }

  const qNorm = normalize(trimmed)
  const qWords = qNorm ? qNorm.split(' ') : []
  const qCompact = expandCompactSuffix(compact(qNorm))

  if (trimmed && !qCompact) {
    return { results: [], reason: 'punctuation-only', query: '' }
  }

  const isCinQuery = /\d/.test(qCompact)
  if (!isCinQuery && isGenericOnly(qWords)) {
    return { results: [], reason: 'generic-only', query: qNorm }
  }

  const results = []
  let hadUnfilteredMatch = false

  for (const row of rows) {
    let rank = 0
    let oldMatch = false
    let matchType = 'all'
    let isFuzzy = false
    let editDistance = 0

    if (isCinQuery) {
      if (row.id === qCompact) {
        rank = 0
        matchType = 'exact-cin'
      } else if (row.id.startsWith(qCompact)) {
        rank = 1
        matchType = 'prefix'
      } else if (qCompact.length >= 4 && row.id.includes(qCompact)) {
        rank = 2
        matchType = 'partial'
      } else {
        const d = nearDistance(qCompact, row.id)
        if (!Number.isFinite(d)) continue
        rank = 5 + d * 0.05
        matchType = 'close-cin'
        isFuzzy = true
        editDistance = d
      }
    } else if (qCompact) {
      const cur = nameMatch(row.current, qNorm, qCompact, qWords)
      const old = nameMatch(row.former, qNorm, qCompact, qWords)
      if (!cur && !old) continue

      const curRank = cur ? cur.rank : Infinity
      const oldRank = old ? old.rank : Infinity
      oldMatch = oldRank < curRank
      const chosen = oldMatch ? old : cur
      rank = oldMatch ? chosen.rank + 0.5 : chosen.rank
      isFuzzy = chosen.kind === 'fuzzy'
      editDistance = chosen.dist

      if (chosen.kind === 'exact') matchType = oldMatch ? 'exact-former' : 'exact-name'
      else if (chosen.kind === 'prefix') matchType = oldMatch ? 'former-prefix' : 'prefix'
      else if (chosen.kind === 'fuzzy') matchType = oldMatch ? 'close-former' : 'close'
      else matchType = oldMatch ? 'former-partial' : 'partial'
    }

    hadUnfilteredMatch = true
    if ((state && state !== row.state) || (status && status !== row.status)) continue
    results.push({ ...row, rank, oldMatch, matchType, isFuzzy, editDistance })
  }

  results.sort(
    (a, b) =>
      a.rank - b.rank ||
      a.name.localeCompare(b.name) ||
      a.state.localeCompare(b.state) ||
      a.number.localeCompare(b.number)
  )

  let reason = 'ok'
  if (!results.length) {
    if (!trimmed) reason = 'filtered-out'
    else if (hadUnfilteredMatch && (state || status)) reason = 'filtered-out'
    else reason = 'no-match'
  } else if (!trimmed) {
    reason = 'empty-query'
  }

  return { results, reason, query: qNorm }
}

function search(rows, input, state = '', status = '') {
  return searchWithMeta(rows, input, state, status).results
}
