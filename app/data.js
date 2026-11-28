// The household's money, November 2026. Everything the site shows is computed
// from this file at run time: category totals come from the transactions, the
// dashboard totals from the income and the transactions, so the figures on
// every page agree with each other.
//
// The Riveras are a fictional household of four (Maya and Danu, two children
// aged 8 and 5). The numbers are a worked example, not anyone's real money.

export const household = {
  name: 'The Rivera household',
  members: 'Maya & Danu, two children (8 and 5)',
  month: 'November 2026',
  currency: 'USD',
};

// Monthly take-home pay, after tax.
export const income = [
  { source: 'Maya — product designer', amount: 3400 },
  { source: 'Danu — school teacher', amount: 1600 },
  { source: 'Weekend market stall', amount: 200 },
];

// What the household planned to spend this month, by category. "savings" is
// money moved to savings, not spending. The plan totals $4,600 of $5,200
// income, leaving $600 unassigned on purpose.
export const planned = [
  { id: 'housing', label: 'Housing', amount: 1450, note: 'Rent' },
  { id: 'groceries', label: 'Groceries', amount: 720, note: 'Four weekly shops' },
  { id: 'utilities', label: 'Utilities', amount: 260, note: 'Electric, water, internet' },
  { id: 'transport', label: 'Transport', amount: 380, note: 'Fuel, insurance, bus passes' },
  { id: 'dining', label: 'Dining out', amount: 180, note: 'Two meals out a month' },
  { id: 'kids', label: 'Kids & school', amount: 310, note: 'Supplies, clubs, shoes' },
  { id: 'health', label: 'Health', amount: 220, note: 'Pharmacy and dentist' },
  { id: 'entertainment', label: 'Entertainment', amount: 150, note: 'Streaming, film night, games' },
  { id: 'clothing', label: 'Clothing', amount: 120, note: 'Seasonal clothes' },
  { id: 'savings', label: 'Savings', amount: 700, note: 'Automatic transfer on payday' },
  { id: 'personal', label: 'Personal', amount: 110, note: 'Haircuts, gifts, pocket money' },
];

// Every pound spent (or moved to savings) in November, in date order.
// Category totals on the site are the sums of these rows.
export const transactions = [
  { date: '2026-11-01', description: 'Monthly rent', category: 'housing', amount: 1450 },
  { date: '2026-11-01', description: 'Transfer to savings', category: 'savings', amount: 700 },
  { date: '2026-11-02', description: 'Streaming subscriptions', category: 'entertainment', amount: 38 },
  { date: '2026-11-03', description: 'Weekly grocery shop', category: 'groceries', amount: 186 },
  { date: '2026-11-04', description: 'Fuel', category: 'transport', amount: 52 },
  { date: '2026-11-05', description: 'Internet bill', category: 'utilities', amount: 89 },
  { date: '2026-11-05', description: 'Haircut — Maya', category: 'personal', amount: 34 },
  { date: '2026-11-06', description: 'School supplies', category: 'kids', amount: 145 },
  { date: '2026-11-07', description: 'Dinner out — family', category: 'dining', amount: 64 },
  { date: '2026-11-08', description: 'Electric bill', category: 'utilities', amount: 96 },
  { date: '2026-11-09', description: 'Pharmacy', category: 'health', amount: 118 },
  { date: '2026-11-10', description: 'Weekly grocery shop', category: 'groceries', amount: 142 },
  { date: '2026-11-11', description: 'Fuel', category: 'transport', amount: 48 },
  { date: '2026-11-12', description: 'Water bill', category: 'utilities', amount: 58 },
  { date: '2026-11-13', description: "Children's shoes", category: 'kids', amount: 95 },
  { date: '2026-11-14', description: 'Pizza night', category: 'dining', amount: 58 },
  { date: '2026-11-15', description: 'Car insurance', category: 'transport', amount: 120 },
  { date: '2026-11-16', description: 'Cinema — film night', category: 'entertainment', amount: 54 },
  { date: '2026-11-17', description: 'Weekly grocery shop', category: 'groceries', amount: 158 },
  { date: '2026-11-18', description: 'Fuel', category: 'transport', amount: 61 },
  { date: '2026-11-19', description: 'Dentist copay', category: 'health', amount: 80 },
  { date: '2026-11-20', description: 'After-school club', category: 'kids', amount: 55 },
  { date: '2026-11-21', description: 'Lunch out', category: 'dining', amount: 72 },
  { date: '2026-11-22', description: 'Winter jackets', category: 'clothing', amount: 86 },
  { date: '2026-11-23', description: 'Board game', category: 'entertainment', amount: 50 },
  { date: '2026-11-24', description: 'Weekly grocery shop', category: 'groceries', amount: 198 },
  { date: '2026-11-25', description: 'Fuel', category: 'transport', amount: 45 },
  { date: '2026-11-26', description: 'Bus passes', category: 'transport', amount: 86 },
  { date: '2026-11-26', description: 'Birthday gift — grandmother', category: 'personal', amount: 60 },
  { date: '2026-11-28', description: 'Takeaway dinner', category: 'dining', amount: 42 },
];

// Savings goals: what each is for, the target, and what is saved so far.
export const goals = [
  { name: 'Emergency fund', target: 15000, saved: 7400, note: 'Six months of essentials' },
  { name: 'Family holiday', target: 1800, saved: 1120, note: 'A week by the sea in July' },
  { name: 'New car', target: 9000, saved: 2150, note: 'Replace the 2011 hatchback' },
];

// Bills coming up in December. Amounts marked estimated are the household's
// own estimates from last year's bills, not measured figures.
export const upcomingBills = [
  { due: '2026-12-01', description: 'Monthly rent', amount: 1450, estimated: false },
  { due: '2026-12-02', description: 'Streaming subscriptions', amount: 38, estimated: false },
  { due: '2026-12-03', description: 'School lunches', amount: 120, estimated: false },
  { due: '2026-12-05', description: 'Internet bill', amount: 89, estimated: false },
  { due: '2026-12-08', description: 'Electric bill', amount: 95, estimated: true },
];

// Short practical guides. The advice is general and worked from the
// household's own figures; no outside statistics are quoted.
export const guides = [
  {
    slug: 'fifty-thirty-twenty',
    title: 'The 50/30/20 rule, in plain English',
    intro: 'Split your take-home pay three ways: 50% for needs, 30% for wants, 20% for savings and extra debt payments. It is a starting point, not a law — the point is to see where your money actually goes.',
    sections: [
      {
        heading: 'Needs are the bills you cannot skip',
        body: 'Rent or mortgage, groceries, utilities, transport to work and school, insurance, basic clothing and healthcare. Add them up for one month. If they take more than half your pay, the rule says your fixed costs are too high for your income — the fix is usually housing or transport, the two biggest lines, not the coffee.',
      },
      {
        heading: 'Wants are the fun parts',
        body: 'Meals out, streaming, holidays, new clothes you do not need yet, hobbies. The rule gives them 30% because a budget with no fun in it never lasts a month. If your wants are running at 10%, as this household’s are, you have room to move money to savings — or to enjoy a little more of it.',
      },
      {
        heading: 'Savings comes before spending, not after',
        body: 'Move the savings amount on payday, the same day the pay lands, so it never sits in the spending account waiting to be spent. This household moves $700 on the 1st of every month. At that rate the emergency fund reaches its $15,000 target in about eleven more months.',
      },
      {
        heading: 'Try it on your own pay',
        body: 'Open the calculators page, type in your take-home pay, and the 50/30/20 splitter shows the three amounts for you. Then compare them with what you actually spent last month — the gap between the two is the plan.',
      },
    ],
  },
  {
    slug: 'emergency-fund',
    title: 'Build an emergency fund without feeling it',
    intro: 'An emergency fund is money set aside for the things you cannot plan for: a broken boiler, a car repair, a month between jobs. Three to six months of essential spending is the usual target.',
    sections: [
      {
        heading: 'Start with one month of essentials',
        body: 'Add up only the bills you must pay to keep the house running — rent, groceries, utilities, transport and basic healthcare. For this household that is $3,340 a month. One month of that is the first milestone, and it already covers most real emergencies.',
      },
      {
        heading: 'Automate a small amount',
        body: 'A standing transfer on payday beats willpower every time. Even $100 a month reaches $1,200 in a year. Raise it by $25 every time your pay rises, and the fund grows without you noticing the money missing.',
      },
      {
        heading: 'Keep it boring and reachable',
        body: 'The fund belongs in an ordinary savings account you can reach in a day, not invested where its value can fall the week you need it. It is not for holidays or a new television — when you spend it, the first job afterwards is to build it back.',
      },
      {
        heading: 'Work out your own target',
        body: 'The emergency-fund calculator on this site takes your monthly essentials and the number of months you want covered, and gives you the target. This household is saving toward six months, $20,040, and has $7,400 of it so far.',
      },
    ],
  },
  {
    slug: 'grocery-habits',
    title: 'Five grocery habits that actually save money',
    intro: 'Groceries are the biggest flexible cost most households have — this one plans $720 a month for them. Five habits keep that line under control without eating worse.',
    sections: [
      {
        heading: 'Shop from a list, once a week',
        body: 'One planned weekly shop replaces four or five small trips, and every small trip adds impulse buys. This household shops on Tuesdays from a list written on Sunday, and the weekly shop has stayed between $142 and $198 all month.',
      },
      {
        heading: 'Plan meals around what is already in the cupboard',
        body: 'Before writing the list, look at what is already there. A tin of chickpeas, a bag of lentils or frozen vegetables is a meal waiting to happen, and it costs nothing extra.',
      },
      {
        heading: 'Buy the store brand for the boring things',
        body: 'Flour, rice, tinned tomatoes, oats and cleaning products do the same job whatever the label says. Save the brand names for the two or three things where you can actually taste the difference.',
      },
      {
        heading: 'Cook once, eat twice',
        body: 'Double the soup, the stew or the pasta sauce and freeze half. A freezer full of ready meals is the best defence against a $60 takeaway on a tired evening.',
      },
      {
        heading: 'Check the receipt against the plan',
        body: 'At the end of the month, add up what groceries actually cost and compare it with the plan. This household planned $720 and spent $684 — $36 under. That $36 went straight to the holiday fund.',
      },
    ],
  },
];
