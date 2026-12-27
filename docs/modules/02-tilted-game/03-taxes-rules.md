# Taxes, rules & who writes them

> After this lesson you understand why wages and wealth are taxed so differently, and which legal advantages are open to
> ordinary people too.

## Why it matters

Your tax leaves your salary before you see it. A billionaire’s wealth can rise by a billion in a year and, in most
countries, generate no income tax at all. No crime is involved. Tax systems mostly tax **income when it is realised**, and
wealthy people have a lot of control over when that is.

## Three ways money gets taxed

| Source | When | Typical treatment |
| --- | --- | --- |
| **Wages** | Every month, at source | Income tax plus social contributions, usually the highest combined rate |
| **Capital gains** | When you **sell** | Often a lower or flat rate, sometimes zero after some years |
| **Wealth itself** | Rarely | Property tax, a few wealth taxes, inheritance tax with large exemptions |

## Buy, borrow, die

The best-known strategy, in its American form:

1. **Buy** assets that grow and pay little income.
2. **Borrow** against them to live. Loans are not income, so they are not taxed.
3. **Die.** Heirs inherit at the current value, and the gain that built up over a lifetime is never taxed as income.

A 2021 ProPublica analysis of leaked tax data found that the 25 richest Americans paid federal income tax equal to 3.4% of
their *wealth growth* over five years. That is not the same as a 3.4% tax rate on income, and critics rightly say so. A more
careful 2025 study by Balkir, Saez, Yagan and Zucman estimated a **total** effective rate of about 24% for the top 400, versus
about 30% for the population as a whole.

Both versions agree on direction: at the very top, the rate falls.

## Who writes the rules

You do not need smoke-filled rooms. You need **concentrated benefits and diffuse costs**. A tax exemption may be worth 50 million to
one industry and cost each citizen 2 euros. The industry hires three lobbyists. You do not take a day off work for 2 euros.
Multiply by a few thousand rules.

::: info ⚖️ The honest bit
The rich also pay a large share of all income tax, simply because they have a large share of income. High earners **on a salary**,
like doctors and engineers, are often taxed at the highest rates of anyone. The loophole is owning, not earning a lot.

And taxes do buy things. In countries with high taxes and strong public health care, education and pensions, the average person
needs far less private wealth to be safe.
:::

## The legal advantages that are yours

Nearly every country leaves some doors open to ordinary people. Many are unused, because nobody earns a commission for telling you.

- **Pension accounts** with tax relief, above all an **employer match**: that is a pay rise you must claim.
- **Tax-free or tax-deferred investment accounts** (ISA, PEA, IRA, 401(k) and local versions).
- **Long holding periods**, where gains become tax-free or are taxed less.
- **Deductions** for commuting, home office, training, tools, childcare.
- **Refunds you must request.** In many countries employees who file voluntarily often get money back.

Reducing tax by using the rules as intended is *avoidance* and it is legal. Hiding income is *evasion* and it is a crime. If someone sells
you a structure you cannot explain to a neighbour, assume you are the one who will be explaining it to the tax office.

## ▶ Walkthrough

<SequencePlayer
  title="One hundred thousand, two ways"
  :actors="[
    { id: 'nurse', label: 'Two nurses', icon: '🩺' },
    { id: 'tax', label: 'Tax office', icon: '🏛️' },
    { id: 'heir', label: 'Shareholder', icon: '🎩' },
    { id: 'bank', label: 'Bank', icon: '🏦' },
  ]"
  :steps="[
    { label: 'both are 100,000 richer', over: ['nurse', 'heir'], say: 'Two nurses together earn one hundred thousand this year. A shareholder’s portfolio rises by one hundred thousand.' },
    { from: 'nurse', to: 'tax', label: 'tax + contributions', kind: 'error', say: 'The nurses pay income tax and social contributions every month, before the money reaches them.' },
    { from: 'heir', to: 'tax', label: 'nothing sold: 0', say: 'The shareholder has sold nothing, so in most countries there is no taxable income.' },
    { from: 'heir', to: 'bank', label: 'borrow 60,000', say: 'To pay for living costs they borrow against the shares at a low rate.' },
    { from: 'bank', to: 'heir', label: '60,000, not income', kind: 'res', say: 'A loan is not income. The money is spent, and the shares keep growing.' },
    { label: 'legal, and open to few', over: ['heir', 'bank'], say: 'Nothing illegal happened. But the strategy needs a large portfolio. With five thousand in shares, the bank will not return your call.' },
  ]"
/>

## Quiz

<Quiz :questions="[
  { q: 'Why can very wealthy people have low tax rates legally?', options: ['They are exempt', 'Gains are usually taxed only when sold', 'They pay in shares'], answer: 1, explain: 'Control over the timing of income is worth a great deal.' },
  { q: 'What does the 3.4% ProPublica figure compare?', options: ['Tax with income', 'Tax with growth in wealth', 'Tax with total wealth'], answer: 1, explain: 'It is a useful number, but not comparable to your income tax rate. Precision matters when you argue.' },
  { q: 'Your employer matches pension contributions up to 5% and you put in 0%. What is that?', options: ['Freedom', 'Turning down part of your pay', 'Good diversification'], answer: 1, explain: 'A full match is an immediate 100% return. Hardly anything else in this course comes close.' },
]" />

## Do this now

Search for your country plus: "tax-free investment account", "employer pension match" and "tax deductions employees commonly miss".
Pick the one with the largest benefit and set a date to use it.

## Key takeaways

- Wages are taxed **as earned**, wealth mostly **when sold**.
- At the very top effective rates **fall**. High *salaries* get no such luck.
- Rules drift toward those with **concentrated interests**.
- Use every legal advantage meant for you, starting with an **employer match**.
