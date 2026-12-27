# Index funds & the tyranny of fees

> After this lesson you understand why a fund that tries to do nothing clever beats most that do, and can check what you are paying.

## Why it matters

Your bank adviser suggests a fund at "only 1.8% a year". Next to an 8% return that sounds small. Over thirty years it can take about a **quarter** of a monthly savings plan, and over **40%** of a lump sum, in good years and bad, whether or not anyone did a good job.

## The arithmetic nobody can escape

All investors together *are* the market, so before costs their average return is the market’s return. After costs the average must be lower, by the amount of the costs. So a fund that holds the entire market at almost no cost must beat the average active fund. That is not an opinion. It is
subtraction, as Nobel laureate William Sharpe pointed out in 1991.

S&P Global has kept score for over twenty years. In 2025, **79%** of actively managed US large-company funds did worse than the S&P 500. Over periods of 15 years or more it has typically been around **nine out of ten**. And the few winners of one period are seldom the winners of the next, so picking them
in advance does not work either.

## What an index fund is

A fund that buys every share in a list, weighted by company size, and leaves it at that. A **global** index fund holds thousands of companies in dozens of countries. An **ETF** is the same kind of thing, traded on an exchange like a share.

| | Bank’s active fund | Global index fund |
| --- | --- | --- |
| Yearly cost | 1.5 to 2.2% | 0.1 to 0.25% |
| Entry fee | Up to 5% | Usually none |
| Tries to | Beat the market | Be the market |
| Long-run result | Usually the market minus fees | The market minus very little |

## What fees do

100,000 left for 30 years at a 7% return before fees:

| Yearly fee | Ends as | Lost to fees |
| --- | --- | --- |
| 0% | 761,000 | |
| 0.2% | 720,000 | 41,000 |
| 1.5% | 498,000 | **263,000** |

You put up all the money and carried all the risk. The fund company took over a quarter of a million. This is the largest bill most people never see.

## How to find your real cost

Look for **ongoing charge**, **TER** or **expense ratio** in the key information document, and add: entry and exit fees, platform or custody fees, advice fees, and performance fees. In the EU, providers must send you a **yearly cost statement**. Hardly anyone opens it, which suits them.

Life insurance with investments attached deserves special suspicion. It often stacks insurance costs, fund costs and a large commission in the first years. If you want insurance, buy insurance. If you want funds, buy funds.

::: info ⚖️ The honest bit
Index funds are not perfect. They hold the bubble along with everything else: large US technology companies are a very large part of "global" funds today. You will never beat the market, and you will fall by just as much as it does. And if *everyone* indexed, prices would stop reflecting information; we are not close to that.
"Good, cheap and hard to mess up" is the claim. "Safe" is not.
:::

## ▶ Walkthrough

<SequencePlayer
  title="Follow the 1.8%"
  :actors="[
    { id: 'you', label: 'You', icon: '🧑' },
    { id: 'adv', label: 'Bank adviser', icon: '👔' },
    { id: 'fund', label: 'Active fund', icon: '🎯' },
    { id: 'mkt', label: 'The market', icon: '🌍' },
  ]"
  :steps="[
    { from: 'you', to: 'adv', label: 'I have 20,000', say: 'You inherit twenty thousand and ask your bank for advice. The advice is free.' },
    { from: 'adv', to: 'fund', label: 'recommends the house fund', say: 'The adviser recommends a fund run by the same bank. That is why the advice was free.' },
    { from: 'fund', to: 'you', label: 'entry fee: -800', kind: 'error', say: 'An entry fee of four percent. You are eight hundred down before anything has happened.' },
    { from: 'mkt', to: 'fund', label: '+7%', kind: 'res', say: 'The market rises seven percent this year. The fund holds mostly the same companies.' },
    { from: 'fund', to: 'adv', label: 'part of the 1.8%', kind: 'event', say: 'The fund takes one point eight percent, and passes some of it to the bank every year for as long as you stay.' },
    { from: 'fund', to: 'you', label: '+5.2%', kind: 'res', say: 'You get what remains. You probably think it was a good year.' },
    { from: 'mkt', to: 'you', label: 'index fund: +6.8%', kind: 'res', say: 'A global index fund would have passed on almost the whole return. Nobody mentioned it. It pays no commission.' },
  ]"
/>

## 🎬 Watch

<VideoEmbed id="Nv5CiRSCVxA" title="The Case for Index Funds" author="Ben Felix" />

<VideoEmbed id="T71ibcZAX3I" title="The Simple Path to Wealth | JL Collins | Talks at Google" author="Talks at Google" />

## Quiz

<Quiz :questions="[
  { q: 'Why must the average active investor trail the market?', options: ['They are less intelligent', 'Together they are the market, minus their higher costs', 'They trade at night'], answer: 1, explain: 'It is arithmetic. Someone can win, but the average cannot.' },
  { q: 'What does a 1.5% yearly fee cost on 100,000 over 30 years at 7%?', options: ['45,000', 'About 100,000', 'About 263,000'], answer: 2, explain: 'You lose the fee and everything the fee would have earned.' },
  { q: 'A fund beat the market in the last five years. That means:', options: ['It will probably keep winning', 'Very little about the next five years', 'It has lower fees'], answer: 1, explain: 'Studies of persistence keep finding that top funds rarely stay on top.' },
]" />

## Do this now

Find the ongoing charge of **every** fund, pension or insurance product you hold. Multiply it by the balance. That is this year’s bill in actual money. If it is above 0.5%, look up what it would cost to switch.

## Key takeaways

- Before costs the average investor **is** the market. After costs, below it.
- Around **nine in ten** active large-cap funds lose over 15 years or more.
- 1.5% a year can cost **a third** of your final amount.
- "Free" advice is paid for by the product.
