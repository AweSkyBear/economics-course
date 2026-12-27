# Gambling, day trading & leverage

> After this lesson you can work out the expected loss of a bet, and understand why even a *good* bet can ruin you.

## Why it matters

A lottery ticket, a sports bet and a leveraged trade on a phone look like different things. Underneath they are one: a repeated bet with a small disadvantage, in an app built by people who study how to keep you there.

## Expected value: the only number they do not advertise

```
expected value = chance of winning × win − chance of losing × loss
```

| Bet of 100 | You get back on average |
| --- | --- |
| Roulette, one zero | 97.30 |
| Slot machine | 85 to 95 |
| Sports bet | 90 to 95 |
| Lottery | about 50 |

Roulette looks harmless at 97.30. But nobody plays once. After 50 rounds of betting everything you have left, the average remainder is about 25, and in reality nearly everybody has zero.

## Day trading

Researchers followed every person who began day-trading Brazilian stock-index futures between 2013 and 2015. Of those who kept going for over 300 days, **97% lost money**. Only **1.1%** earned more than the minimum wage. Practice did not help.

Who is on the other side of your trade? Often a firm with faster computers, better information and lower costs. You are not competing with the market’s average investor. You are the raw material.

**CFDs, forex and leveraged certificates** are worse. EU providers must display the share of retail accounts that lose money. It is typically between **70 and 85%**. Read that again: *the seller’s own advert tells you that most customers lose.*

## Leverage: where good bets go to die

With 10× leverage a 10% move against you takes everything, even if you turn out right a week later. The market can stay wrong for longer than you can stay solvent.

And here is a stranger fact. Suppose a coin toss wins 50% or loses 40%. The average gain is +5% per toss, a wonderful bet. Now put everything on it, 50 times in a row. The *average* wealth grows more than tenfold. But the *typical* player ends with about **7% of their money**, and three out of four lose. A few
incredibly lucky people carry the average.

**An average across many people is not what happens to one person over time.** This explains more financial misery than any other sentence in this course. Try it in the [lab](/modules/07-predators/lab).

::: info ⚖️ The honest bit
Some people do beat the market or the casino: card counters, a few hedge funds, some professional poker players. They have a measurable edge, large capital, strict bet sizes and treat it as a full-time job. If you are wondering whether you are one of them, the answer is in your records after costs. No records? Then you have an answer.
:::

## If it has stopped being fun

Chasing losses, hiding it, borrowing for it, thinking about it at work: these are signs of an addiction, not of poor maths. Block yourself through your country’s **self-exclusion register**, ask your bank for a gambling block, and call a free helpline. It is treatable, and many people have been
exactly where you are.

## ▶ Walkthrough

<SequencePlayer
  title="A week with a trading app"
  :actors="[
    { id: 'you', label: 'You', icon: '🧑' },
    { id: 'app', label: 'Trading app', icon: '📱' },
    { id: 'pro', label: 'Pro trader', icon: '🤖' },
  ]"
  :steps="[
    { from: 'app', to: 'you', label: 'free 50 bonus!', kind: 'event', say: 'The app gives you fifty to start with. It knows what the average customer is worth to it.' },
    { from: 'you', to: 'app', label: 'deposit 1,000, 20x leverage', say: 'You deposit one thousand and trade with twenty times leverage. Now you control twenty thousand.' },
    { from: 'app', to: 'you', label: 'Monday: +240', kind: 'res', say: 'On Monday you win two hundred and forty. This is the most expensive thing that could have happened.' },
    { from: 'you', to: 'app', label: 'deposit 2,000 more', say: 'You have a talent, clearly. You add two thousand.' },
    { from: 'app', to: 'pro', label: 'your order, for a fee', kind: 'event', say: 'Your orders go to professional firms, which happily trade against them.' },
    { from: 'pro', to: 'you', label: 'spread on every trade', kind: 'error', say: 'On each trade you lose a little on the spread. With leverage, that little is multiplied by twenty.' },
    { from: 'app', to: 'you', label: 'Thursday: -5%, liquidated', kind: 'error', say: 'On Thursday the price dips five percent for forty minutes. At twenty times leverage that is everything. The position is closed automatically.' },
    { label: 'by Friday the price is back', over: ['you', 'app'], say: 'On Friday the price is back where it was. You were right. You are also broke.' },
  ]"
/>

## 🎬 Watch

<VideoEmbed id="HBluLfX2F_k" title="You've (Likely) Been Playing The Game Of Life Wrong" author="Veritasium" />

## Quiz

<Quiz :questions="[
  { q: 'A bet costs 10, with a 10% chance of winning 80. Expected value?', options: ['+2', '−2', '0'], answer: 1, explain: '0.1 × 80 − 10 = −2. You lose 2 on average every time you play.' },
  { q: 'In the Brazilian study, how many of the persistent day traders lost money?', options: ['About half', '75%', '97%'], answer: 2, explain: 'And 1.1% earned more than the minimum wage.' },
  { q: 'Why can a bet with a positive average still ruin a typical player?', options: ['The casino cheats', 'Repeated losses multiply, and a few winners carry the average', 'Taxes'], answer: 1, explain: 'You live through one sequence, not the average of all of them.' },
]" />

## Do this now

If you bet or trade: export the complete history and add up deposits minus withdrawals. Only this number counts. If you do not want to look, that tells you what it says.

## Key takeaways

- Compute the **expected value**, then remember that nobody plays just once.
- **97%** of persistent day traders in one large study lost money.
- Leverage makes being *temporarily* wrong **permanent**.
- The average is not your future. **Survival** comes first.
