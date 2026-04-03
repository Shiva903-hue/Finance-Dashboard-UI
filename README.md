# Finance Dashboard UI

A responsive personal finance dashboard for tracking balances, transactions, and spending patterns. It is built with React, Vite, and Tailwind CSS, and it runs entirely on the frontend with persisted mock data.

## Overview

The app presents a single-screen dashboard with summary cards, charts, transaction management, and quick insights. It is designed around local state and browser storage rather than a backend service, which keeps the experience fast and easy to run.

## Setup

1. Install dependencies.

```bash
npm install
```

2. Start the development server.

```bash
npm run dev
```

3. Open the app in the browser using the local Vite URL shown in the terminal.

4. Build the production bundle when you are ready to ship.

```bash
npm run build
```

5. Preview the production build locally if needed.

```bash
npm run preview
```

6. Run lint checks for the codebase.

```bash
npm run lint
```

## Approach

The dashboard keeps the implementation intentionally small and direct:

- `src/App.jsx` owns the core dashboard state with `useReducer`, `useMemo`, `useEffect`, and `useState`.
- Transaction data starts from seeded mock records in `src/data/financeData.js` and is stored in `localStorage` so the data survives refreshes.
- A separate theme key stores the dark mode preference in the browser.
- The UI is split into focused components for the header, summary cards, charts, insights, and transaction management.
- Shared helpers in `src/utils/finance.js` handle currency formatting, month labels, and search normalization.


## Features

- Summary cards for total balance, income, and expenses.
- Monthly balance trend chart that shows net movement over time.
- Spending breakdown chart that highlights expense share by category.
- Transaction table with search, category filtering, type filtering, and sorting.
- Frontend role switch between viewer and admin modes.
- Admin-only transaction creation and edit flows.
- Insights for top spending category, monthly expense comparison, and the largest transaction.
- Dark mode toggle with preference saved in the browser.
- Graceful empty states when no data matches a chart or filter.
- Local persistence for the selected role and transaction list.

## Project Structure

- `src/App.jsx` coordinates the page and state.
- `src/components/` contains the dashboard sections.
- `src/data/financeData.js` defines mock records and defaults.
- `src/utils/finance.js` provides shared formatting and date helpers.

## Note

- The app uses static mock data only; there is no backend API.
