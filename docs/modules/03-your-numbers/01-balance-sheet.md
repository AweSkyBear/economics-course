# Your balance sheet & cash flow

> After this lesson you know the four numbers that describe your finances, and which one to work on first.

## Why it matters

Companies must publish a balance sheet every year. Households with the same income can be anything from free to nearly bankrupt, and usually only find out in
an emergency.

## The four numbers

### 1. Net worth

**Everything you own minus everything you owe.** Use the price you would get in a quick sale, not what you paid. Furniture and clothes count as zero. Negative is
normal after studies or at the start of a mortgage. The *direction* matters more than the level.

### 2. Monthly gap

**Take-home income minus everything you spend.** Take three months of bank statements, not your memory. People routinely underestimate their spending, mostly
because "unusual" costs happen every month: a birthday, a dentist, a repair.

### 3. Savings rate

**Gap divided by take-home income.** Of all the numbers, this one says the most about your future. At a 4% real return, saving 10% of your income, it takes
about 62 years to replace it; saving 30%, about 33. (You will play with this in [Module 11](/modules/11-life/lab).)

### 4. Runway

**Cash you can reach this week, divided by bare essential spending per month.** This is how long you can say no.

| Runway | What life is like |
| --- | --- |
| Under 2 weeks | Every surprise becomes a debt |
| 1 month | You can handle a repair |
| 3 months | You can look for a job instead of grabbing one |
| 6 months | You can leave a bad one |

## Good debt, bad debt, and things that look like assets

An **asset** puts money in your pocket or keeps its value. Judge by that, not by the price tag.

- **A car** loses value every month and sends you bills. You may need it. It is still a cost.
- **The home you live in** is a real asset that also sends bills, and it is hard to turn into money quickly.
- **Expensive debt** (cards, overdraft, payday, store credit) comes first. Paying off a 21% card is a guaranteed 21% return, tax-free. No honest
  investment matches it.

## Which number first?

1. Gap negative? Fix the **gap**. Nothing else works.
2. Runway under one month? Build it up to one month.
3. Expensive debt? Destroy it.
4. Runway under three months? Extend it.
5. Then invest.

This order is a rule of thumb with one well-known exception: take an **employer pension match** even while paying down debt, if you can.

::: info ⚖️ The honest bit
If your essentials are higher than your income, there is no budgeting trick. You have an income problem or a housing problem, and coffee has nothing to do with it.
The answers are bigger and slower: benefits you may not be claiming, a cheaper home, another person to share costs with, a different job. Anyone who offers you a budgeting app
for this is not listening.
:::

## ▶ Walkthrough

<SequencePlayer
  title="Payday, followed for a month"
  :actors="[
    { id: 'job', label: 'Employer', icon: '🏢' },
    { id: 'acc', label: 'Your account', icon: '🏦' },
    { id: 'life', label: 'Essentials', icon: '🏠' },
    { id: 'fun', label: 'The rest', icon: '🛍️' },
    { id: 'save', label: 'Future you', icon: '🌱' },
  ]"
  :steps="[
    { from: 'job', to: 'acc', label: '+2,200', kind: 'res', say: 'Payday. Two thousand two hundred arrives and you feel rich.' },
    { from: 'acc', to: 'life', label: '-1,450', say: 'Housing, food, transport, utilities and insurance take one thousand four hundred and fifty.' },
    { from: 'acc', to: 'life', label: '-120 debt minimums', say: 'One hundred and twenty goes to debt payments.' },
    { from: 'acc', to: 'fun', label: '-480', say: 'Four hundred and eighty goes to everything else. No single purchase was large.' },
    { from: 'acc', to: 'save', label: 'what is left: 150', say: 'Whatever is left gets saved. This month it is one hundred and fifty, which is seven percent.' },
    { from: 'acc', to: 'life', label: 'tooth: -170', kind: 'error', say: 'Then a tooth breaks. The hundred and fifty is gone, and the account is slightly below zero.' },
    { label: 'saving came last, so it lost', over: ['acc', 'save'], say: 'Future you is always last in the queue. The next lesson moves them to the front.' },
  ]"
/>

## Quiz

<Quiz :questions="[
  { q: 'Two people have the same salary. Which number best shows who is safer this year?', options: ['Net worth', 'Runway', 'Credit score'], answer: 1, explain: 'Net worth can be locked in a house. Runway is what pays rent when income stops.' },
  { q: 'You have 3,000 spare and a 3,000 card balance at 21%. The best guaranteed return is:', options: ['An index fund', 'A 3% savings account', 'Paying off the card'], answer: 2, explain: 'Clearing it saves 21% a year with certainty. Keep a small cash buffer so that you do not end up back on the card.' },
  { q: 'Your spending is higher than your income. What comes first?', options: ['Picking a fund', 'Fixing the gap', 'Checking your net worth weekly'], answer: 1, explain: 'With a negative gap, every plan is really a plan to borrow.' },
]" />

## Do this now

Open your banking app and add up last month’s outgoings. Only the total. No categories, no guilt. Compare it with what came in.

## Key takeaways

- **Net worth, gap, savings rate, runway.** Four numbers, once a quarter.
- Use statements, not memory.
- Clearing 21% debt **is** a 21% return.
- If essentials exceed income, the problem is not discipline.
