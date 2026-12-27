# How banks create money

> After this lesson you know where most money comes from, why lending booms push up house prices, and
> which popular version of this story is wrong.

## Why it matters

Ask ten people where money comes from and nine say "the government prints it". In modern economies most of
it is created by commercial banks, at the moment they approve a loan. This is no conspiracy theory: the Bank
of England explained it in plain language in 2014, noting that bank deposits made up about 97% of the broad
money in circulation there.

## Loans create deposits

The schoolbook story goes: grandma deposits 100, the bank keeps 10 and lends out 90. The real sequence is the
other way round.

1. You ask for a 200,000 mortgage. The bank decides you will probably pay.
2. It writes two entries: **you owe the bank 200,000**, and **the bank owes you 200,000** (your deposit).
3. That deposit did not exist a second ago. You pay the seller with it. It is now money in the economy.
4. As you repay the principal over 30 years, that money is **destroyed** again.

The bank’s balance sheet, before and after:

| | Assets (owed to the bank) | Liabilities (owed by the bank) |
| --- | --- | --- |
| Before | 0 | 0 |
| After approval | +200,000 (your mortgage) | +200,000 (your deposit) |

## What stops them creating infinite money?

- **Capital rules.** Losses must be covered by the owners’ money, so lending is capped by capital.
- **Funding.** When you pay the seller, their bank may be a different one, and yours has to settle.
- **Profit.** Loans that are not repaid eat the bank.
- **The central bank’s interest rate**, which makes borrowing more or less attractive.
- **You.** No borrowers, no loans, no new money.

## Why this shapes your life

**New money goes where banks like to lend, and they like property.** A house is excellent collateral. In
many rich countries most bank lending is mortgages on homes that already exist. More credit chasing roughly the
same number of houses means higher prices. That helps people who own, and hurts those who do not yet.

This is one version of the **Cantillon effect**, after an 18th-century banker: new money is not spread evenly
from a helicopter. Whoever gets it first can spend it before prices adjust.

**Credit is also what makes booms and busts.** Good times make lending look safe, lending makes times good.
Then it reverses, and everybody wants to repay at once.

::: info ⚖️ The honest bit
Two popular exaggerations. First, "banks create money from nothing, so your loan is not real": courts reject
this everywhere, and people who stop paying on that theory lose their homes. Second, "printing always goes to
the rich": central-bank bond buying did lift asset prices, but it also lowered unemployment, which matters most
to people without assets. Economists still argue about the net effect.
:::

## ▶ Walkthrough

<SequencePlayer
  title="A mortgage creates money, then destroys it"
  :actors="[
    { id: 'you', label: 'Buyer', icon: '🧑' },
    { id: 'bank', label: 'Bank', icon: '🏦' },
    { id: 'seller', label: 'Seller', icon: '🏠' },
  ]"
  :steps="[
    { from: 'you', to: 'bank', label: 'can I borrow 200,000?', say: 'The bank does not go to the vault to count other people’s savings. It checks whether you are likely to pay.' },
    { from: 'bank', to: 'bank', label: 'writes two entries', kind: 'self', say: 'It records a loan, which is its asset, and a deposit in your name, which is its debt to you.' },
    { from: 'bank', to: 'you', label: 'deposit +200,000', kind: 'event', say: 'That deposit is brand new money. The total amount in the economy just went up by two hundred thousand.' },
    { from: 'you', to: 'seller', label: 'pay 200,000', say: 'You buy the house. The new money now belongs to the seller, who spends it or uses it to bid for another house.' },
    { from: 'you', to: 'bank', label: '1,013 a month, 30 years', say: 'You repay. At four and a half percent the payment is about one thousand and thirteen a month.' },
    { from: 'bank', to: 'bank', label: 'principal vanishes', kind: 'self', say: 'The part that repays the loan cancels both entries. That money stops existing.' },
    { label: 'interest: about 165,000', over: ['you', 'bank'], say: 'The interest does not vanish. About one hundred and sixty-five thousand goes to the bank’s staff, costs, depositors and shareholders.' },
  ]"
/>

## 🎬 Watch

<VideoEmbed id="CvRAqR2pAgw" title="Money creation in the modern economy - Quarterly Bulletin" author="Bank of England" />

<VideoEmbed id="fTTGALaRZoc" title="Banking Explained – Money and Credit" author="Kurzgesagt – In a Nutshell" />

## Quiz

<Quiz :questions="[
  { q: 'When does most new money appear?', options: ['When the mint prints notes', 'When banks grant loans', 'When people save'], answer: 1, explain: 'A loan creates a matching deposit. Notes and coins are a small share of all money.' },
  { q: 'What happens to money when loan principal is repaid?', options: ['It moves to the central bank', 'It disappears', 'It becomes bank profit'], answer: 1, explain: 'Repayment cancels the deposit against the loan. Only the interest is income for the bank.' },
  { q: 'Why does easy credit tend to push up house prices?', options: ['Banks set the prices', 'Buyers can bid more for a supply of homes that grows slowly', 'Builders are banned from building'], answer: 1, explain: 'Credit raises what buyers can pay. If supply barely moves, price does.' },
]" />

## Do this now

If you have a loan, find your last statement and split the payment into **interest** and **principal**. If you
cannot find both numbers in five minutes, that tells you something about who the statement was designed for.

## Key takeaways

- Commercial banks create most money **by lending**. Repayment destroys it.
- Limits are capital, funding, risk and the central bank’s rate, not a pile of savings.
- New credit flows largely into **property**, which rewards existing owners.
- "The loan is not real" is a scam theory. Do not try it in court.
