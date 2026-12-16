# Card Ledger — collectibles dashboard

A responsive browser-based inventory for sports cards, using fictional sample data and manually entered valuations.

## Features
- Add, edit, and remove card records.
- Search, filter by sport, and sort by estimated value or difference.
- Compute collection cost, estimated value, and unrealized difference using integer cents.
- Persist locally and export CSV with spreadsheet-formula injection precautions.
- Display value distribution by sport; no external market API or backend.

## Run
Open index.html in a modern browser or serve with `python -m http.server 8000`. No dependencies.

## Verification checklist
1. Initial sample: 3 cards, $128 cost, $146 estimated value, $18 difference.
2. Add a $10 card valued at $15; totals should increase by $10 and $15.
3. Edit a card, filter and sort; verify metrics reflect the entire collection.
4. Reload and verify data persists; export CSV and inspect quoting.
5. Remove an item, confirm the action, and restore sample data.
6. Check narrow viewport, keyboard focus, and storage-disabled behavior.

## Architecture and limitations
A single-page prototype: pure aggregation/filter functions, validated local storage, rendering through DOM textContent, and event-driven CRUD. No account sync, external prices, or backup import. Clearing browser storage removes the collection. AI-assisted portfolio demonstration, not commercial client work. Browser testing is pending. To deploy, enable GitHub Pages from main / root.

## Automated checks

Run `node --test tests.mjs` with Node.js 20 or newer. The suite checks source structure, JavaScript syntax, and selected logic or mocked interactions. The assertions were verified against the committed source in a JavaScript harness; the Node CLI and real-browser checks have not been run here. These are not end-to-end tests.
