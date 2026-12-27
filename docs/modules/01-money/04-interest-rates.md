# Interest rates & central banks

> After this lesson you can follow a rate decision and know what it does to your mortgage, job, savings and
> investments.

## Why it matters

Eight times a year or so, a few officials change a number by a quarter of a percent and the news acts as if it
were a cup final. For someone with a 240,000 variable mortgage, a move from 3% to 6% raises the payment from
about 1,012 to 1,439 a month. That is 5,100 a year, decided in a room you are not in.

## What an interest rate is

It is the **price of having money now instead of later**. It pays the lender for three things:

- **Waiting**, plus expected **inflation**.
- **Risk** that you do not pay. This is why a government borrows at 3% and a credit card charges 21%.
- **Because they can.** Less competition and less informed customers mean higher rates.

The number that matters is the **real rate**: interest minus inflation. A 4% savings account in a year of 5%
inflation loses money.

## What central banks do

They set the very short-term rate at which banks park and borrow money overnight. Other rates follow loosely.

| When rates rise | When rates fall |
| --- | --- |
| Loans cost more, fewer are taken | Loans cost less, more are taken |
| Spending and hiring slow down | Spending and hiring speed up |
| House and share prices feel pressure | House and share prices get support |
| Savers earn more | Savers earn less |
| Existing bonds fall in price | Existing bonds rise in price |

Put bluntly: **a central bank fights inflation by making the economy weaker**, and part of how that works is
fewer people getting jobs and raises. The cost lands on workers who had little to do with the inflation. The
alternative, letting inflation run, also lands on them.

## What they cannot do

They cannot build houses, drill for gas, or raise productivity. They work with long delays, often a year or more. And
long-term rates, the ones behind fixed mortgages, are set by bond markets, which may move the other way.

::: info ⚖️ The honest bit
There are two lazy stories about central banks: wise technocrats, or puppets of the banks. In reality they are
well-informed people with one blunt tool who are often late. In 2021 many called inflation temporary, and then
had to raise rates at the fastest pace in decades. So do not arrange your life around their forecasts, or
anyone else’s.
:::

## What this means for your decisions

- **Variable loan?** Work out the payment at your rate **plus three points**. If that breaks you, the loan is too big.
- **Savings?** Banks raise loan rates quickly and savings rates slowly. Move your money: loyalty is rarely paid.
- **Fixing a mortgage?** You are buying insurance, not placing a bet on rates. Judge it by whether you could survive
  being wrong.
- **Waiting for rates to fall before you buy a home?** When they fall, prices often rise. Nobody rings a bell.

## ▶ Walkthrough

<SequencePlayer
  title="From a rate decision to your kitchen table"
  :actors="[
    { id: 'cb', label: 'Central bank', icon: '🏛️' },
    { id: 'bank', label: 'Banks', icon: '🏦' },
    { id: 'firm', label: 'Your employer', icon: '🏭' },
    { id: 'you', label: 'You', icon: '🧑' },
  ]"
  :steps="[
    { label: 'inflation is too high', over: 'cb', say: 'Prices are rising too fast, so the central bank decides to slow the economy down.' },
    { from: 'cb', to: 'bank', label: 'policy rate up', say: 'Parking money at the central bank now pays banks more, so lending it to anybody else must pay more too.' },
    { from: 'bank', to: 'you', label: 'mortgage 3% → 6%', kind: 'error', say: 'Variable loans reprice within weeks. On two hundred and forty thousand that is about four hundred and thirty more each month.' },
    { from: 'bank', to: 'firm', label: 'credit costs more', kind: 'error', say: 'Your employer’s loans get more expensive as well.' },
    { from: 'firm', to: 'you', label: 'hiring freeze, small raise', kind: 'error', say: 'The company postpones the new branch and freezes hiring. Your bargaining power drops.' },
    { from: 'you', to: 'firm', label: 'spend less', say: 'You and millions of others spend less, so shops cannot raise prices as easily.' },
    { from: 'bank', to: 'you', label: 'savings rate, slowly', kind: 'res', say: 'Your savings account pays more too, eventually, and mostly if you move it.' },
    { label: '12-18 months on: inflation cools', over: ['cb', 'you'], say: 'Inflation comes down. It worked, and the bill was paid mostly by borrowers and job seekers.' },
  ]"
/>

## Quiz

<Quiz :questions="[
  { q: 'Your savings earn 4% while inflation is 5%. What is your real rate?', options: ['About +9%', 'About +1%', 'About −1%'], answer: 2, explain: 'Interest minus inflation. You are losing buying power, just more slowly.' },
  { q: 'How do higher rates bring inflation down?', options: ['By lowering production costs', 'By reducing borrowing, spending and hiring', 'By fixing prices'], answer: 1, explain: 'It works by weakening demand. That is why it hurts.' },
  { q: 'What is the sane test for a variable-rate loan?', options: ['Do experts expect lower rates?', 'Could you still pay if the rate rose by three points?', 'Is today’s payment comfortable?'], answer: 1, explain: 'You cannot predict rates. You can check whether you would survive them.' },
]" />

## Do this now

Compare your savings rate with the best insured instant-access account in your country. If the gap is above one
percentage point, move the money this week. On 10,000 that is 100 a year for half an hour of work.

## Key takeaways

- Interest is the price of **time, risk and weak competition**.
- Only the **real** rate counts.
- Central banks cool inflation by **cooling the economy**, with a long delay.
- Stress-test loans at **+3 points**, and never plan around a forecast.
