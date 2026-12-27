# Does it work on paper?

> After this lesson you can tell in twenty minutes whether a business idea can ever pay you a living.

## Why it matters

Someone sells handmade candles for 18. The wax costs 4. "14 profit each!" Then there are the jar, the label, card fees, the market stall, the broken ones, the returns, and 40 minutes of work per candle. At the end of the year she has earned 2.30 an hour and has a garage full of wax.

It was not a bad product. The arithmetic was simply never done.

## Four numbers

### 1. Contribution per sale
Price minus **everything** each sale costs you: materials, packaging, shipping, payment fees, commission, returns.

> 18 − 4 wax − 2 jar and label − 0.60 fees − 1.50 stall share − 0.90 breakage = **9.00**

### 2. Fixed costs
What you pay even with no sales: rent, insurance, software, accountant, phone, minimum contributions.

### 3. Break-even
Fixed costs ÷ contribution. At 300 a month in fixed costs: 300 ÷ 9 = **34 candles** before you have earned your first cent.

### 4. Your real hourly rate
(Profit) ÷ (**all** hours, including emails, driving and Instagram). At 80 candles a month: 80 × 9 − 300 = 420. At 90 hours that is 4.70 an hour.

If the result is under what you could earn elsewhere, you have a hobby that pays a little. Hobbies are wonderful. Just do not take out a loan for one.

## Raising the result

In rough order of effect:

1. **Raise the price.** At 24 instead of 18 the contribution rises from 9 to 15, by two thirds. Most beginners are too cheap, because they think of their own purse and not the customer’s.
2. **Sell to those with money.** Businesses pay more readily and more often than private people.
3. **Sell again to the same people.** Finding a new customer usually costs far more than keeping one.
4. **Cut the time per unit.**
5. **Cut material costs.** Last, not first.

## Profit is not cash

You deliver in March, invoice in April and get paid in June. Your supplier wanted money in February. You are profitable and cannot pay your rent. Many businesses that die of this are full of orders.

- Take **deposits**: 30 to 50% before you begin is normal in many trades.
- Invoice **the same day**. Remind on day one after the due date.
- Put **tax aside at once**, in a separate account. That money was never yours.

::: info ⚖️ The honest bit
The spreadsheet proves that an idea *cannot* work. It never proves that it will. Every sales figure in it is a guess, and beginners’ guesses tend to be too high by a factor of two or three. Do it again with **half** the sales and one and a half times the hours. If that still looks good, you may have something.
:::

## ▶ Walkthrough

<SequencePlayer
  title="Profitable and broke"
  :actors="[
    { id: 'sup', label: 'Supplier', icon: '🚚' },
    { id: 'you', label: 'Your firm', icon: '🧑‍🔧' },
    { id: 'cust', label: 'Big customer', icon: '🏢' },
    { id: 'tax', label: 'Tax office', icon: '🏛️' },
  ]"
  :steps="[
    { from: 'cust', to: 'you', label: 'order: 12,000!', kind: 'res', say: 'January. Your largest order ever, twelve thousand. You buy a round for everyone.' },
    { from: 'you', to: 'sup', label: 'materials: -5,000 now', say: 'February. The supplier wants five thousand up front, because you are new.' },
    { from: 'you', to: 'cust', label: 'delivered', say: 'March. You deliver on time and the customer is delighted.' },
    { from: 'cust', to: 'you', label: 'we pay in 60 days', kind: 'error', say: 'Their terms are sixty days. It was on page four of the contract.' },
    { from: 'tax', to: 'you', label: 'VAT due: 2,000', kind: 'error', say: 'April. In many countries VAT is due when you invoice, not when you are paid. The tax office wants two thousand.' },
    { label: 'profit 5,000, bank balance -1,800', over: ['you', 'tax'], say: 'On paper you made five thousand. But you started with only five thousand two hundred, so in the bank you are eighteen hundred below zero.' },
    { from: 'cust', to: 'you', label: 'June: 12,000', kind: 'res', say: 'June. The money arrives, if you still exist. A deposit of forty percent would have prevented all of it.' },
  ]"
/>

## Quiz

<Quiz :questions="[
  { q: 'Price 50, cost per sale 20, fixed costs 900 a month. Break-even?', options: ['18', '30', '45'], answer: 1, explain: '900 ÷ (50 − 20) = 30 sales.' },
  { q: 'What usually improves a small business fastest?', options: ['Cheaper materials', 'A higher price', 'A new logo'], answer: 1, explain: 'A price rise goes straight into the contribution without extra work.' },
  { q: 'Why can a profitable company go bankrupt?', options: ['It cannot', 'Bills fall due before customers pay', 'Too much tax'], answer: 1, explain: 'Profit is an opinion of your accounts. Cash is what pays wages.' },
]" />

## Do this now

Take any idea you have, or a business you walk past every day, and estimate the four numbers on the back of an envelope. Do it five times this month. You will start seeing the world differently.

## Key takeaways

- **Contribution, fixed costs, break-even, real hourly rate.** One page.
- Count **every** cost per sale and **every** hour.
- Raise the price before cutting quality.
- **Cash** kills faster than losses: deposits, quick invoices, tax aside.
