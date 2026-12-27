# Why wealth concentrates by itself

> After this lesson you can explain why inequality grows even without villains, and why the first rung of the ladder is
> the hardest.

## Why it matters

The World Inequality Report 2026 estimates that the richest 10% of humanity own about three quarters of all wealth and the
poorest half about 2%. In the US, the Federal Reserve puts the top 1% at close to 30% and the entire bottom half at
about 2.5%. The usual explanations are "they worked harder" and "they stole it". Neither is needed to get these numbers.

## Mechanism 1: compounding needs a surplus

Someone who spends everything they earn has growth of zero, at any return. Someone whose spending is tiny compared with
their wealth can reinvest almost all of it.

| | Worker | Owner |
| --- | --- | --- |
| Wealth | 5,000 | 5,000,000 |
| Return at 5% | 250 | 250,000 |
| Yearly living costs | 26,000 | 120,000 |
| Wealth after living costs, without working | shrinks | **grows by 130,000** |

They get the *same* 5%. One gets a nice dinner and the other gets richer while asleep. Economist Thomas Piketty’s shorthand is
*r > g*: when the return on wealth beats the growth of the economy, old wealth pulls away from new income.

## Mechanism 2: larger sums get better terms

- A big portfolio pays 0.1% in fees; small savers are often sold products at 1.5% or more.
- Banks lend cheaply to those who do not need it.
- The wealthy can afford to hold risky assets through a crash and buy more. Others have to sell at the bottom.

## Mechanism 3: pure luck, multiplied

This is the uncomfortable one. Take 500 people with identical money and skill. Let random pairs bet a small share of the
**poorer** person’s wealth on a fair coin. No one has an edge and no one cheats.

Run it for long enough and nearly everything ends up with a few people. Losing 20% and then winning 20% leaves you at 96, not
100. A run of bad luck takes the poor out of the game, and a run of good luck makes the rich nearly impossible to
ruin. Physicists call it the **yard-sale model**, and you will run it yourself in [the lab](/modules/02-tilted-game/lab).

So extreme concentration is the *default* of a multiplicative economy. Keeping it moderate takes something that pushes the
other way: taxes, public education, wars (sadly), or shared ownership.

::: info ⚖️ The honest bit
The yard-sale model is a toy. Real trades usually make **both** sides better off, and real economies grow. It shows that unequal
outcomes do not *prove* theft or merit. It does not prove that any particular fortune is luck. Piketty’s *r > g* is also disputed:
heirs spend, divide and lose fortunes, and many of the richest people today were not on the lists forty years ago.
:::

## What this means for you

- **Get to a surplus, any surplus.** Moving from 0 to 5% saved is a change of kind, not of size.
- **Avoid ruin above all.** The game is multiplicative, so one zero ends it.
- **Keep fees and interest low.** That is the part of the rich person’s advantage you can copy.
- **Do not read net worth as a score of character.** Theirs or yours.

## ▶ Walkthrough

<SequencePlayer
  title="Same return, different planets"
  :actors="[
    { id: 'w', label: 'Has 5,000', icon: '👷' },
    { id: 'm', label: 'Market', icon: '📈' },
    { id: 'o', label: 'Has 5 million', icon: '🎩' },
  ]"
  :steps="[
    { from: 'm', to: 'w', label: '5% = 250', kind: 'res', say: 'A good year. The market pays five percent to everybody. The worker gets two hundred and fifty.' },
    { from: 'm', to: 'o', label: '5% = 250,000', kind: 'res', say: 'The owner gets the same five percent. It is a quarter of a million.' },
    { from: 'w', to: 'w', label: 'new tyres', kind: 'self', say: 'The worker’s gain goes on tyres. Nothing is left to reinvest.' },
    { from: 'o', to: 'm', label: 'reinvest 130,000', say: 'The owner lives very well on one hundred and twenty thousand and puts the rest back.' },
    { label: 'then: market −40%', over: ['w', 'm', 'o'], kind: 'note', say: 'Now a crash. Both portfolios fall by forty percent.' },
    { from: 'w', to: 'm', label: 'job lost, must sell', kind: 'error', say: 'The crash came with a recession. The worker loses the job and sells at the bottom to pay rent.' },
    { from: 'o', to: 'm', label: 'buys the dip', say: 'The owner does not need the money, so they buy more, from people who do.' },
    { label: 'nobody cheated', over: ['w', 'o'], say: 'Both followed the rules. The gap grew in the good year, and it grew again in the bad one.' },
  ]"
/>

## 🎬 Watch

<VideoEmbed id="QPKKQnijnsM" title="Wealth Inequality in America" author="politizane" />

## Quiz

<Quiz :questions="[
  { q: 'What does the yard-sale model demonstrate?', options: ['That the rich always cheat', 'That fair, random trades alone can concentrate wealth', 'That trade is bad'], answer: 1, explain: 'It shows concentration needs neither villains nor heroes. It does not say anything about a specific fortune.' },
  { q: 'You lose 20%, then gain 20%. Where are you?', options: ['Back at the start', '4% down', '4% up'], answer: 1, explain: '100 × 0.8 × 1.2 = 96. Losses weigh more than equal gains.' },
  { q: 'Which advantage of large fortunes can a small saver copy most easily?', options: ['Private equity access', 'Low fees', 'A family office'], answer: 1, explain: 'Broad index funds now cost small savers about what they cost institutions.' },
]" />

## Do this now

Find out whether your net worth grew in the last twelve months, and by how much came from **saving** and how much from
**returns**. For almost everybody below 100,000 the answer is nearly all saving. That tells you where to put your effort.

## Key takeaways

- Compounding works for people with a **surplus**. The first surplus is the hard part.
- Concentration is the **default**, and it needs no villain.
- Losses hurt more than equal gains help, so **avoiding ruin** comes first.
- Wealth is weak evidence of merit, and poverty is weak evidence of its absence.
