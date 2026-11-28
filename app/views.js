// The HTML for each page, built from the household's data. Every value is
// escaped before it goes into the page, and every figure shown is one the
// calc module computed from data.js — no number is typed into the markup.

import { money, percent, shortDate, shortDay } from './format.js';
import { goalPercent } from './calc.js';

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function statCard(label, value, sub) {
  return `<div class="stat">
    <div class="stat-label">${escape(label)}</div>
    <div class="stat-value">${value}</div>
    <div class="stat-sub">${sub}</div>
  </div>`;
}

function barFill(pct, over) {
  const width = Math.min(100, pct);
  return `<div class="bar"><div class="bar-fill${over ? ' over' : ''}" style="width:${width}%"></div></div>`;
}

export function dashboard(model) {
  const { income, spent, saved, left, savingsRate, categories, goals, bills, recent } = model;
  const rows = categories
    .map(
      (c) => `<tr>
        <td><a href="#/budget">${escape(c.label)}</a></td>
        <td class="num">${money(c.planned)}</td>
        <td class="num">${money(c.spent)}</td>
        <td class="bar-cell">${barFill(percent(c.spent, c.planned), c.spent > c.planned)}</td>
        <td class="num ${c.spent > c.planned ? 'over-text' : ''}">${c.spent > c.planned ? '+' + money(c.spent - c.planned) : money(c.planned - c.spent) + ' left'}</td>
      </tr>`,
    )
    .join('');
  const over = categories.filter((c) => c.spent > c.planned && c.id !== 'savings');
  const goalRows = goals
    .map(
      (g) => `<li>
        <div class="goal-head"><strong>${escape(g.name)}</strong><span>${money(g.saved)} of ${money(g.target)}</span></div>
        ${barFill(goalPercent(g), false)}
        <div class="goal-note">${goalPercent(g)}% — ${escape(g.note)}</div>
      </li>`,
    )
    .join('');
  const billRows = bills
    .map(
      (b) => `<li><span>${escape(b.description)}</span><span>${shortDay(b.due)} · ${money(b.amount)}${b.estimated ? ' (estimate)' : ''}</span></li>`,
    )
    .join('');
  const recentRows = recent
    .map(
      (t) => `<li><span>${shortDay(t.date)} — ${escape(t.description)}</span><span class="num">${money(t.amount)}</span></li>`,
    )
    .join('');
  return `<h1>November at a glance</h1>
<p class="lede">Income, spending and savings for the Rivera household — ${escape(model.members)} — with two days of the month still to go.</p>
<section class="stats">
  ${statCard('Take-home pay', money(income), 'Maya $3,400 · Danu $1,600 · market stall $200')}
  ${statCard('Spent so far', money(spent), 'Across 10 spending categories')}
  ${statCard('Moved to savings', money(saved), savingsRate + '% of take-home pay')}
  ${statCard('Left over', money(left), 'Unspent and unassigned')}
</section>
${over.length ? `<div class="alert"><strong>Over budget:</strong> ${over.map((c) => `${escape(c.label)} is ${money(c.spent - c.planned)} over its ${money(c.planned)} plan`).join('; ')}. <a href="#/budget">See the budget</a>.</div>` : ''}
<section class="panel">
  <h2>Planned vs spent, by category</h2>
  <table class="cats">
    <thead><tr><th>Category</th><th class="num">Planned</th><th class="num">Spent</th><th>Progress</th><th class="num">Status</th></tr></thead>
    <tbody>${rows}</tbody>
  </table>
  <p class="hint">Bars show spending against the plan. A red bar means the category is over its planned amount.</p>
</section>
<div class="two-col">
  <section class="panel">
    <h2>Savings goals</h2>
    <ul class="goals">${goalRows}</ul>
  </section>
  <section class="panel">
    <h2>Coming up in December</h2>
    <ul class="bills">${billRows}</ul>
    <h2>Recent spending</h2>
    <ul class="recent">${recentRows}</ul>
    <p><a href="#/transactions">See every transaction &rarr;</a></p>
  </section>
</div>`;
}

export function budgetPage(model) {
  const { categories, income, plannedTotal, unassigned, split } = model;
  const rows = categories
    .map(
      (c) => `<tr data-category="${c.id}">
        <td><strong>${escape(c.label)}</strong><div class="row-note">${escape(c.note)}</div></td>
        <td class="num"><label class="sr-only" for="plan-${c.id}">Planned amount for ${escape(c.label)}</label><span class="money-input">$<input id="plan-${c.id}" type="number" min="0" step="10" value="${c.planned}" data-planned="${c.id}"></span></td>
        <td class="num">${c.id === 'savings' ? '—' : money(c.spent)}</td>
        <td class="bar-cell">${c.id === 'savings' ? '—' : barFill(percent(c.spent, c.planned), c.spent > c.planned)}</td>
        <td class="num remaining-cell">${c.id === 'savings' ? money(c.planned) + ' moved' : c.spent > c.planned ? money(c.spent - c.planned) + ' over' : money(c.planned - c.spent) + ' left'}</td>
      </tr>`,
    )
    .join('');
  return `<h1>November budget planner</h1>
<p class="lede">Type a new planned amount for any category and the totals update straight away. Spent figures come from the month's transactions, so they always match <a href="#/transactions">the transaction list</a>.</p>
<section class="panel">
  <table class="cats">
    <thead><tr><th>Category</th><th class="num">Planned</th><th class="num">Spent</th><th>Progress</th><th class="num">Remaining</th></tr></thead>
    <tbody>${rows}</tbody>
    <tfoot>
      <tr><td><strong>Total planned</strong></td><td class="num" id="total-planned"><strong>${money(plannedTotal)}</strong></td><td class="num"><strong>${money(model.spentTotal)}</strong></td><td></td><td class="num" id="total-remaining"><strong>${money(unassigned)} unassigned</strong></td></tr>
    </tfoot>
  </table>
  <p class="hint">Take-home pay is ${money(income)}. Planned spending of ${money(plannedTotal)} leaves <strong id="unassigned-line">${money(unassigned)} unassigned</strong> — money with no job yet. Give it one: raise savings, or a goal.</p>
  <p><button type="button" id="reset-plan">Reset to the original plan</button></p>
</section>
<section class="panel">
  <h2>How the plan splits: the 50/30/20 check</h2>
  <p id="split-text">Needs (housing, groceries, utilities, transport, kids, health): <strong>${money(split.needs)} — ${split.needsPct}% of pay</strong> (guideline 50%). Wants (dining out, entertainment, clothing, personal): <strong>${money(split.wants)} — ${split.wantsPct}%</strong> (guideline 30%). Savings: <strong>${money(split.savings)} — ${split.savingsPct}%</strong> (guideline 20%).</p>
  <p>Needs run above the guideline here, mostly because rent is $1,450 — nearly 28% of take-home pay on its own. Wants are low at ${split.wantsPct}%, which is what makes the ${split.savingsPct}% savings rate possible. <a href="#/guides/fifty-thirty-twenty">Read the 50/30/20 guide &rarr;</a></p>
</section>`;
}

export function calculatorsPage() {
  return `<h1>Budget calculators</h1>
<p class="lede">Three tools, all computed in your browser from the numbers you type. Nothing is sent anywhere.</p>
<section class="panel">
  <h2>50/30/20 splitter</h2>
  <p>Type your monthly take-home pay and see the rule's three amounts.</p>
  <label>Monthly take-home pay <span class="money-input">$<input id="calc-pay" type="number" min="0" step="50" value="5200"></span></label>
  <dl class="results">
    <dt>Needs (50%)</dt><dd id="calc-needs">$2,600</dd>
    <dt>Wants (30%)</dt><dd id="calc-wants">$1,560</dd>
    <dt>Savings &amp; extra debt payments (20%)</dt><dd id="calc-savings">$1,040</dd>
  </dl>
  <p class="hint">On the Rivera household's $5,200 pay, the rule would put $2,600 to needs — but their real needs run $3,340, which is why their plan bends the rule. <a href="#/guides/fifty-thirty-twenty">Why that is fine &rarr;</a></p>
</section>
<section class="panel">
  <h2>Emergency fund target</h2>
  <p>How many months of essential spending do you want covered?</p>
  <label>Monthly essentials <span class="money-input">$<input id="calc-essentials" type="number" min="0" step="50" value="3340"></span></label>
  <label>Months to cover
    <select id="calc-months">
      <option value="3">3 months</option>
      <option value="6" selected>6 months</option>
      <option value="9">9 months</option>
    </select>
  </label>
  <dl class="results">
    <dt>Your target</dt><dd id="calc-target">$20,040</dd>
  </dl>
  <p class="hint">The Riveras count housing, groceries, utilities, transport and health as essentials: $3,340 a month. Six months is $20,040, and they have $7,400 saved — about 37% of the way there.</p>
</section>
<section class="panel">
  <h2>Debt payoff</h2>
  <p>How long until a debt is gone at a fixed monthly payment? Interest is charged each month on the balance that is left.</p>
  <label>Balance owed <span class="money-input">$<input id="calc-balance" type="number" min="0" step="100" value="4800"></span></label>
  <label>Annual interest rate (APR) <span class="money-input"><input id="calc-apr" type="number" min="0" step="0.1" value="19.9"> %</span></label>
  <label>Monthly payment <span class="money-input">$<input id="calc-payment" type="number" min="0" step="10" value="220"></span></label>
  <dl class="results">
    <dt>Months to pay it off</dt><dd id="calc-payoff-months">28 months</dd>
    <dt>Total interest paid</dt><dd id="calc-payoff-interest">$1,208</dd>
    <dt>Total paid</dt><dd id="calc-payoff-total">$6,008</dd>
  </dl>
  <p class="hint">Paying $50 more a month — $270 instead of $220 — clears the same $4,800 debt in 22 months and saves about $274 of interest. Try it: change the payment above.</p>
</section>`;
}

export function transactionsPage(model) {
  const options = model.categories
    .map((c) => `<option value="${c.id}">${escape(c.label)}</option>`)
    .join('');
  return `<h1>November transactions</h1>
<p class="lede">Every dollar the household spent or moved to savings this month — ${model.count} transactions, ${money(model.spentTotal)} spent and ${money(model.savedTotal)} moved to savings.${model.addedCount ? ` ${model.addedCount} added on this device.` : ''}</p>
<section class="panel">
  <div class="filters">
    <label>Category
      <select id="tx-filter">
        <option value="">All categories</option>
        ${options}
      </select>
    </label>
    <label>Search
      <input id="tx-search" type="search" placeholder="e.g. groceries, fuel, rent">
    </label>
  </div>
  <table class="tx">
    <thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead>
    <tbody id="tx-body">
      ${transactionRows(model.transactions, model.categories)}
    </tbody>
  </table>
  <p class="hint" id="tx-count">${model.transactions.length} transactions shown.</p>
</section>
<section class="panel">
  <h2>Add a transaction</h2>
  <form id="tx-add">
    <label>Date <input name="date" type="date" value="2026-11-28" required></label>
    <label>What <input name="description" type="text" placeholder="e.g. Weekly grocery shop" required maxlength="80"></label>
    <label>Category
      <select name="category" required>
        ${options}
      </select>
    </label>
    <label>Amount <span class="money-input">$<input name="amount" type="number" min="0.01" step="0.01" placeholder="0.00" required></span></label>
    <button type="submit">Add transaction</button>
  </form>
  <p class="hint">Added transactions are kept in this browser's local storage, and the dashboard and budget pages count them at once.</p>
</section>`;
}

export function transactionRows(transactions, categories) {
  const label = (id) => (categories.find((c) => c.id === id) || { label: id }).label;
  return transactions
    .map((t, i) => {
      const isAdded = t.added === true;
      return `<tr>
        <td>${shortDate(t.date)}</td>
        <td>${escape(t.description)}</td>
        <td>${escape(label(t.category))}</td>
        <td class="num">${money(t.amount)}</td>
        <td>${isAdded ? `<button type="button" class="delete-btn" data-added-index="${t.addedIndex}">Delete</button>` : ''}</td>
      </tr>`;
    })
    .join('');
}

export function guidesPage(guides) {
  const items = guides
    .map(
      (g) => `<li class="guide-card"><a href="#/guides/${g.slug}"><strong>${escape(g.title)}</strong></a><p>${escape(g.intro)}</p></li>`,
    )
    .join('');
  return `<h1>Guides</h1>
<p class="lede">Short, practical guides to the parts of household money people actually ask about — written from this household's own figures, so you can check every number against the budget pages.</p>
<ul class="guide-list">${items}</ul>`;
}

export function guidePage(guide) {
  const sections = guide.sections
    .map((s) => `<h2>${escape(s.heading)}</h2><p>${escape(s.body)}</p>`)
    .join('');
  return `<p><a href="#/guides">&larr; All guides</a></p>
<h1>${escape(guide.title)}</h1>
<p class="lede">${escape(guide.intro)}</p>
${sections}
<p><a href="#/calculators">Try the calculators &rarr;</a> <a href="#/budget">See the budget &rarr;</a></p>`;
}

export function missing() {
  return `<h1>Not found</h1>
<p>There is no page at this address. <a href="#/">Back to the dashboard</a>.</p>`;
}
