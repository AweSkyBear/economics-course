# The mental model: flows, stocks, risk, power

> Four ideas. If you remember nothing else, these will explain most of what happens to your money.

## 1. Flows and stocks

A **flow** is money moving: your salary, your rent, a dividend. A **stock** is money sitting: savings, a
house, a debt. A bathtub has a tap, a drain and a water level.

People argue about flows ("she earns a lot") when the important thing is the stock ("she owns nothing and
owes forty thousand"). A surgeon with a big salary and a bigger lifestyle can be closer to disaster
than a bus driver with a paid-off flat.

Two rules follow:

- **The level only rises if the tap beats the drain.** No investment trick replaces that.
- **Some stocks create flows.** Shares pay dividends, a rented room pays rent. Debt is a stock that creates
  a flow *out*. Wealth, mechanically, is owning stocks that point their flow at you.

## 2. Nominal and real

A **nominal** number is what is printed on it. A **real** number is what it buys. A 3% raise in a year with
4% inflation is a pay cut with a nice email attached. Whenever someone shows you growth, ask: *after
inflation?* Then ask: *after fees and tax?*

## 3. Risk is not the same for everybody

A 500 euro repair is an annoyance to one household and a payday loan for another. Same event, different
consequence. A person with a buffer can wait, compare, refuse and try again. A person without one has to
take the first offer.

That is why **the first few thousand you save are worth more than any later ones**. They do not earn much
interest. They buy the ability to say no.

It is also why advice from rich people can be dangerous. "Take risks!" is sound when failing means moving
back into the guest house. It is bad advice when failing means losing your home.

## 4. Power sets prices

Textbooks say supply and demand set prices, and mostly they do. But who needs the deal more matters
just as much. Your employer can leave your position open for three months. Can you go three months
without pay? If not, that gap is in your salary.

Almost everything practical in this course raises your bargaining power: a buffer, low fixed costs, a skill
several employers want, another offer, a union, knowing the going rate.

::: info ⚖️ The honest bit
These four ideas explain a lot, not everything. Economics is good at mechanisms ("if rates rise, mortgage
payments rise") and poor at forecasts ("rates will rise in March"). Professional forecasters routinely miss
recessions. When anyone, including an economist, tells you confidently what markets will do next year,
they are guessing.
:::

## ▶ Walkthrough

<SequencePlayer
  title="The same broken car, two households"
  :actors="[
    { id: 'life', label: 'Life', icon: '🎲' },
    { id: 'a', label: 'With a buffer', icon: '🛟' },
    { id: 'b', label: 'No buffer', icon: '🧍' },
    { id: 'l', label: 'Payday lender', icon: '🏪' },
  ]"
  :steps="[
    { from: 'life', to: 'a', label: 'car breaks: 500', kind: 'error', say: 'Two people with the same salary have the same car repair. It costs five hundred.' },
    { from: 'life', to: 'b', label: 'car breaks: 500', kind: 'error', say: 'The event is identical. What happens next is not.' },
    { from: 'a', to: 'a', label: 'pay from savings', say: 'The first person pays from the buffer and refills it over the next months. Total cost: five hundred.' },
    { from: 'b', to: 'l', label: 'borrow 500', say: 'The second person needs the car to get to work, so they borrow at a payday lender the same day.' },
    { from: 'l', to: 'b', label: '75 fee every two weeks', kind: 'error', say: 'A typical fee is fifteen per hundred borrowed, every two weeks. If they can only pay the fee, the debt rolls over.' },
    { label: 'four months later: 600 in fees', over: ['b', 'l'], say: 'After eight rollovers they have paid six hundred in fees and still owe the original five hundred.' },
    { from: 'a', to: 'life', label: 'can say no', kind: 'res', say: 'The difference between them was not intelligence or discipline. It was five hundred in the bank on a Tuesday.' },
  ]"
/>

## Quiz

<Quiz :questions="[
  { q: 'Your pay rises 3% while prices rise 4%. What happened?', options: ['You got a small raise', 'Your real pay fell by about 1%', 'Nothing changed'], answer: 1, explain: 'Real change is roughly the nominal change minus inflation. You can buy about 1% less.' },
  { q: 'Why is the first small buffer worth more than its interest?', options: ['Banks pay bonuses on it', 'It lets you wait, compare and refuse bad deals', 'It is tax free'], answer: 1, explain: 'A buffer is bargaining power. It turns emergencies back into inconveniences.' },
  { q: 'Which of these is a stock, not a flow?', options: ['Monthly rent', 'A credit card balance', 'A yearly bonus'], answer: 1, explain: 'The balance is a level. The interest you pay on it is the flow.' },
]" />

## Do this now

Write down one number: how many weeks could you live if your income stopped today? A guess is fine. You
will calculate it properly in [Module 03](/modules/03-your-numbers/).

## Key takeaways

- Watch the **stock**, not only the flow. High income is not wealth.
- Always ask: **after inflation, fees and tax?**
- The same shock costs more when you have **no buffer**.
- Prices and wages reflect **bargaining power**, and you can raise yours.
