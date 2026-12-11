# Prime Ecommerce Store India — Sales Console

A responsive React dashboard for reviewing the supplied November 2026 mock transaction dataset (240 orders, INR). The application is frontend-only and uses the provided JSON file; it does not connect to a payment system or backend.

## Features
- Four live summary cards: paid revenue, total orders, average paid order, and refunded orders.
- Summary-card clicks apply/toggle the corresponding status filter while preserving search and category filters.
- Combined case-insensitive order-ID search, category filter, and status filter.
- Sortable columns: Order ID, date, category, status, quantity, and amount. Numeric and date fields are sorted by their actual values.
- Ten-row pagination with previous/next controls and page reset after filter/sort changes.
- Empty, loading, and data-load error states.
- Responsive card grid and locally horizontally scrollable transaction table on narrow screens.
- Semantic table markup, accessible labels, visible focus states, and keyboard-operable buttons.

## Setup
Requires Node.js 22 LTS and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build
```bash
npm run build
npm run preview
```
The production output is `dist/`. Deploy the project root (the folder containing this README and `package.json`) to Vercel or Netlify with build command `npm run build` and output directory `dist`.

## Component structure
```text
src/
  App.jsx                    Data loading and derived dashboard state
  base.css                   Global base stylesheet entry
  dashboard.css              Responsive layout, component and interaction styles
  main.jsx                   React entry point
  components/
    Header.jsx               Prime Sales Console header
    SummaryCards.jsx         Four metric cards and status interactions
    Filters.jsx              Search, category/status filters, reset
    TransactionTable.jsx     Sortable accessible transaction table
public/
  data/transactions.json     Supplied 240-row mock dataset
  prime-mark.svg             Supplied brand mark
```

## Metric logic
All metrics are calculated from the currently filtered dataset:
- **Paid revenue:** sum of `amount` for rows whose status is `Paid`.
- **Total orders:** number of rows in the filtered dataset.
- **Average paid order:** paid revenue divided by the number of `Paid` rows; zero when there are no paid rows (rounded to the nearest rupee for display).
- **Refunded orders:** number of rows whose status is `Refunded`.

Refunded amounts are original order values and are excluded from paid revenue. Filters combine using AND. Search trims whitespace and matches order IDs case-insensitively. Default ordering is date descending with deterministic ID tie-break. Clicking an already active Paid or Refunded metric returns the status filter to All; Total orders clears the status filter. Other filters remain unchanged.

## Test record
Run `npm test` for the included Node.js data/logic checks. The test suite validates dataset uniqueness, source-derived summary metrics, trimmed case-insensitive search, combined category/status filtering, default date ordering, and zero-paid-order average handling. The assignment's `INPUT_FILES/TEST_CASES.txt` also defines manual browser checks for visual responsiveness, interaction, keyboard behavior, and console output. Those browser checks and deployment must be completed in the freelancer's authorized environment before claiming them as passed.

## Limitations
- Uses the supplied mock JSON only; no backend, authentication, live payment handling, or charts are included, as specified.
- Deployment and GitHub publishing require the freelancer's own authorized accounts.
