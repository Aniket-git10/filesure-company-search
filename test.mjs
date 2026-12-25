import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'

const { companies, rows, search, searchWithMeta } = Function(
  ['data.js', 'search.js'].map(f => readFileSync(f, 'utf8')).join('\n') +
  '\nreturn { companies, rows: indexCompanies(companies), search, searchWithMeta }'
)()

const find = (...args) => search(rows, ...args)
const meta = (...args) => searchWithMeta(rows, ...args)

let passed = 0
function check(label, fn) {
  fn()
  passed++
}

// 1. Dataset integrity against companies.csv
check('Dataset integrity matches companies.csv (600 unique records)', () => {
  const [header, ...lines] = readFileSync('companies.csv', 'utf8').trim().split(/\r?\n/)
  assert.equal(header, 'company_number,name,old_name,state,incorporated,status,paid_up_capital_inr')
  assert.equal(lines.length, 600)
  assert.equal(companies.length, 600)
  assert.equal(new Set(rows.map(r => r.number)).size, 600)
  for (let i = 0; i < lines.length; i++) {
    const [number, name, old, state, date, status, capital] = lines[i].split(',')
    assert.deepEqual(companies[i], { number, name, old, state, date, status, capital: Number(capital) })
  }
})

// 2. Empty and whitespace-only queries
check('Empty and whitespace queries return all 600 records', () => {
  for (const q of ['', '   ', '\t\n']) {
    const m = meta(q)
    assert.equal(m.results.length, 600)
    assert.equal(m.reason, 'empty-query')
  }
})

// 3. Every CIN, every registered name, every former name
check('Every CIN returns itself first as exact-cin (600/600)', () => {
  for (const r of rows) {
    const res = find(r.number)
    assert.equal(res[0].number, r.number)
    assert.equal(res[0].matchType, 'exact-cin')
    assert.equal(res[0].rank, 0)
  }
})

check('Every registered company name returns itself as exact rank 0 (600/600)', () => {
  for (const r of rows) {
    const res = find(r.name)
    assert(res.some(x => x.number === r.number && x.rank === 0 && x.matchType === 'exact-name'), r.name)
  }
})

check('Every former name returns itself with rank <= 0.5 (90/90)', () => {
  let count = 0
  for (const r of rows) {
    if (!r.old) continue
    count++
    const res = find(r.old)
    assert(res.some(x => x.number === r.number && x.rank <= 0.5), `${r.old} -> ${r.number}`)
  }
  assert.equal(count, 90)
})

// 4. Prompt-specified regression examples
check('Prompt example 1: Aarohan Agro returns 3 companies at prefix rank 1', () => {
  const res = find('Aarohan Agro')
  assert.equal(res.length, 3)
  assert(res.every(x => x.rank === 1 && x.name.startsWith('Aarohan Agro')))
})

check('Prompt example 2: Aarohan Agro Pvt Ltd returns 2 exact matches', () => {
  const res = find('Aarohan Agro Pvt Ltd')
  assert.equal(res.length, 2)
  assert(res.every(x => x.rank === 0 && x.matchType === 'exact-name'))
  assert.deepEqual(res.map(x => x.state), ['Maharashtra', 'Telangana'])
})

check('Prompt example 3: AarohanAgor regression returns all 3 Aarohan Agro companies', () => {
  const res = find('AarohanAgor')
  const matched = res.filter(x => x.name.startsWith('Aarohan Agro'))
  assert.equal(matched.length, 3)
  assert(matched.every(x => x.isFuzzy && x.matchType === 'close'))
})

check('Prompt example 4: Everline Foods matches Quillon Agro via former name', () => {
  const res = find('Everline Foods')
  assert.equal(res.length, 1)
  assert.equal(res[0].number, 'U91543WB1991PTC100411')
  assert.equal(res[0].oldMatch, true)
  assert.equal(res[0].isFuzzy, false)
})

check('Prompt example 5: Everlien Foods matches Quillon Agro as close former-name match', () => {
  const res = find('Everlien Foods')
  assert.equal(res.length, 1)
  assert.equal(res[0].number, 'U91543WB1991PTC100411')
  assert.equal(res[0].oldMatch, true)
  assert.equal(res[0].isFuzzy, true)
})

check('Prompt example 6: Exact CIN U62177TG1996PTC124660', () => {
  const res = find('U62177TG1996PTC124660')
  assert.equal(res.length, 1)
  assert.equal(res[0].rank, 0)
  assert.equal(res[0].matchType, 'exact-cin')
  assert.equal(res[0].state, 'Telangana')
  assert.equal(res[0].status, 'Amalgamated')
})

check('Prompt example 7: Transposed CIN U62177TG1996PTC124606 finds 124660 as close CIN match', () => {
  const res = find('U62177TG1996PTC124606')
  assert.equal(res[0].number, 'U62177TG1996PTC124660')
  assert.equal(res[0].matchType, 'close-cin')
  assert.equal(res[0].isFuzzy, true)
})

// 5. Normalization variations
check('Normalization: case, whitespace, punctuation, Pvt/Private, Ltd/Limited, (India)', () => {
  assert.equal(find('  aarohan   agro   pvt.  ltd.  ').length, 2)
  assert.equal(find('AAROHAN-AGRO-(PRIVATE)-LIMITED').length, 2)
  assert.equal(find('u62177-tg-1996-ptc-124660')[0].number, 'U62177TG1996PTC124660')
  assert.equal(find('Orchidale Electricals India Private Limited')[0].rank, 0)
  assert.equal(find('Everline Agro India Pvt. Ltd.')[0].rank, 0)
})

check('Compressed suffixes and optional India typos (previously 422 & 79 failures)', () => {
  assert.equal(find('AarohanAgroPvtLtd').filter(x => x.rank === 0).length, 2)
  assert.equal(find('AarohanAgorPvtLtd').length, 2)
  assert.equal(find('EverlineFoodsPvtLtd')[0].number, 'U91543WB1991PTC100411')
  assert.equal(find('EverlienFoodsPvtLtd')[0].number, 'U91543WB1991PTC100411')
  assert.equal(find('Aarohan Agro Pvtd Ltd').length, 2)

  // Sweep ALL 600 companies: compressed core without India + transposition & deletion
  for (const r of rows) {
    const core = r.name.replace(/ \(?India\)?/g, '').replace(/ (Private )?Limited$/, '').replaceAll(' ', '')
    if (core.length >= 6) {
      const swapped = core.slice(0, -2) + core[core.length - 1] + core[core.length - 2]
      assert(find(swapped).some(x => x.number === r.number), `swapped=${swapped} expected=${r.name}`)
      const deleted = core.slice(0, 3) + core.slice(4)
      assert(find(deleted).some(x => x.number === r.number), `deleted=${deleted} expected=${r.name}`)
    }
  }

  // Sweep Private Limited companies: compressed core + transposed + PvtLtd
  for (const r of rows.slice(0, 120)) {
    if (r.name.endsWith('Private Limited')) {
      const core = r.name.replace(/ (Private )?Limited$/, '').replaceAll(' ', '')
      const swapped = core.slice(0, -2) + core[core.length - 1] + core[core.length - 2] + 'PvtLtd'
      assert(find(swapped).some(x => x.number === r.number), `swapped+PvtLtd=${swapped} expected=${r.name}`)
    }
  }
})

// 6. Leading-letter swap typo sweep across every name and former name
check('Adjacent swap typo at start of every current & former name finds itself', () => {
  for (const r of rows) {
    for (const name of [r.name, r.old].filter(Boolean)) {
      const swapped = name[1] + name[0] + name.slice(2)
      assert(find(swapped).some(x => x.number === r.number), `${swapped} -> ${r.number}`)
    }
  }
})

// 7. Single-char CIN edits (substitution, transposition, deletion, spaced)
check('CIN single-character substitution, transposition, deletion & spacing (600/600)', () => {
  for (const r of rows) {
    const c = r.number
    assert(find(c.slice(0, -1) + (c.at(-1) === '0' ? '9' : '0')).some(x => x.number === c))
    assert(find(c.slice(0, 10) + c.slice(11)).some(x => x.number === c))
    if (c[16] !== c[17]) {
      const trans = c.slice(0, 16) + c[17] + c[16] + c.slice(18)
      assert(find(trans).some(x => x.number === c))
    }
  }
})

// 8. Duplicate names stay distinct records
check('All duplicate company name groups keep distinct CIN records', () => {
  const groups = new Map()
  for (const r of rows) groups.set(r.name, (groups.get(r.name) || 0) + 1)
  for (const [name, expected] of groups) {
    if (expected < 2) continue
    const exact = find(name).filter(x => x.rank === 0 && x.name === name)
    assert.equal(exact.length, expected, `${name}: expected ${expected}, got ${exact.length}`)
    assert.equal(new Set(exact.map(x => x.number)).size, expected)
  }
})

// 9. Ranking: exact CIN/name > former name > prefix > partial > fuzzy
check('Ranking prioritizes current matches over former and exact over partial', () => {
  const af = find('Aarohan Foods')
  assert.equal(af.length, 4)
  assert.equal(af[0].oldMatch, false)
  assert.equal(af[1].oldMatch, false)
  assert.equal(af[2].oldMatch, true)
  assert.equal(af[3].oldMatch, true)

  const al = find('Aarohan Agro Limited')
  assert.equal(al[0].rank, 0)
  assert.equal(al[0].name, 'Aarohan Agro Limited')
  assert(al.slice(1).every(x => x.rank === 3))
})

// 10. Generic-word & short-query noise guards
check('Generic-only queries return 0 with reason=generic-only', () => {
  for (const q of ['private', 'limited', 'india', 'pvt ltd', 'private limited', 'india pvt ltd', 'private private private', 'Co']) {
    const m = meta(q)
    assert.equal(m.results.length, 0, q)
    assert.equal(m.reason, 'generic-only', q)
  }
})

check('Short noisy queries avoid cross-word or digit floods', () => {
  assert.equal(find('DL').length, 0)
  assert.equal(find('x').length, 0)
  assert.equal(find('1').length, 0)
  assert.equal(find('0').length, 0)
  assert.equal(find('MH2007')[0].number, 'U67246MH2007PTC135483')
  assert.equal(find('124660')[0].number, 'U62177TG1996PTC124660')
})

// 11. Invalid, punctuation-only, random & oversized inputs
check('Invalid, punctuation-only, unrelated and long inputs return clean metadata', () => {
  assert.equal(meta('!!!').reason, 'punctuation-only')
  assert.equal(meta('--- () &').results.length, 0)
  assert.equal(meta('x'.repeat(121)).reason, 'too-long')
  assert.equal(meta('x'.repeat(500)).results.length, 0)
  assert.equal(meta('zzzqqqq').reason, 'no-match')
  assert.equal(meta('zzzqqqq').results.length, 0)
  assert.equal(meta('<script>alert(1)</script>').results.length, 0)
})

// 12. State & status filters + filtered-out metadata
check('State and status filter combinations return exact expected records', () => {
  const m1 = meta('', 'Maharashtra', 'Active')
  assert(m1.results.length > 0)
  assert(m1.results.every(x => x.state === 'Maharashtra' && x.status === 'Active'))

  const m2 = meta('Aarohan Agro', 'Telangana', 'Amalgamated')
  assert.equal(m2.results.length, 1)
  assert.equal(m2.results[0].number, 'U62177TG1996PTC124660')

  const m3 = meta('Aarohan Agro', 'Delhi', 'Active')
  assert.equal(m3.results.length, 0)
  assert.equal(m3.reason, 'filtered-out')
})

// 13. Measure average search latency
const benchQueries = ['', 'Aarohan Agro', 'AarohanAgor', 'Everlien Foods', 'U62177TG1996PTC124606', 'Orchidale Electircals', 'zzzqqqq']
const timings = []
for (const q of benchQueries) {
  const t0 = performance.now()
  for (let i = 0; i < 50; i++) find(q)
  timings.push([q, (performance.now() - t0) / 50])
}
const maxMs = Math.max(...timings.map(([, ms]) => ms))
assert(maxMs < 25, `Search too slow: ${maxMs.toFixed(2)}ms`)

console.log(`Passed ${passed}/${passed} test groups (600 records, former names, CINs, duplicate groups, compressed/suffix typos, filters & edge cases).`)
console.log('Average latency per query (50 runs each):')
for (const [q, ms] of timings) {
  console.log(`  ${JSON.stringify(q).padEnd(26)} ${ms.toFixed(3)} ms`)
}
