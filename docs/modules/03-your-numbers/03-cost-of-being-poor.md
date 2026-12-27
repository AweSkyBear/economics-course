# The cost of being poor & the first buffer

> After this lesson you can name the traps that make poverty expensive and have a plan for your first thousand.

## Why it matters

In the Federal Reserve’s survey for 2025, only 63% of US adults said they would cover an unexpected 400 dollar bill with cash or its equivalent. Twelve percent could not
pay it at all. Being short of money is not just having less. It also raises the price of nearly everything.

## The poverty premium

Terry Pratchett described it best with boots: a rich man buys a good pair that lasts ten years; a poor man buys cheap ones every year, ends up paying twice as much, and still has wet
feet.

| You cannot afford… | So you pay… |
| --- | --- |
| The yearly insurance bill | 10 to 20% more in instalments |
| A deposit on a better flat | Higher rent, or a longer commute |
| The dentist now | The root canal later |
| Car maintenance | The breakdown |
| A bulk pack | The small one, at double the unit price |
| Being overdrawn | The fee for being poor on the wrong day |
| Waiting for a better job | Years on a lower salary |

## The mental tax

Money worry takes up attention. A well-known 2013 study reported that thinking about a big repair bill lowered poorer participants’ scores in reasoning tests considerably.

::: info ⚖️ The honest bit
Be careful with that study. When researchers re-ran 20 experiments from the wider "scarcity" field in 2021, only 4 gave a clear repeat of the original result. The idea that
money stress wears people down is plausible and matches what people report. The precise laboratory numbers you see quoted are not solid.
:::

Either way the practical lesson stands: **do not plan on being at your best when you are broke.** Decide things in advance and automate them.

## The first buffer

The goal is not "three to six months". From zero that sounds like a joke. Go in steps:

1. **100.** Prevents an overdraft fee.
2. **500.** Covers most repairs. You are out of the payday lender’s reach.
3. **One month of essentials.** A late salary is no longer a crisis.
4. **Three months**, then up to six if your income is irregular or you alone support others.

### Where the first 500 comes from

- **Sell things.** Most homes contain a few hundred in unused items.
- **Claim what is yours.** Billions in benefits, tax refunds and energy support go unclaimed every year. Use an official benefits calculator. An afternoon of forms may be the best-paid
  afternoon of your year.
- **Call and ask.** Utilities, landlords, hospitals and tax offices agree to instalments surprisingly often, *before* you miss a payment.
- **One-off work**, with an end date: "until I have 500".
- **Windfalls.** Refunds, birthday money and extra pay go straight to the buffer until it is full.

### Where to keep it

In an insured, instant-access account at a **different bank** from your daily one. Not in shares, not in crypto, not locked in for a year. It should be boring and slightly inconvenient.

### When to use it

Write down the rule now: *unexpected, necessary, urgent*. All three. A sale is none of them.

## ▶ Walkthrough

<SequencePlayer
  title="How 500 stops the spiral"
  :actors="[
    { id: 'you', label: 'You', icon: '🧑' },
    { id: 'util', label: 'Utility', icon: '💡' },
    { id: 'bank', label: 'Bank', icon: '🏦' },
    { id: 'buf', label: 'Buffer', icon: '🛟' },
  ]"
  :steps="[
    { from: 'util', to: 'you', label: 'bill: 180, due today', kind: 'error', say: 'Your salary comes on Friday. The energy bill is collected on Wednesday.' },
    { from: 'util', to: 'bank', label: 'collect 180', say: 'Without a buffer, the direct debit fails.' },
    { from: 'bank', to: 'you', label: 'failed payment fee', kind: 'error', say: 'The bank charges you for not having money.' },
    { from: 'util', to: 'you', label: 'late fee + reminder', kind: 'error', say: 'The utility charges a late fee as well. Two days have cost you several hours of work.' },
    { label: 'next month starts behind', over: ['you', 'bank'], say: 'So next month starts with less, which makes the next failed payment more likely. This is the spiral.' },
    { from: 'you', to: 'buf', label: 'with a buffer: take 180', say: 'Replay it with five hundred set aside. You move one hundred and eighty over.' },
    { from: 'buf', to: 'util', label: 'paid on time', kind: 'res', say: 'The bill is paid. On Friday you put it back. Total cost: zero.' },
  ]"
/>

## Quiz

<Quiz :questions="[
  { q: 'What is the poverty premium?', options: ['A government benefit', 'Paying more for the same things because you lack cash', 'A type of insurance'], answer: 1, explain: 'Instalments, late fees, cheap goods that break and missed discounts add up to a real surcharge.' },
  { q: 'Starting from zero, what is the first sensible goal?', options: ['Six months of expenses', '100, then 500', 'Investing 50 a month'], answer: 1, explain: 'Small goals are reachable, and the first 500 removes the most expensive kind of borrowing.' },
  { q: 'Your buffer is full and a phone you want is 30% off. Do you use it?', options: ['Yes, that is a saving', 'No, it fails the test'], answer: 1, explain: 'Unexpected, necessary, urgent. A sale is none of the three.' },
]" />

## Do this now

Pick one: list three things to sell tonight, or spend twenty minutes with your country’s official benefits calculator. Book it like a dentist appointment.

## Key takeaways

- Lack of cash **raises prices**. That is a mechanism, not a character flaw.
- The first **500** has the best return in this course.
- Claim what you are owed, and call **before** you miss a payment.
- Buffer rule: **unexpected, necessary, urgent**.
