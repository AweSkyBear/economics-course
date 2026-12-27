# Mortgages without the fog

> After this lesson you can compare mortgage offers, work out what you can truly afford and spot expensive clauses.

## Why it matters

A mortgage is probably the largest contract of your life. You will sign it tired, in a hurry, surrounded by people who are paid when you sign: the agent, the broker, the bank, the seller. The only person in the room
whose job is to say "this is too much" is you.

## The four dials

| Dial | What it does |
| --- | --- |
| **Principal** | What you borrow. Every 10,000 less at 4.5% saves about 8,200 interest over 30 years |
| **Rate** | Small numbers, large effects |
| **Term** | Longer lowers the payment and raises the total |
| **Fixing period** | How long the rate is guaranteed |

240,000 over 30 years:

| Rate | Payment | Total interest | Interest in the first month |
| --- | --- | --- | --- |
| 3% | 1,012 | 124,000 | 600 |
| 4.5% | 1,216 | 198,000 | 900 |
| 6% | 1,439 | 278,000 | 1,200 |

In the first years you mostly pay interest. That is not a trick: interest is charged on what you still owe, and in the beginning you owe nearly everything.

**Overpaying early is powerful.** An extra 200 a month at 4.5% ends the loan 7.5 years sooner and saves about 56,000. Check for penalties first.

## How much is too much?

The bank tells you the most it can lend without *losing its money*. That is a different question from what you can pay without *losing your mind*. Test it yourself:

- All housing costs (payment, tax, insurance, upkeep, building fees) at or below about **a third of take-home pay**.
- Still payable at **+3 points** if the rate can change.
- Still payable on **one** income for six months, for couples.
- **Three months of buffer left** *after* deposit, fees and moving.

Then live on the new budget for three months before you sign, and save the difference. That is a free rehearsal.

## Clauses to look for

- **Teaser rates** that jump after a year or two.
- **Early repayment charges.** Fine if you know about them.
- **Tied insurance** sold with the loan. Usually cheaper elsewhere.
- **Foreign-currency loans.** Hundreds of thousands of households in Poland, Hungary and Croatia took loans in Swiss francs at low rates. When the franc jumped, many owed more than when they started. **Borrow in the currency you
  earn.**
- **Broker commissions.** Ask: "Who pays you, how much, and do you compare the whole market?"

::: info ⚖️ The honest bit
Mortgage leverage cuts both ways. With a 10% deposit, a 10% rise in price doubles your money, and a 10% fall wipes it out. "House prices always go up" was a popular sentence in Ireland and Spain in 2007. Both markets fell by
a third or more. Owners who could keep paying mostly recovered in time. Those who had to sell did not.
:::

## ▶ Walkthrough

<SequencePlayer
  title="Everyone in the room gets paid"
  :actors="[
    { id: 'you', label: 'You', icon: '🧑' },
    { id: 'agent', label: 'Agent', icon: '🏘️' },
    { id: 'broker', label: 'Broker', icon: '🤝' },
    { id: 'bank', label: 'Bank', icon: '🏦' },
  ]"
  :steps="[
    { from: 'agent', to: 'you', label: 'two other buyers today!', say: 'The agent creates urgency. The agent works for the seller and is paid when the deal closes.' },
    { from: 'you', to: 'broker', label: 'what can I afford?', say: 'You ask a broker what you can afford. The broker is usually paid a share of the loan.' },
    { from: 'broker', to: 'you', label: 'up to 320,000', kind: 'event', say: 'The answer is the maximum. A larger loan means a larger commission.' },
    { from: 'you', to: 'you', label: 'own test: 240,000', kind: 'self', say: 'You run your own test. A third of your pay, three points higher, one income. It says two hundred and forty thousand.' },
    { from: 'you', to: 'bank', label: 'three written offers', say: 'You collect three written offers for the same amount, term and fixing period, so that they can be compared.' },
    { from: 'bank', to: 'you', label: '0.3 points lower', kind: 'res', say: 'You show the best one to the others. One goes down by a third of a point. On this loan that is about fifteen thousand.' },
    { label: 'one afternoon of work', over: ['you', 'bank'], say: 'That was an afternoon of awkward emails. You will rarely be paid better for one.' },
  ]"
/>

## Quiz

<Quiz :questions="[
  { q: 'What does the bank’s maximum tell you?', options: ['What you can comfortably afford', 'The limit of the bank’s own risk', 'What the house is worth'], answer: 1, explain: 'It protects the bank. You need your own, lower number.' },
  { q: 'Why does overpaying in the first years help so much?', options: ['Rates are lower then', 'Each euro of principal removed stops costing interest for decades', 'The bank gives a bonus'], answer: 1, explain: 'Interest is charged on what remains, so early reductions work the longest.' },
  { q: 'You earn in zloty and are offered a cheaper loan in francs. The problem is:', options: ['Paperwork', 'If the franc rises, both your debt and payment rise', 'None, cheaper is cheaper'], answer: 1, explain: 'You would be taking a large currency bet with your home as the stake.' },
]" />

## Do this now

If you have a mortgage: find the date your fixed rate ends and put a reminder **six months before** it. If you plan one: calculate your own maximum with the four tests above, *before* you look at any listings.

## Key takeaways

- The bank’s limit protects **the bank**. Set your own.
- Test at **a third of pay, +3 points, one income**, with a buffer left over.
- Get **three written, comparable offers** and use them against each other.
- Borrow in the currency you **earn**.
