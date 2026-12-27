# How interest eats you

> After this lesson you can judge any loan in two minutes, and you know why the minimum payment is so conveniently small.

## Why it matters

You owe 5,000 on a card at 21%, about the average US card rate in 2026. The statement suggests a friendly minimum payment, 137 this month. If you pay the minimum every month and never
use the card again, you will be free in **19 years**, having paid about **7,700 in interest**. Nobody made a mistake. This is the product working as designed.

## The mechanism

Each month the lender adds *balance × rate ÷ 12*. On 5,000 at 21% that is 87.50. Pay 137.50 and only 50 reduces the debt.

The minimum shrinks as the balance shrinks, so you pay less and less, for longer and longer. Now freeze the payment instead:

| Payment on 5,000 at 21% | Time | Interest |
| --- | --- | --- |
| Minimum, falling each month | 19 years | 7,700 |
| **Fixed at the first month’s 137.50** | about 5 years | 3,000 |
| Fixed at 200 | under 3 years | 1,630 |

The middle row costs you nothing extra today. It just refuses the discount that is not a discount.

## Reading a loan in two minutes

1. **APR**, not the monthly rate. "Only 2% a month" is around 27% a year.
2. **Total amount payable.** Lenders usually must state it. Compare it with the cash price.
3. **What happens if I am late?** Fees, penalty rates, repossession.
4. **Can I repay early**, and at what cost?
5. **Fixed or variable?**

## A ranking of debt, from tolerable to poisonous

| Debt | Typical yearly cost | View |
| --- | --- | --- |
| Mortgage within your means | 3 to 7% | Often reasonable |
| State student loan | 0 to 7%, often income-based | Reasonable if the degree pays |
| Car loan | 5 to 12% | For something that loses value: keep small and short |
| Overdraft, cards | 12 to 25% | Pay in full monthly or not at all |
| Store and instalment credit | 0% to 30% | The 0% often ends in a trap date |
| Payday loans | 300% and more | Treat as an emergency exit into a pit |

A quick test: *will the thing outlive the debt, and will it earn or save more than the interest?* Holidays fail both.

::: info ⚖️ The honest bit
"All debt is bad" is also wrong. Businesses, homes and educations are financed with debt, and wealthy people use plenty of it. The difference: they borrow at low rates, for things that
produce income, with reserves in case it goes wrong. Reading "the rich use debt" and then financing a car is copying the costume without the plot.
:::

## ▶ Walkthrough

<SequencePlayer
  title="Where a 137.50 payment goes"
  :actors="[
    { id: 'you', label: 'You', icon: '🧑' },
    { id: 'card', label: 'Card company', icon: '💳' },
    { id: 'debt', label: 'Your debt', icon: '🪨' },
  ]"
  :steps="[
    { label: 'debt: 5,000 at 21%', over: 'debt', say: 'You owe five thousand at twenty-one percent a year.' },
    { from: 'card', to: 'debt', label: '+87.50 interest', kind: 'error', say: 'This month’s interest is eighty-seven fifty. It is added before you do anything.' },
    { from: 'you', to: 'card', label: 'minimum: 137.50', say: 'You pay the minimum of one hundred and thirty-seven fifty and feel responsible.' },
    { from: 'card', to: 'card', label: 'keeps 87.50', kind: 'self', say: 'Eighty-seven fifty is income for the card company.' },
    { from: 'card', to: 'debt', label: '-50', kind: 'res', say: 'Fifty reduces your debt. Sixty-four percent of your payment bought nothing.' },
    { from: 'card', to: 'you', label: 'next minimum: 136', kind: 'event', say: 'Next month the minimum is slightly lower. It looks like kindness. It adds years.' },
    { label: 'keep paying 137.50 instead', over: ['you', 'debt'], say: 'Ignore the new minimum and keep paying the same amount. The debt ends in five years, not nineteen.' },
  ]"
/>

## Quiz

<Quiz :questions="[
  { q: 'Why do minimum payments fall over time?', options: ['As a reward for loyalty', 'They are a share of a shrinking balance, which extends the debt', 'Rates fall automatically'], answer: 1, explain: 'A smaller payment means a longer debt and more interest for the lender.' },
  { q: 'What does 2% a month amount to per year, compounded?', options: ['About 12%', 'About 24%', 'About 27%'], answer: 2, explain: '1.02 to the power of 12 is 1.268. Monthly rates are quoted because they sound small.' },
  { q: 'Which number best shows what a loan costs you?', options: ['The monthly payment', 'The total amount payable compared with the cash price', 'The size of the discount'], answer: 1, explain: 'A low monthly payment usually means a long loan.' },
]" />

## Do this now

If you carry a card balance: log in, set the automatic payment to a **fixed amount** at or above this month’s minimum, and remove the card from your online shops.

## Key takeaways

- Minimum payments maximise **the lender’s** income.
- **Freeze the payment** and a 19-year debt shrinks to about five.
- Judge loans by **APR** and **total payable**, never by the monthly price.
- Debt can be a tool, if it is cheap, productive and backed by reserves.
