# FileSure company search

A fast, zero-dependency company search interface built over the 600 fictional Indian companies in the [assignment CSV](https://careers.filesure.in/public/data/companies.csv).

**Live demo:** [https://aniket-git10.github.io/filesure-company-search/](https://aniket-git10.github.io/filesure-company-search/)  
**Repository:** [https://github.com/Aniket-git10/filesure-company-search](https://github.com/Aniket-git10/filesure-company-search)

> Note: All records are fictional dataset entries provided for the FileSure internship assignment, not live MCA filings.

## Problem statement

Chartered accountants, lawyers, and finance professionals frequently search Indian corporate records with partial names, legal-suffix variations (`Pvt Ltd` vs `Private Limited`), former company names, typos, or CINs. Multiple distinct companies can share the exact same registered name (for example, two companies named *Aarohan Agro Private Limited* incorporated in different states and years). The page helps users find the right record quickly and verify it accurately before relying on it.

## Technology stack

- **HTML5 & CSS3** — semantic markup, responsive grid/stacked layouts, inline SVG favicon, reduced-motion support.
- **Vanilla JavaScript** — separated into `search.js` (indexing, normalization, fuzzy matching, ranking) and `app.js` (safe rendering, highlighting, URL state sync, clipboard fallback, keyboard navigation).
- **Node.js scripts** — `build.mjs` converts `companies.csv` to `data.js`; `test.mjs` runs automated dataset, relevance, typo, and latency checks.
- **Hosting** — static deployment on GitHub Pages (no backend, API keys, or external runtime dependencies).

## Local setup

No `npm install` or build step is required to view the app:

1. Clone the repository and open `index.html` in a browser (or serve it with any static server, e.g. `npx serve .` or `python3 -m http.server`).
2. To regenerate `data.js` from `companies.csv` (Node 22+ recommended):
   ```bash
   node build.mjs
   ```
3. To run the automated test suite:
   ```bash
   node test.mjs
   ```

## Search algorithm & ranking

`indexCompanies()` preprocesses every record once into normalized, compact (space-free), legal-suffix-free, optional-`India`-free, and word-tokenized forms.

### Normalization
- Case-insensitive matching, trimmed whitespace, collapsed consecutive spaces, and punctuation stripped.
- `&` normalized to `and`; `Pvt` → `Private`; `Ltd` → `Limited`.
- Trailing compressed suffixes expanded (`AarohanAgroPvtLtd` → `aarohanagroprivatelimited`).
- Queries containing digits route to CIN matching (ignoring spaces/hyphens).

### Fuzzy matching
- Uses **optimal string alignment** (restricted Damerau–Levenshtein) distance counting insertions, deletions, substitutions, and adjacent character transpositions as 1 edit.
- Edit budget scales with query length: `0` edits under 4 chars, `1` edit for 4–7 chars, `2` edits for 8+ chars.
- Compares compressed queries against the full name, the suffix-free core, and the core without optional `India`/`(India)` so misspelled compressed names like `AarohanAgor`, `AarohanAgorPvtLtd`, `BluepeakInfar`, and `QuillonAgor` still resolve.
- Multi-word fallback matches individual misspelled tokens (including 1-edit suffix typos like `Pvtd Ltd`).

### Ranking priority
1. Exact CIN or exact registered company name (`rank 0`)
2. Exact former name (`rank 0.5`)
3. Registered name prefix (`rank 1`), former name prefix (`rank 1.5`), compact prefix (`rank 2`), CIN prefix/substring (`rank 1–2`)
4. All-token exact/prefix match (`rank 3`) and word/substring partial match (`rank 4`, guarded against short cross-word noise)
5. High-confidence fuzzy match against full name, core, or CIN (`rank 5 + editDistance × 0.05`; `+0.5` for former name)
6. Token-level fuzzy match (`rank 6 + editDistance × 0.05`)

Deterministic tie-breaking sorts by name, state, and CIN so identical company names always remain distinct, stably ordered records.

## Key design decisions

- **Keep key disambiguators visible:** Company name, CIN (monospace tabular numerals), state, incorporation date, and status are shown directly in each row so identical names can be compared without opening extra pages. Expand a row for former name, paid-up capital (`₹` Indian formatting), and a full Copy CIN action.
- **No silent query replacement & honest highlighting:** Approximate matches are explicitly labelled *Close match — verify CIN* and never highlight wrong characters. Non-fuzzy matches get subtle `<mark>` highlighting on matched text.
- **Noise & input guards:** Queries containing only generic words (`private`, `limited`, `india`, `pvt ltd`), only punctuation, or more than 120 characters return clear recovery actions instead of flooding unrelated rows.
- **Tablet & small-screen layout:** Below `980px`, the search bar spans full width with the two filter dropdowns below it; below `380px`, filters stack vertically so `Uttar Pradesh` and `Under Liquidation` stay legible without truncation.
- **Zero-dependency proportionality:** For 600 static rows, searches complete in ~`0.15–4.6 ms` in Node, so no debounce, backend, or external search service is needed.

## Verified test results

Run with `node test.mjs` (Node `v24.12.0`):

- **22/22 automated test groups passing**
  - Exact CSV-to-`data.js` parity (600 rows, 600 unique CINs)
  - 600/600 CINs, 600/600 registered names, 90/90 former names
  - All 132 duplicate company-name groups preserved as distinct records
  - Compressed core typos without `India` (previously 422 failures → **0**)
  - Compressed core + `PvtLtd` typos (previously 79/100 failures → **0**)
  - Leading-letter swap typo sweep and single-char CIN substitution/transposition/deletion sweeps
  - Generic-only, punctuation-only, short-query, oversized-input, XSS, and filter combination checks

Average query latency (50 runs each in Node):

| Query | Avg latency |
| --- | ---: |
| `""` (empty) | 0.147 ms |
| `"Aarohan Agro"` | 1.759 ms |
| `"AarohanAgor"` | 1.312 ms |
| `"Everlien Foods"` | 3.289 ms |
| `"U62177TG1996PTC124606"` | 3.049 ms |
| `"Orchidale Electircals"` | 4.598 ms |
| `"zzzqqqq"` | 1.511 ms |

### Try these searches

| Query | Expected |
| --- | --- |
| `Aarohan Agro Pvt Ltd` | 2 exact matches (`Maharashtra`, `Telangana`) |
| `AarohanAgor` | 3 `Aarohan Agro` close matches |
| `Everlien Foods` | `Quillon Agro India Private Limited` (close former-name match) |
| `U62177TG1996PTC124606` | `U62177TG1996PTC124660` (close CIN match) |
| `private limited` | Guided empty state asking for a distinctive word |
| `!!!` | Guided empty state explaining punctuation-only input |

## Known limitations

- Linear scan over 600 records is fast here, but would need an inverted index, trigram index, or server-side search engine (e.g. Meilisearch, Typesense, or PostgreSQL `pg_trgm`) for millions of MCA records.
- Joined queries like `AarohanAgro` match correctly, but `<mark>` highlighting only runs on token/substring boundaries and skips joined queries rather than guessing character spans.
- Phonetic spelling variations (e.g. `Ph` vs `F`, `S` vs `Z`) are not modeled beyond edit distance.

## Potential future improvements

- Keyboard-navigable autocomplete suggestions for common prefixes/CIN fragments.
- Optional state/date-range filters (e.g. incorporation year range) and CSV export of filtered results.
- Lightweight client-side inverted index or Web Worker search if the dataset grows into tens of thousands of rows.
