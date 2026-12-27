# What money actually is

> After this lesson you can explain why a piece of paper or a number in an app buys bread, and judge
> claims about gold, crypto and "fake money" calmly.

## Why it matters

"Money is fake." "Only gold is real money." "Bitcoin fixes this." Each has a grain of truth and a product
attached. To sort them out you need to know what money does.

## Three jobs

| Job | What it means | What breaks it |
| --- | --- | --- |
| **Medium of exchange** | You can pay with it | Nobody accepts it |
| **Unit of account** | Prices are written in it | It swings 10% a week |
| **Store of value** | It still buys something later | High inflation |

Anything that does all three is money. Cigarettes did it in prison camps. Most things fail at least one:
your house stores value but you cannot buy lunch with a window.

## Money is an IOU

A twenty in your pocket is a promise from a central bank. The number in your banking app is a promise from
a *commercial* bank: it owes you that amount. Your deposit is legally **your loan to the bank**. That
sounds alarming, so states insure it: up to €100,000 per person per bank in the EU, £120,000 in the UK and
$250,000 in the US. Above the limit you are an ordinary creditor.

So why does the promise hold?

- **Taxes.** The state demands taxes in its own currency, so everyone in the country needs some.
- **Law and courts.** Debts can be settled in it.
- **Habit.** You accept it because the next person will.
- **Restraint.** The issuer does not create wildly more of it than there are things to buy.

When the last one goes, the others follow. That is what happened in Weimar Germany, Zimbabwe and Venezuela.

## What about gold and crypto?

**Gold** has kept its buying power roughly over centuries, with awful decades in between. After its 1980 peak
it took more than twenty-five years to get back to the same *nominal* price, and longer after inflation. It
pays no interest and no rent.

**Bitcoin** has a fixed supply and nobody can freeze the network. It is also too volatile to price a
sandwich in, and has several times lost around three quarters of its value. It behaves like a speculative asset
that some people hope becomes money. **Stablecoins** are IOUs again, from a private company.

::: info ⚖️ The honest bit
"Money is just trust" is true, and people say it as if it were a scandal. Marriage, contracts and traffic
lights are also just trust. The useful question is not "is it real?" but "who can break the promise, and what
happens to me if they do?"
:::

## ▶ Walkthrough

<SequencePlayer
  title="Where a card payment really goes"
  :actors="[
    { id: 'you', label: 'You', icon: '🧑' },
    { id: 'b1', label: 'Your bank', icon: '🏦' },
    { id: 'cb', label: 'Central bank', icon: '🏛️' },
    { id: 'b2', label: 'Shop’s bank', icon: '🏦' },
    { id: 'shop', label: 'Shop', icon: '🥖' },
  ]"
  :steps="[
    { from: 'you', to: 'b1', label: 'pay 20', say: 'You tap your card for twenty. No coins move. You are telling your bank to owe you less.' },
    { from: 'b1', to: 'b1', label: 'your balance: -20', kind: 'self', say: 'Your bank lowers the number that says how much it owes you.' },
    { from: 'b1', to: 'cb', label: 'settle 20', say: 'Banks settle with each other using their own accounts at the central bank.' },
    { from: 'cb', to: 'b2', label: 'reserves +20', kind: 'res', say: 'The central bank moves twenty from one bank to the other. This is the money you never see.' },
    { from: 'b2', to: 'shop', label: 'balance +19.80', kind: 'res', say: 'The shop’s bank now owes the shop a little less than twenty.' },
    { label: 'the gap is the fee', over: ['b2', 'shop'], say: 'The missing cents went to banks and card networks. The shop builds that into its prices, so everybody pays it, including people who use cash.' },
  ]"
/>

## 🎬 Watch

<VideoEmbed id="XNu5ppFZbHo" title="What gives a dollar bill its value? - Doug Levinson" author="TED-Ed" />

## Quiz

<Quiz :questions="[
  { q: 'What is the balance in your bank account, legally?', options: ['Your banknotes in a labelled box', 'A debt the bank owes you', 'A share in the bank'], answer: 1, explain: 'You lent the bank money. Deposit insurance exists because of exactly this.' },
  { q: 'You hold 180,000 at one EU bank and it fails. What is normally insured?', options: ['All of it', '100,000', 'Nothing'], answer: 1, explain: 'The EU limit is 100,000 per person per bank. Splitting between two banking groups covers both halves.' },
  { q: 'Which job of money does a very volatile asset fail first?', options: ['Unit of account', 'Being digital', 'Being scarce'], answer: 0, explain: 'If its value jumps around, nobody writes prices or salaries in it.' },
]" />

## Do this now

Look up the deposit-insurance limit in your country and check that every bank or app you use is actually
covered. "Regulated" and "insured" are different words. Several finance apps are only the first.

## Key takeaways

- Money is a **transferable promise** that works because the next person accepts it.
- Your bank balance is **the bank’s debt to you**, insured up to a limit.
- The promise rests on taxes, law, habit and **restraint** by the issuer.
- Gold and crypto swap one kind of trust for another kind of risk.
