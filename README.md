# Finance Dashboard UI

A clean, frontend-only finance dashboard to explore summary metrics, transactions, basic spending patterns, and simple “insights” — without any backend dependency.

## Setup

```bash
npm install
npm run dev
```

Other scripts:

- `npm run build` – production build
- `npm run preview` – preview production build locally
- `npm run lint` – run ESLint

## Overview

The dashboard is built around a single source of truth for:

- `transactions` (mock/demo data by default)
- `filters` (search, type/category filters, sorting)
- `role` (Viewer/Admin)

Charts and insights are derived from `transactions` (no extra stored aggregates).

## Approach (how it’s structured)

- **State management:** React Context + `useReducer` in `src/state/appState.tsx`
- **Persistence:** transactions + role saved to `localStorage` (filters are not persisted)
- **Derivations:** pure helpers in `src/lib/finance.ts` (totals, grouping, series)
- **UI components:** small reusable pieces in `src/components/*` (Card, Button, Modal, etc.)
- **Features:** split by domain under `src/features/*` (dashboard, transactions, insights)

## Features (mapped to requirements)

### 1) Dashboard Overview
- Summary cards: Total Balance, Income, Expenses
- Time-based visualization: Balance trend (last 6 months)
- Categorical visualization: Spending breakdown (pie chart)

### 2) Transactions Section
- Table includes: Date, Description, Category, Type, Amount
- Interactions: Search, filter by Type/Category, sort by Date/Amount/Category
- Empty states: handles “no data” and “no matches” cleanly

### 3) Basic Role-Based UI (simulated)
- Role switcher: `Viewer` / `Admin`
- Viewer: read-only (Add/Edit/Delete disabled/hidden)
- Admin: can add, edit, and delete transactions

### 4) Insights Section
- Highest spending category (based on expense transactions)
- Monthly comparison (current month expenses vs previous month)
- Savings rate across all data (income vs expenses)

### 5) State Management
- Centralized state: transactions, filters, role
- Derived UI: charts/insights computed from transactions for consistency

### 6) UI/UX
- Responsive layout (mobile/tablet/desktop)
- Theme toggle: Light / Dark / System
- “Reset” action to restore demo data quickly

## How to use (quick demo)

1. Switch role to **Admin**
2. Add a few expenses in different categories
3. Use search + filters to narrow down results
4. Check how the charts + insights update automatically

## Assumptions

- Amounts are entered as positive numbers; the transaction `type` determines whether it’s income or expense.
- Dates are stored as `YYYY-MM-DD` strings for simplicity.
