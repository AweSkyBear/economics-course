# Stocks, bonds, cash & everything else

> After this lesson you know what each kind of investment is, why it might pay you, and how it can fail.

## Why it matters

If you cannot say in one sentence *who pays you and why*, you are not investing. This one question filters out most of the rubbish that will ever be offered to you.

## Four categories

| You are… | Example | Who pays you | How it fails |
| --- | --- | --- | --- |
| **Owning** | Shares, property, a business | Customers, through profit or rent | Profits fall, or you overpaid |
| **Lending** | Bonds, savings accounts | The borrower, through interest | Default, or inflation |
| **Waiting** | Cash | Nobody much | Inflation, slowly |
| **Hoping** | Gold, crypto, art, sneakers | The next buyer, if there is one | There is no next buyer |

Hoping is not forbidden, but call it by its name. Gold and coins produce nothing. Their return comes entirely from what somebody else pays later.

## Shares

A share is a slice of a company: its future profits, its buildings, its mistakes. You earn from **dividends** and from the **price** rising as profits grow.

Researchers behind the UBS Global Investment Returns Yearbook put the real return of US shares at about **6.6% a year from 1900 to 2025**, against about **1.6% for bonds**. The US was one of the century’s great winners, though. For the world as a whole the long-run figure is closer to 5%.
Russian shareholders in 1917 and Chinese ones in 1949 lost everything. So this course uses **4 to 5% after inflation** as a hopeful but reasonable planning number, before fees.

### One company or all of them?

Economist Hendrik Bessembinder looked at every US stock since 1926. About **4%** of companies account for the entire net gain over Treasury bills. More than half did worse than simply holding those bills, and the most common lifetime result of a single stock was a total loss.

So one share is not "the stock market". It is a ticket in a draw with a few enormous prizes and many blanks. Own all of them and you are sure to own the winners.

## Bonds

A bond is a loan to a government or company. You get interest and your money back on a set date. When market rates rise, existing bonds with lower rates lose value: in 2022 many "safe" bond funds fell by more than 10%. The rule: match the bond’s length to when you need the money.

## Property as an investment

Rent is a real return, and tenants, roofs and empty months are real work. With a loan, it is a leveraged business with a single customer. It suits some people very well. "Passive" it is not.

::: info ⚖️ The honest bit
There is no law of nature that says shares must return 5%. Japanese shares peaked in 1989 and took about 34 years to regain that level. The argument for shares is not a guarantee. It is that people will probably go on running companies that earn profits, and that owning a small part of **all** of them,
worldwide, is the widest net available to you.
:::

## ▶ Walkthrough

<SequencePlayer
  title="Who pays you, and why?"
  :actors="[
    { id: 'you', label: 'You', icon: '🧑' },
    { id: 'co', label: 'Bakery chain', icon: '🥐' },
    { id: 'gov', label: 'Government', icon: '🏛️' },
    { id: 'coin', label: 'MoonCoin', icon: '🪙' },
  ]"
  :steps="[
    { from: 'you', to: 'co', label: 'buy a share: 100', say: 'You buy a share in a bakery chain for one hundred. You now own a tiny part of every croissant it sells.' },
    { from: 'co', to: 'you', label: 'profit: 5 this year', kind: 'res', say: 'Customers bought croissants, so there is profit. About five of it belongs to your share, paid out or reinvested.' },
    { from: 'you', to: 'gov', label: 'lend 100', say: 'You also lend a hundred to the government by buying a bond.' },
    { from: 'gov', to: 'you', label: '3 a year, then 100 back', kind: 'res', say: 'Taxpayers pay you three a year, and you get your hundred back at the end. Less exciting, more certain.' },
    { from: 'you', to: 'coin', label: 'buy MoonCoin: 100', say: 'Then a friend persuades you to buy MoonCoin.' },
    { from: 'coin', to: 'coin', label: 'sells nothing', kind: 'self', say: 'It has no customers, no rent and no interest. It earns nothing.' },
    { from: 'coin', to: 'you', label: 'depends on the next buyer', kind: 'error', say: 'Any gain you make must come out of the pocket of someone who buys later. If nobody does, that is the end of it.' },
  ]"
/>

## 🎬 Watch

<VideoEmbed id="p7HKvqRI_Bo" title="How does the stock market work? - Oliver Elfenbaum" author="TED-Ed" />

## Quiz

<Quiz :questions="[
  { q: 'What was the most common lifetime result of a single US stock since 1926?', options: ['+10% a year', 'Matching the index', 'Losing everything'], answer: 2, explain: 'The market’s gains came from a small minority. That is why owning all of them is safer than choosing a few.' },
  { q: 'Interest rates rise. What happens to bonds you already own?', options: ['They gain value', 'They lose value', 'Nothing'], answer: 1, explain: 'New bonds pay more, so older ones must become cheaper to compete.' },
  { q: 'Which question should come first with any investment?', options: ['What did it return last year?', 'Who pays me, and why?', 'What do my friends hold?'], answer: 1, explain: 'If the answer is “the next buyer”, you are hoping, not investing.' },
]" />

## Do this now

Take everything you own or were recently offered and label it: owning, lending, waiting or hoping. Then look at how much sits in the last group.

## Key takeaways

- Ask of everything: **who pays me, and why?**
- Shares have returned roughly **5 to 7% real** over the very long run, with no promise.
- About **4%** of stocks made all the net gains, so own them all.
- Assets that produce nothing depend on **the next buyer**.
