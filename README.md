# FileSure company search

Search the 600 fictional companies in the [assignment CSV](https://careers.filesure.in/public/data/companies.csv). Open index.html directly in a browser. No dependencies, API keys or server are needed.

## Why these details are visible

Two companies named Aarohan Agro Private Limited have different CINs. One was incorporated in Maharashtra in 2007 and the other in Telangana in 1996. Keeping these fields together lets someone compare them without opening a new page. Expand a row for the previous name, paid-up capital and copy button.

## How it works

- build.mjs converts the supplied seven-column CSV to data.js. It rejects other schemas and quoted fields. Run `node build.mjs` from the project folder to regenerate it.
- search.js normalizes spaces, punctuation and abbreviations. It filters by state and status, then ranks exact names, prefixes, substrings, word matches and close matches. A former name gets a small penalty for ties. Queries containing digits search CINs.
- distance() counts insertions, deletions, substitutions and adjacent swaps. Short terms under four characters require an exact or partial match. Eight or more characters allow two edits. Close matches are suggestions, so check the CIN.
- app.js renders 12 results at a time. The default order is alphabetical until a search is entered. The search and filters run in the browser.
- style.css switches the comparison table to a stacked layout on small screens.

## Check the search

Run `node test.mjs` with Node 22 or newer. It checks every company number, registered name and former name, including typo cases. It also covers duplicate names, filters, punctuation and long input.

| Try | Expected |
| --- | --- |
| Aarohan Agro Pvt Ltd | Two exact matches first |
| AarohanAgor | Three Aarohan Agro companies |
| Everlien Foods | Quillon Agro India Private Limited via its former name |
| U62177TG1996PTC124606 | Close match ending in 124660 |
| !!! | No results and a way to clear the search |

One regression was a joined name with a spelling mistake. Comparing AarohanAgor with the full registered name failed because the legal suffix made the strings too different. The search now also compares against a copy without that suffix. The registered name itself stays unchanged.
