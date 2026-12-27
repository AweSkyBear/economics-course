# Bubbles, crashes & currency crises

> After this lesson you recognise the five stages of a bubble, know why you cannot time it, and can protect yourself without becoming a prophet of doom.

## Why it matters

Railways in the 1840s, shares in the 1920s, dotcoms in 1999, houses in 2006, crypto in 2021. Different product, same plot. Many of these ideas were even *right*: railways and the internet did change the world. Most of the early investors lost money all the same.

## The five stages

1. **A true story.** Something new and real happens.
2. **Early profits.** The first ones get rich. That is newsworthy.
3. **Credit.** People borrow to get in. Prices now rise *because* prices are rising.
4. **Euphoria.** "This time is different." Old yardsticks are called outdated. Your barber gives tips.
5. **The turn.** No dramatic cause is needed. There simply are no new buyers. Those who borrowed must sell, which makes prices fall, so others must sell.

Isaac Newton is said to have lost a fortune in the South Sea bubble of 1720, *after* first getting out with a profit. Intelligence is no protection. Watching friends get rich is hard for anyone.

## Why you cannot profit from knowing this

The head of the US central bank warned of "irrational exuberance" in December **1996**. Shares then more than doubled until 2000. Anyone who sold on his words missed most of it, and even after the crash prices were around the 1996 level. **Being right too early looks exactly like being wrong.**

So do not bet against bubbles. Instead:

- Do not buy anything only because it has risen.
- Never use **borrowed** money.
- Hold no more of any one thing than you could lose completely.
- Rebalance once a year. It forces you to sell a little of what is expensive.

## Banking crises

Banks lend long and owe short. If everybody wants their money on the same day, even a healthy bank fails. This is why deposit insurance exists: it does its best work by never being used. What you can do: stay below the insured limit per bank, and have a second account at another banking group with a few weeks of spending.

## Currency crises

When a country owes a lot in a *foreign* currency and loses trust, its own currency can lose half its value in weeks. Imports get dear, savings melt, and sometimes withdrawals are limited, as in Argentina in 2001 or Cyprus and Greece in the 2010s.

Protection for ordinary people, in a stable country and even more in an unstable one:

- A globally diversified fund, which is mostly foreign currency already.
- **No** debts in a currency you do not earn.
- A few weeks of spending in cash and a second bank.
- Skills that are in demand elsewhere. Those cannot be frozen.

::: info ⚖️ The honest bit
There is an industry of doom as well. Some experts have predicted "the great crash" every year since 2009. They sell books, gold and bunkers. Once every ten years they are right, and mention it for the next ten. People who followed them and stayed out of the market for fifteen years lost more than any crash would have cost them.
Being prepared costs a little. Living in fear costs a great deal.
:::

## ▶ Walkthrough

<SequencePlayer
  title="A bubble in five stages"
  :actors="[
    { id: 'early', label: 'Early buyers', icon: '🦉' },
    { id: 'asset', label: 'The asset', icon: '🎈' },
    { id: 'bank', label: 'Lenders', icon: '🏦' },
    { id: 'late', label: 'Latecomers', icon: '👥' },
  ]"
  :steps="[
    { from: 'early', to: 'asset', label: 'buy at 10', say: 'Something truly new appears. A few people understand it and buy at ten.' },
    { from: 'asset', to: 'early', label: 'now 50', kind: 'res', say: 'It works, and the price goes to fifty. The newspapers tell the story of a student with a yacht.' },
    { from: 'late', to: 'asset', label: 'buy at 80', say: 'More people buy, no longer for the product but for the price. The price rises because it is rising.' },
    { from: 'bank', to: 'late', label: 'loans to buy more', kind: 'event', say: 'Lenders accept the asset as security. The higher the price, the more they lend. This is the accelerator.' },
    { from: 'late', to: 'asset', label: 'buy at 200', say: 'At two hundred, sceptics are laughed at. Someone who was right for two years is now the fool at the party.' },
    { from: 'early', to: 'late', label: 'sell at 200', kind: 'event', say: 'The early ones quietly begin to sell. For every sale there has to be a latecomer who buys.' },
    { from: 'asset', to: 'late', label: '200 → 120', kind: 'error', say: 'One day there are not enough new buyers. The price slips.' },
    { from: 'bank', to: 'late', label: 'repay now', kind: 'error', say: 'Lenders ask for their money, people must sell, the price falls further, more people must sell.' },
    { label: 'invention survives, money does not', over: ['early', 'late'], say: 'Ten years later the invention is everywhere. Most of the people who bought at the top never saw their money again.' },
  ]"
/>

## 🎬 Watch

<VideoEmbed id="I5ZR0jMlxX0" title="What causes economic bubbles? - Prateek Singh" author="TED-Ed" />

## Quiz

<Quiz :questions="[
  { q: 'What usually turns a boom into a dangerous bubble?', options: ['Media reports', 'Credit', 'New technology'], answer: 1, explain: 'Borrowed money forces people to sell at the worst time, and it spreads losses to lenders.' },
  { q: 'A technology will clearly change the world. So its shares:', options: ['Must be a good buy', 'May still be far too expensive', 'Cannot fall'], answer: 1, explain: 'Railways and the internet were both true stories, and most early investors lost.' },
  { q: 'You are sure a market is in a bubble. The wisest move is:', options: ['Bet against it with leverage', 'Sell everything at once', 'No borrowed money, small positions, normal rebalancing'], answer: 2, explain: 'You may be right about the bubble and years off about its end.' },
]" />

## Do this now

Which of your investments or plans would you not have bought if the price had stayed flat for the last three years? This is the part that rests on hope.

## Key takeaways

- Bubbles start with something **true** and grow through **credit**.
- You can recognise one and still not know **when** it ends.
- Protection: no debt, small positions, insured limits, a second bank.
- Beware both **euphoria and doom**. Both have something to sell.
