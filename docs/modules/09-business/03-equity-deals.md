# Equity, partners & contracts

> After this lesson you can judge an offer of company shares, set up a partnership that survives an argument, and read a contract for what matters.

## Why it matters

"We cannot pay much, but you get 0.5% of the company." It could be worth a flat or a story for the pub. Most of the time it is the story, and you can estimate that beforehand.

## An offer of equity, taken apart

Ask for five numbers. A serious company will answer.

1. **What percentage** of all shares, fully diluted? "10,000 options" means nothing without the total.
2. **At what price** can I buy (strike price), and what was the last valuation?
3. **Vesting:** typically four years, with nothing if you leave before the first.
4. **If I leave**, how long do I have to exercise the options, and what tax would I owe?
5. **Who gets paid first?** Investors often get their money back before you see a cent.

A sober estimate: percentage × realistic sale price × remaining share after dilution (perhaps 50 to 70%) × probability. For a young startup that probability is often 10% or less.

> 0.5% × 40 million × 60% × 10% = **12,000**, spread over four years: 3,000 a year.

If the salary is 15,000 lower, you are paying to work there. This can still be right for the learning or the people. Then call it that.

Shares in a listed company are different: treat them like salary, and in general **sell and diversify** as they vest. Would you use a cash bonus to buy your employer’s shares? If not, do not hold them by default.

## Partners

Business partnerships end more often than marriages, and with less paperwork. Discuss before you start:

- **Who does what**, and how many hours?
- **How do we split**, and does it vest? Someone who leaves after three months should not own half.
- **Who decides** when we disagree? 50/50 with no tie-breaker is an agreement to get stuck.
- **What do we each need** to live on, and what if one wants to sell and the other does not?
- **How does it end?** Buy-out price, notice, death, divorce.

Write it down and have it checked while you still like each other. A few hundred euros now is cheaper than a few years of lawyers.

## Reading a contract in fifteen minutes

Look for these and mark them:

- **Money**: how much, when, and what if they pay late?
- **End**: how do I get out? Does it renew by itself?
- **Liability**: what can I be made to pay, and is there an upper limit?
- **Exclusivity and non-compete**: what am I no longer allowed to do?
- **Rights**: who owns what I make, including at weekends?
- **"May change these terms at any time."** Then you have not agreed on anything.

Three sentences that nearly always help: "I need a day to read this." "Can we change this clause?" "Please put that in writing."

::: info ⚖️ The honest bit
A contract is only as strong as your ability to enforce it. Against a large company, or for 800 euros abroad, being right may bring you nothing. So the best protection is the structure: deposits, staged payments, stopping work if money is late, and choosing people with something to lose. The nicest clause does not replace a decent counterpart.
:::

## ▶ Walkthrough

<SequencePlayer
  title="What happened to my 1%?"
  :actors="[
    { id: 'you', label: 'You: 1%', icon: '🧑‍💻' },
    { id: 'co', label: 'Startup', icon: '🚀' },
    { id: 'inv', label: 'Investors', icon: '💼' },
    { id: 'buy', label: 'Buyer', icon: '🏢' },
  ]"
  :steps="[
    { from: 'co', to: 'you', label: '1% and -20,000 salary', say: 'You join early. You accept twenty thousand less a year, and get options on one percent.' },
    { from: 'inv', to: 'co', label: 'invest 5m, then 15m', kind: 'event', say: 'Over four years investors put in twenty million, in two rounds. New shares are created for them.' },
    { label: 'your 1% is now 0.6%', over: ['you', 'co'], say: 'Nobody took anything away from you. But with more shares in existence, your one percent has become zero point six.' },
    { from: 'buy', to: 'co', label: 'buys it for 30m', kind: 'res', say: 'The company is sold for thirty million. The press calls it a success. You start looking at flats.' },
    { from: 'co', to: 'inv', label: 'first: their 20m back', kind: 'error', say: 'The investors’ contract says they get their twenty million back first.' },
    { from: 'co', to: 'you', label: '0.6% of the remaining 10m', kind: 'res', say: 'You receive zero point six percent of the remaining ten million. Sixty thousand, before tax.' },
    { label: 'you gave up 80,000 in salary', over: ['you', 'co'], say: 'Over four years you gave up eighty thousand in salary. And this was one of the good endings.' },
  ]"
/>

## Quiz

<Quiz :questions="[
  { q: 'A startup offers you “20,000 options”. The first question is:', options: ['When can I sell?', 'Out of how many shares in total?', 'Can I have 30,000?'], answer: 1, explain: 'Without the total number you cannot know whether that is 2% or 0.002%.' },
  { q: 'Two friends start a company 50/50, without a contract. The largest risk is:', options: ['Too much profit', 'One leaves early and keeps half, or they get stuck', 'Higher taxes'], answer: 1, explain: 'Vesting and a rule for deadlocks solve both, if agreed beforehand.' },
  { q: 'What protects a freelancer best from non-payment?', options: ['A long contract', 'Deposits and staged payments', 'Trust'], answer: 1, explain: 'What you already have does not need to be sued for.' },
]" />

## Do this now

Take any contract you have signed (job, phone, rent) and find the *End* and *Liability* clauses. Five minutes. You will probably learn something.

## Key takeaways

- Equity = percentage × realistic price × dilution × **probability**.
- Investors usually get paid **first**.
- Partners: roles, vesting, deadlock and exit, **in writing**, early.
- Structure (deposits, stages) beats clauses.
