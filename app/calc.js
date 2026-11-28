// The calculations. Every function here is pure: figures in, figures out.
// The views call these, so a number shown on two pages is always the same
// number — it was computed once, from the same data.

export function totalIncome(income) {
  return income.reduce((sum, row) => sum + row.amount, 0);
}

export function plannedTotal(planned) {
  return planned.reduce((sum, row) => sum + row.amount, 0);
}

// What the household actually spent per category, summed from the
// transactions. "savings" is money moved to savings, not spending, so it is
// kept apart: spentByCategory leaves it out, savedByCategory counts it.
export function spentByCategory(transactions) {
  const spent = {};
  for (const t of transactions) {
    if (t.category === 'savings') continue;
    spent[t.category] = (spent[t.category] || 0) + t.amount;
  }
  return spent;
}

export function savedByCategory(transactions) {
  let saved = 0;
  for (const t of transactions) {
    if (t.category === 'savings') saved += t.amount;
  }
  return saved;
}

export function totalSpent(transactions) {
  return Object.values(spentByCategory(transactions)).reduce((a, b) => a + b, 0);
}

// The 50/30/20 split of a monthly take-home pay.
export function fiftyThirtyTwenty(pay) {
  return {
    needs: pay * 0.5,
    wants: pay * 0.3,
    savings: pay * 0.2,
  };
}

// Needs, wants and savings as shares of income, from the household's plan.
// Needs: housing, groceries, utilities, transport, kids, health.
// Wants: dining out, entertainment, clothing, personal.
export function planSplit(planned, income) {
  const needsIds = ['housing', 'groceries', 'utilities', 'transport', 'kids', 'health'];
  const wantsIds = ['dining', 'entertainment', 'clothing', 'personal'];
  const pick = (ids) => planned.filter((p) => ids.includes(p.id)).reduce((s, p) => s + p.amount, 0);
  const savings = planned.filter((p) => p.id === 'savings').reduce((s, p) => s + p.amount, 0);
  return {
    needs: pick(needsIds),
    wants: pick(wantsIds),
    savings,
    needsPct: Math.round((pick(needsIds) / income) * 100),
    wantsPct: Math.round((pick(wantsIds) / income) * 100),
    savingsPct: Math.round((savings / income) * 100),
  };
}

// Emergency fund: monthly essentials times the months to cover.
export function emergencyTarget(monthlyEssentials, months) {
  return monthlyEssentials * months;
}

// Debt payoff, simulated month by month: each month interest is charged on
// the balance, then the payment comes off. Returns the months to clear the
// debt, the total paid and the total interest. A payment that does not cover
// the monthly interest never clears the debt.
export function debtPayoff(balance, aprPercent, monthlyPayment) {
  const monthlyRate = aprPercent / 100 / 12;
  if (monthlyPayment <= balance * monthlyRate) {
    return { months: Infinity, totalPaid: Infinity, totalInterest: Infinity, clears: false };
  }
  let remaining = balance;
  let months = 0;
  let totalPaid = 0;
  while (remaining > 0 && months < 1200) {
    const interest = remaining * monthlyRate;
    const payment = Math.min(monthlyPayment, remaining + interest);
    remaining = remaining + interest - payment;
    totalPaid += payment;
    months += 1;
  }
  return { months, totalPaid, totalInterest: totalPaid - balance, clears: true };
}

// How far a savings goal has come, as a whole percent.
export function goalPercent(goal) {
  return Math.min(100, Math.round((goal.saved / goal.target) * 100));
}
