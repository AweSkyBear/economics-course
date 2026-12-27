# Inflation: the quiet transfer

> After this lesson you can calculate what inflation does to your savings, salary and debts, and tell who
> gains from it.

## Why it matters

Nobody sends you an invoice for inflation. Your balance stays the same and the shopping gets smaller. Between
early 2021 and the end of 2026 US consumer prices rose by more than a quarter, and much of Europe had a similar or
worse few years. Someone who kept ten thousand in a zero-interest account lost around two thousand of buying
power without a single transaction.

## What it is

Inflation is a rise in the *general* level of prices, measured with a basket of things typical households buy.
When it is 3%, last year’s 100 basket costs 103.

Where it comes from, in practice a mix:

- **Too much spending for the goods available** (stimulus, credit booms).
- **Costs jump** (an oil shock, a war, a broken supply chain).
- **Expectations.** Workers ask for more because prices rose, firms raise prices because wages did.
- **Pricing power.** Firms with few competitors can raise prices by more than their costs.

## The rule of 70

Divide 70 by the inflation rate to get the years until your money buys half as much.

| Inflation | Halves in | 10,000 in cash after 20 years buys |
| --- | --- | --- |
| 2% | 35 years | 6,730 |
| 3% | 23 years | 5,540 |
| 5% | 14 years | 3,770 |
| 10% | 7 years | 1,490 |

## Who loses, who gains

| Loses | Gains |
| --- | --- |
| Savers in cash | Borrowers with **fixed** rates |
| Workers whose pay lags | Owners of real assets (homes, businesses) |
| Pensioners on fixed payments | Governments with old debt |
| Renters at renewal time | Landlords with fixed mortgages |

Look at the columns. Inflation moves wealth from people who hold **money and wages** to people who hold
**assets and long-term fixed debt**. Poorer households hold more of their wealth in cash, and spend more of their
income on food and energy, which often rise first.

::: info ⚖️ The honest bit
"The official number is fake" is mostly wrong. Independent price-scraping projects have tracked official
figures closely in rich countries. What *is* true is that the average basket is not **your** basket. If you rent in a
growing city and have children in childcare, your personal inflation can be far above the headline.

Also, a little inflation is deliberate. Central banks aim near 2% because falling prices are worse: they make
debts heavier and people postpone spending, which costs jobs.
:::

## What protects you

1. **Raises that beat it.** The strongest protection for most people is their pay. Know the inflation number before
   every salary talk.
2. **Not holding too much cash.** Keep your buffer in cash anyway: it is insurance, not an investment. Put it in
   the best insured, instant-access account you can find.
3. **Owning productive assets** for the long run ([Module 06](/modules/06-investing/)). Shares have beaten inflation
   over long periods and often failed to over short ones.
4. **Inflation-linked government bonds or savings**, where your country sells them.
5. **Fixed-rate debt**, if you need debt at all.

## ▶ Walkthrough

<SequencePlayer
  title="One year of 8% inflation"
  :actors="[
    { id: 'saver', label: 'Saver', icon: '🐷' },
    { id: 'worker', label: 'Worker', icon: '👷' },
    { id: 'market', label: 'Prices', icon: '🛒' },
    { id: 'owner', label: 'Landlord', icon: '🏘️' },
  ]"
  :steps="[
    { from: 'market', to: 'saver', label: 'everything +8%', kind: 'error', say: 'Prices rise eight percent in a year. The saver has ten thousand in an account that pays nothing.' },
    { label: 'buys what 9,260 used to', over: 'saver', say: 'The balance still says ten thousand. It buys what nine thousand two hundred and sixty bought last year.' },
    { from: 'market', to: 'worker', label: 'shopping +8%, pay +4%', kind: 'error', say: 'The worker gets a four percent raise, is congratulated, and is almost four percent poorer.' },
    { from: 'worker', to: 'owner', label: 'rent +8%', say: 'The landlord raises the rent in line with inflation.' },
    { from: 'owner', to: 'owner', label: 'mortgage unchanged', kind: 'self', say: 'The landlord’s own mortgage has a fixed rate, so that payment does not move at all.' },
    { label: 'same year, opposite results', over: ['saver', 'owner'], say: 'Nobody cheated. The outcome was decided by what each person held when the year began: cash, wages, or assets with fixed debt.' },
  ]"
/>

## 🎬 Watch

<VideoEmbed id="GFTKKyYSCKs" title="Why can’t governments print an unlimited amount of money? - Jonathan Smith" author="TED-Ed" />

## Quiz

<Quiz :questions="[
  { q: 'At 3.5% inflation, roughly when does cash lose half its buying power?', options: ['After 10 years', 'After 20 years', 'After 35 years'], answer: 1, explain: '70 divided by 3.5 is 20.' },
  { q: 'Who gains most from surprise inflation?', options: ['Someone with a fixed-rate mortgage and rising pay', 'A pensioner with cash savings', 'A renter with a lagging salary'], answer: 0, explain: 'The debt stays the same in euros while the pay used to service it grows.' },
  { q: 'Should your emergency buffer be in shares to beat inflation?', options: ['Yes, cash always loses', 'No, its job is to be there on a bad day'], answer: 1, explain: 'Losing a percent or two a year is the premium on the insurance. Shares may be down 40% in the same month you lose your job.' },
]" />

## Do this now

Find last year’s official inflation rate for your country and your own last raise. Subtract. Write the answer
where you will see it before your next salary talk.

## Key takeaways

- Inflation taxes **cash and lagging wages**, and rewards **assets and fixed debt**.
- **70 ÷ rate** = years until money halves.
- Your personal inflation can differ a lot from the headline.
- Best defences: raises, a modest cash buffer, productive assets.
