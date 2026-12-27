# Retirement without a miracle

> After this lesson you can estimate your pension gap in ten minutes, and know what the "4% rule" can and cannot do.

## Why it matters

Around the world, state pensions face the same arithmetic: fewer workers for every pensioner. That does not mean that "there will be nothing left". It does mean *later*, *less* or *with higher contributions*. Those who plan for it can live with it. Those who find out at 63 cannot.

## Three pots

1. **State pension.** A base. Usually adjusted to prices or wages, and paid for life: this is worth more than people think.
2. **Workplace pension.** Take the full match.
3. **Your own savings.** Close the gap.

## Find your gap

1. Get your **official pension forecast**. In most countries this is available online.
2. Is the figure in *today’s* money? If not, convert it, or you will be very pleased and very wrong.
3. Estimate what you will need, often 70 to 85% of today’s spending. No commute and perhaps no rent, but more health care.
4. Need minus pension = **gap**.

> Need 1,900, state 1,150, workplace 250. The gap is **500 a month**, or 6,000 a year.

## From gap to pot: the 4% rule

A rough rule: you can withdraw about 4% of the pot in the first year and then adjust to inflation, and in past data it nearly always lasted 30 years. So you need about **25 times** the yearly gap.

> 6,000 × 25 = **150,000** in today’s money.

Now the footnotes:

- It is based mainly on **US** history, one of the best. In many countries less would have been safe.
- It applies to **30 years**. Someone who stops at 45 needs to last 50, so 3 to 3.5% is more cautious.
- Morningstar’s estimate for a high level of safety was 3.9% for people retiring in 2026 and 4.1% for 2027. It moves a little with rates and prices.
- **Flexibility** is worth more than precision: whoever spends 10% less in bad years can start noticeably higher.

## The early crash

Two pensioners with the same average return can have opposite results. If the crash comes in the first years, you sell a lot of shares cheaply and they are missing for the recovery. So:

- Reduce shares **gradually** in the last ten years.
- Keep two or three years of spending in cash and short bonds.
- Working one or two years longer, or part-time, has a surprisingly large effect: more saved, less withdrawn, a higher pension.

## If you start late

| Age | What still helps a lot |
| --- | --- |
| 30s | Time. Even small amounts |
| 40s | Every raise into the pot, mortgage finished before retirement |
| 50s | Maximum contributions, smaller home, plan a longer working life |
| 60s | Delay the state pension if possible, cut fixed costs, check benefits |

It is late, and it is not too late. The worst plan is not to look.

::: info ⚖️ The honest bit
"Just work longer" is easy to write at a desk. Many people cannot, because their back or their employer will not go along. And poorer people live several years less on average, so they collect less from the same system. If your work is physical, plan the change to a lighter job at 45, not at 60. And claim top-up benefits: huge numbers of pensioners have a right to them and never apply.
:::

## ▶ Walkthrough

<SequencePlayer
  title="Same average, opposite result"
  :actors="[
    { id: 'a', label: 'Anna: at start', icon: '👵' },
    { id: 'mkt', label: 'Market', icon: '🎲' },
    { id: 'b', label: 'Boris: at end', icon: '👴' },
  ]"
  :steps="[
    { label: 'both: 200,000, take 10,000 a year', over: ['a', 'b'], say: 'Anna and Boris each retire with two hundred thousand and withdraw ten thousand a year. Over ten years they get the same average return, only in reverse order.' },
    { from: 'mkt', to: 'a', label: 'years 1-2: -20%, -20%', kind: 'error', say: 'Anna’s first two years are terrible. The market falls by twenty percent, twice.' },
    { from: 'a', to: 'mkt', label: 'sells low to live', kind: 'error', say: 'She needs her ten thousand anyway, so she sells shares at low prices. They are no longer there for the recovery.' },
    { from: 'mkt', to: 'b', label: 'years 1-8: +8% a year', kind: 'res', say: 'Boris gets the good years first. His pot grows although he is withdrawing money.' },
    { from: 'mkt', to: 'a', label: 'years 3-10: +8% a year', kind: 'res', say: 'Anna’s good years come too, but on a much smaller pot.' },
    { from: 'mkt', to: 'b', label: 'years 9-10: -20%, -20%', kind: 'error', say: 'Boris gets the same crash at the end, when he has a cushion.' },
    { label: 'Anna 95,000 · Boris 149,000', over: ['a', 'b'], say: 'After ten years Anna has about ninety-five thousand and Boris about one hundred and forty-nine thousand. Neither did anything wrong. This is why the years around retirement need cash and flexibility.' },
  ]"
/>

## Quiz

<Quiz :questions="[
  { q: 'Your gap is 400 a month. How large a pot does the 4% rule suggest?', options: ['48,000', '120,000', '400,000'], answer: 1, explain: '400 × 12 × 25 = 120,000 in today’s money.' },
  { q: 'Why is a crash just after retiring so harmful?', options: ['Taxes rise', 'You sell at low prices and those shares miss the recovery', 'Pensions are cut'], answer: 1, explain: 'It is called sequence risk. Cash for a few years softens it.' },
  { q: 'A provider promises you 2,000 a month in 35 years. What do you ask?', options: ['Can it be 2,500?', 'Is that in today’s money?', 'When do I sign?'], answer: 1, explain: 'At 2.5% inflation, 2,000 in 35 years buys what about 840 buys now.' },
]" />

## Do this now

Request your official pension forecast today. It usually takes ten minutes. Write down the figure and whether it is in today’s money.

## Key takeaways

- **Need − pensions = gap. Gap × 12 × 25 = pot**, roughly.
- The 4% rule is a **starting point**, not a guarantee.
- The first years decide. Keep cash and stay **flexible**.
- Late is far better than never.
