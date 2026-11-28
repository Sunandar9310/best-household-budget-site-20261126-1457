// The site's wiring: hash routing, and the controls on each page.
// Every page is reached by a link in the header; the router renders the
// page for the current hash, and the page's own controls update it live.
//
//   #/                     dashboard
//   #/budget               monthly budget planner
//   #/calculators          50/30/20, emergency fund, debt payoff
//   #/transactions         the month's transactions, plus add
//   #/guides               guides
//   #/guides/<slug>        one guide
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { household, income, planned, goals, upcomingBills, guides } from './data.js';
import { money, percent } from './format.js';
import {
  totalIncome,
  plannedTotal,
  spentByCategory,
  savedByCategory,
  totalSpent,
  fiftyThirtyTwenty,
  planSplit,
  emergencyTarget,
  debtPayoff,
} from './calc.js';
import { allTransactions, addTransaction, removeAdded, addedCount } from './store.js';
import {
  dashboard,
  budgetPage,
  calculatorsPage,
  transactionsPage,
  transactionRows,
  guidesPage,
  guidePage,
  missing,
} from './views.js';

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('nav a')];

// The planned amounts as edited on the budget page, in this session. The
// original plan from data.js is the starting point; "Reset to the original
// plan" restores it.
let editedPlan = planned.map((p) => ({ ...p }));

function incomeTotal() {
  return totalIncome(income);
}

function transactions() {
  return allTransactions();
}

function spentMap() {
  return spentByCategory(transactions());
}

function categoriesWithFigures(plan) {
  const spent = spentMap();
  return plan.map((p) => ({
    ...p,
    planned: p.amount,
    spent: p.id === 'savings' ? 0 : spent[p.id] || 0,
  }));
}

function dashboardModel() {
  const tx = transactions();
  const spent = totalSpent(tx);
  const saved = savedByCategory(tx);
  const total = incomeTotal();
  const recent = [...tx].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 6);
  return {
    members: household.members,
    income: total,
    spent,
    saved,
    left: total - spent - saved,
    savingsRate: ((saved / total) * 100).toFixed(1),
    categories: categoriesWithFigures(planned),
    goals,
    bills: upcomingBills,
    recent,
  };
}

function budgetModel() {
  const total = incomeTotal();
  const spent = totalSpent(transactions());
  const plan = plannedTotal(editedPlan);
  return {
    categories: categoriesWithFigures(editedPlan),
    income: total,
    plannedTotal: plan,
    spentTotal: spent,
    unassigned: total - plan,
    split: planSplit(editedPlan, total),
  };
}

function transactionsModel() {
  const tx = transactions();
  let addedIndex = 0;
  const rows = tx.map((t) => {
    if (t.added) return { ...t, addedIndex: addedIndex++ };
    return t;
  });
  return {
    transactions: rows,
    categories: planned,
    count: rows.length,
    spentTotal: totalSpent(tx),
    savedTotal: savedByCategory(tx),
    addedCount: addedCount(),
  };
}

function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  const guideMatch = hash.match(/^#\/guides\/([^/?]+)/);
  let html;
  let page = 'dashboard';
  if (hash === '#/' || hash === '') {
    html = dashboard(dashboardModel());
  } else if (hash === '#/budget') {
    html = budgetPage(budgetModel());
    page = 'budget';
  } else if (hash === '#/calculators') {
    html = calculatorsPage();
    page = 'calculators';
  } else if (hash === '#/transactions') {
    html = transactionsPage(transactionsModel());
    page = 'transactions';
  } else if (hash === '#/guides') {
    html = guidesPage(guides);
    page = 'guides';
  } else if (guideMatch) {
    const found = guides.find((g) => g.slug === decodeURIComponent(guideMatch[1]));
    html = found ? guidePage(found) : missing();
    page = 'guides';
  } else {
    html = missing();
  }
  document.title = `${page === 'dashboard' ? 'Household Ledger' : page[0].toUpperCase() + page.slice(1)} | Household Ledger`;
  app.innerHTML = html;
  for (const link of navLinks) {
    link.setAttribute('aria-current', link.dataset.page === page ? 'page' : 'false');
  }
  if (page === 'budget') bindBudgetButtons();
  if (page === 'calculators') {
    updateSplitter();
    updateEmergency();
    updatePayoff();
  }
  if (page === 'transactions') bindTransactionForm();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

// The delegated listeners below are attached once, to #app, which survives
// re-renders. Attaching them on every render would stack duplicates — the
// add-transaction form would fire twice and add the same row twice.

// --- Budget planner: editing a planned amount updates the row, the totals
// and the 50/30/20 check, all without reloading the page. ---

function onBudgetInput(input) {
  const id = input.dataset.planned;
  const value = Math.max(0, Math.round(Number(input.value) || 0));
  const row = editedPlan.find((p) => p.id === id);
  if (row) row.amount = value;
  refreshBudget();
}

function bindBudgetButtons() {
  const reset = document.getElementById('reset-plan');
  if (reset) {
    reset.addEventListener('click', () => {
      editedPlan = planned.map((p) => ({ ...p }));
      render();
    });
  }
}
function refreshBudget() {
  const model = budgetModel();
  const totalPlanned = document.getElementById('total-planned');
  const totalRemaining = document.getElementById('total-remaining');
  const unassignedLine = document.getElementById('unassigned-line');
  if (totalPlanned) totalPlanned.innerHTML = `<strong>${money(model.plannedTotal)}</strong>`;
  if (totalRemaining) totalRemaining.innerHTML = `<strong>${money(model.unassigned)} unassigned</strong>`;
  if (unassignedLine) unassignedLine.textContent = money(model.unassigned);
  const splitText = document.getElementById('split-text');
  if (splitText) {
    const s = model.split;
    splitText.innerHTML = `Needs (housing, groceries, utilities, transport, kids, health): <strong>${money(s.needs)} — ${s.needsPct}% of pay</strong> (guideline 50%). Wants (dining out, entertainment, clothing, personal): <strong>${money(s.wants)} — ${s.wantsPct}%</strong> (guideline 30%). Savings: <strong>${money(s.savings)} — ${s.savingsPct}%</strong> (guideline 20%).`;
  }
  for (const c of model.categories) {
    const row = app.querySelector(`tr[data-category="${c.id}"]`);
    if (!row) continue;
    const cell = row.querySelector('.remaining-cell');
    if (cell) {
      cell.textContent =
        c.id === 'savings'
          ? `${money(c.planned)} moved`
          : c.spent > c.planned
            ? `${money(c.spent - c.planned)} over`
            : `${money(c.planned - c.spent)} left`;
    }
    const bar = row.querySelector('.bar-fill');
    if (bar && c.id !== 'savings') {
      bar.style.width = `${Math.min(100, percent(c.spent, c.planned))}%`;
      bar.classList.toggle('over', c.spent > c.planned);
    }
  }
}

// --- Calculators: every result recomputes as the numbers are typed. ---

function updateSplitter() {
  const pay = Math.max(0, Number(document.getElementById('calc-pay')?.value) || 0);
  const split = fiftyThirtyTwenty(pay);
  const set = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = money(value);
  };
  set('calc-needs', split.needs);
  set('calc-wants', split.wants);
  set('calc-savings', split.savings);
}

function updateEmergency() {
  const essentials = Math.max(0, Number(document.getElementById('calc-essentials')?.value) || 0);
  const months = Number(document.getElementById('calc-months')?.value) || 6;
  const el = document.getElementById('calc-target');
  if (el) el.textContent = money(emergencyTarget(essentials, months));
}

function updatePayoff() {
  const balance = Math.max(0, Number(document.getElementById('calc-balance')?.value) || 0);
  const apr = Math.max(0, Number(document.getElementById('calc-apr')?.value) || 0);
  const payment = Math.max(0, Number(document.getElementById('calc-payment')?.value) || 0);
  const result = debtPayoff(balance, apr, payment);
  const set = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };
  if (!result.clears) {
    set('calc-payoff-months', 'Never — the payment does not cover the interest');
    set('calc-payoff-interest', '—');
    set('calc-payoff-total', '—');
    return;
  }
  set('calc-payoff-months', `${result.months} month${result.months === 1 ? '' : 's'}`);
  set('calc-payoff-interest', money(result.totalInterest));
  set('calc-payoff-total', money(result.totalPaid));
}

// --- Transactions: filter, search, add and delete. ---

function currentFilter() {
  const category = document.getElementById('tx-filter')?.value || '';
  const query = (document.getElementById('tx-search')?.value || '').trim().toLowerCase();
  return { category, query };
}

function applyTransactionFilter() {
  const { category, query } = currentFilter();
  const model = transactionsModel();
  const rows = model.transactions.filter((t) => {
    if (category && t.category !== category) return false;
    if (query && !`${t.description} ${t.date}`.toLowerCase().includes(query)) return false;
    return true;
  });
  const body = document.getElementById('tx-body');
  if (body) body.innerHTML = transactionRows(rows, model.categories);
  const count = document.getElementById('tx-count');
  if (count) count.textContent = `${rows.length} transaction${rows.length === 1 ? '' : 's'} shown.`;
}

// The add form is a fresh element on every render, so its submit listener
// is attached here, per render, and dies with the element.
function bindTransactionForm() {
  const form = document.getElementById('tx-add');
  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const amount = Number(data.get('amount'));
      if (!data.get('description') || !data.get('date') || !data.get('category') || !(amount > 0)) return;
      addTransaction({
        date: String(data.get('date')),
        description: String(data.get('description')).trim(),
        category: String(data.get('category')),
        amount,
      });
      render();
    });
  }
}

// One set of delegated listeners on #app, attached once: they route every
// input, change and click on every page by the target's id or class.
app.addEventListener('input', (event) => {
  const target = event.target;
  if (!target || !target.matches) return;
  if (target.matches('input[data-planned]')) onBudgetInput(target);
  const id = target.id || '';
  if (id === 'calc-pay') updateSplitter();
  if (id === 'calc-essentials' || id === 'calc-months') updateEmergency();
  if (id === 'calc-balance' || id === 'calc-apr' || id === 'calc-payment') updatePayoff();
  if (id === 'tx-filter' || id === 'tx-search') applyTransactionFilter();
});

app.addEventListener('change', (event) => {
  const id = event.target.id || '';
  if (id === 'calc-months') updateEmergency();
  if (id === 'tx-filter') applyTransactionFilter();
});

app.addEventListener('click', (event) => {
  const button = event.target.closest ? event.target.closest('.delete-btn') : null;
  if (!button) return;
  removeAdded(Number(button.dataset.addedIndex));
  render();
});

window.addEventListener('hashchange', render);
render();
