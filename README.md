# Ledger — Expense Tracker

A responsive expense tracker built with React (Vite) and Tailwind CSS. Everything
runs in the browser — no backend, no database. Expenses and your monthly budget
are saved to `localStorage`, so your data survives page reloads.

## Features

- **Dashboard** — total expenses, this month's spend, remaining budget, category
  count, and your 5 most recent expenses.
- **Expenses** — add, edit, and delete expenses; search by title, filter by
  category, and sort by date or amount.
- **Analytics** — monthly summary (highest/lowest expense, most-used category)
  plus a category pie chart and a monthly bar chart (Chart.js).
- **Budget** — set a monthly budget, see a live usage bar, and get a warning
  when you go over.
- Fully responsive (mobile, tablet, desktop) with a collapsible sidebar.

## Getting started

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
├── components/   # Navbar, Sidebar, ExpenseForm, ExpenseList, ExpenseCard,
│                 # BudgetCard, SummaryCard, Charts, SearchBar, Layout
├── pages/        # Dashboard, Expenses, Analytics, Budget
├── data/         # default categories (name, icon, color)
├── hooks/        # useLocalStorage, useExpenses (state + derived stats)
└── utils/        # currency/date formatters
```

## Tech

React 19 · Vite · Tailwind CSS · React Router · Chart.js (react-chartjs-2) ·
React Icons

## Design

The visual direction is a "ledger book" — deep ink (#1B2430) and warm paper
(#F7F4EE), with a teal/gold/coral accent trio, Fraunces for display headings,
Inter for UI text, and IBM Plex Mono with tabular figures for every money
value, so amounts line up like a real ledger.

## Notes

- Data lives only in your browser's `localStorage` — clearing site data or
  switching browsers will reset it.
- A handful of sample expenses are seeded on first run so the dashboard and
  charts aren't empty; delete them any time from the Expenses page.
