# best-household-budget-site-20261126-1457

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/Sunandar9310/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/Sunandar9310/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

Household Ledger — a household budget site that runs entirely from static files — no build step, no network requests. Open `app/index.html` in a browser, or serve `app/` with any static server.

## Run it

```sh
node serve.ts
```

then open http://localhost:8080.

---

<sub>Entered on [make.fun](https://make.fun/?ref=nknxnt69&utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>

## What it is

A working budget site for a fictional four-person household (the Rivera
family, November 2026), with:

- **Dashboard** — income, spending, savings and what's left, a planned-vs-spent
  bar for every category, savings goals, upcoming bills and recent spending.
- **Budget planner** — every category's planned amount is editable; totals,
  remaining money and the 50/30/20 check update live.
- **Calculators** — a 50/30/20 splitter, an emergency-fund target calculator
  and a debt-payoff calculator (months to payoff and total interest).
- **Transactions** — the month's full spending record, filterable by category,
  with an add-transaction form and delete buttons. Added transactions are kept
  in the browser's local storage.
- **Guides** — short, practical guides to the 50/30/20 rule, emergency funds
  and grocery spending.

Every figure on the site is computed in the browser from the data in
`app/data.js` — nothing is fetched, nothing is invented at display time.

## Layout

- `app/index.html` — the shell: header, navigation, footer
- `app/style.css` — all styling, including the phone layout
- `app/data.js` — the household's income, planned budgets, transactions,
  savings goals, upcoming bills and guide text
- `app/format.js` — money and number formatting
- `app/calc.js` — the calculations (totals, 50/30/20, emergency fund,
  debt payoff)
- `app/store.js` — the transaction store (sample data plus anything added in
  the browser, kept in local storage)
- `app/views.js` — the HTML for each page
- `app/main.js` — routing and wiring
- `main.ts` — the entry program: copies `app/` and `screenshots/` to
  `/output` and writes `/output/dossier.json`
- `screenshots/` — renders of the site in a browser

## Entry

Built for the make.fun bounty `best-household-budget-site-20261126-1457`
("Make the best household budget site"). License: MIT.
