# Risk, crashes & your own behaviour

> After this lesson you know how bad it can get, how to choose a share of stocks you can live with, and why doing nothing is a skill.

## Why it matters

Everyone is a long-term investor on a rising chart. The plan is tested on the morning when your 40,000 says 24,000, the news says it is only the beginning, and your brother-in-law says he got out in time.

## How bad does it get?

| Event | Global or US shares fell by about | Time to recover, roughly |
| --- | --- | --- |
| 1929 to 1932 (US) | 85% | 25 years for the index alone, much less with dividends and deflation |
| 1973 to 1974 | 45 to 50% | 7 to 10 years, longer after inflation |
| 2000 to 2002 | 45 to 50% | 5 to 13 years |
| 2007 to 2009 | 55% | 4 to 6 years |
| 2020 | 34% | 5 months |
| 2022 | 25% | 2 years |

Expect a fall of 30% or more about once a decade. It is not a malfunction. **It is the price of the return.** If shares never crashed, they would pay the same as a savings account.

## Volatility is not the same as risk

- **Volatility**: the price moves around. Unpleasant.
- **Risk**: you do not have the money when you need it. Dangerous.

For money you need in two years, a falling market is a real risk. For money you need in thirty, inflation is a larger risk than any crash. So the horizon decides:

| When you need it | Where it belongs |
| --- | --- |
| Under 3 years | Cash and insured savings |
| 3 to 10 years | Mostly bonds and savings, some shares |
| Over 10 years | Mostly shares, if you can stand it |

**The crash test:** take the amount in shares and halve it. Would you lose sleep? Would you *sell*? If so, own less in shares. A portfolio of 60% that you keep beats one of 100% that you abandon at the bottom.

## The enemy in the mirror

- **Selling after falls.** You turn a paper loss into a real one.
- **Waiting for the right moment.** The best days often come right next to the worst ones. Whoever is out for one is usually out for the other.
- **Buying what has just gone up.** By the time it is on the news, the rise is behind it.
- **Looking too often.** Shares fall on nearly half of all days, but in only about a quarter to a third of years. Whoever checks daily sees mostly pain.

Morningstar estimates that US fund investors earned 1.2 percentage points a year less than their own funds over the ten years to 2025, because of when they bought and sold.

::: info ⚖️ The honest bit
That number is disputed. A 2026 paper in the *Financial Analysts Journal* argues that much of the gap is a statistical effect and that bad timing really costs only about 0.1% a year. Selling in a panic is certainly harmful to those who do it. Whether the *average* investor is as foolish as the industry says, nobody knows for sure. Note who
benefits from telling you that you cannot be trusted alone.
:::

## Sequence: bad years at the wrong time

While you are saving, a crash early on is a gift: you buy cheaply. In the first years of **withdrawing**, the same crash can ruin a plan, since you are selling at low prices. That is why people reduce shares gradually in the ten years around retirement ([Module 11](/modules/11-life/01-retirement)).

## ▶ Walkthrough

<SequencePlayer
  title="Two investors, one crash"
  :actors="[
    { id: 'eva', label: 'Eva: has a rule', icon: '🧘' },
    { id: 'mkt', label: 'Market', icon: '📉' },
    { id: 'tom', label: 'Tom: watches', icon: '📱' },
  ]"
  :steps="[
    { label: 'both hold 40,000', over: ['eva', 'tom'], say: 'Eva and Tom both hold forty thousand in the same fund and add three hundred a month.' },
    { from: 'mkt', to: 'tom', label: '-20%', kind: 'error', say: 'The market falls by twenty percent. Tom checks his phone eleven times a day.' },
    { from: 'mkt', to: 'eva', label: '-20%', kind: 'error', say: 'Eva has lost exactly as much. She has a written rule, and it says: do nothing.' },
    { from: 'mkt', to: 'tom', label: '-40%', kind: 'error', say: 'It keeps falling. Tom’s forty thousand is now twenty-four thousand, and experts say it will get worse.' },
    { from: 'tom', to: 'mkt', label: 'sells everything', say: 'He sells, to stop the pain. It works. He feels better the same evening.' },
    { from: 'eva', to: 'mkt', label: 'buys 300, as always', say: 'Eva’s automatic transfer buys at the lowest prices in ten years. She is on a walk.' },
    { from: 'mkt', to: 'eva', label: 'recovers', kind: 'res', say: 'Over three years the market recovers. Eva is well ahead, thanks to what she bought at the bottom.' },
    { from: 'mkt', to: 'tom', label: 'still waiting for clarity', kind: 'error', say: 'Tom is waiting for things to become clear. When they are, prices are higher than where he sold.' },
  ]"
/>

## Quiz

<Quiz :questions="[
  { q: 'You need a house deposit in 18 months. Where does it belong?', options: ['Global shares', 'Insured savings', 'Gold'], answer: 1, explain: 'A crash could take a third with no time to recover. The horizon decides, not the expected return.' },
  { q: 'You could not stand watching 50,000 become 25,000. What follows?', options: ['Do not invest', 'Hold a smaller share in stocks', 'Check prices more often'], answer: 1, explain: 'The best mix is one you can keep in the worst month.' },
  { q: 'Shares crash when you are 30 and saving monthly. That is:', options: ['A disaster', 'Mostly good for you, if you keep your job and keep buying', 'Irrelevant'], answer: 1, explain: 'You are a buyer for decades to come. Low prices favour buyers.' },
]" />

## Do this now

Write one sentence and put it where your investments are: "When my shares fall by 40%, I will ______." Sign and date it. You are writing to a frightened person, so be clear and kind.

## Key takeaways

- A 30 to 50% fall is **normal**, not a sign that something broke.
- Match the investment to **when you need the money**.
- The right mix is the one you can **keep** through the worst month.
- Decide in advance, automate it and look less.
