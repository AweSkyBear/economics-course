# The boring plan, step by step

> After this lesson you can set up a simple, cheap, long-term investment plan, know what to ignore and when to change something.

## Why it matters

There are thousands of products, channels and opinions. The plan that academic research keeps arriving at fits on a postcard. It sounds too simple to be worth much, and nobody advertises it because there is almost nothing to earn from it.

## The postcard

> 1. No expensive debt. Three to six months of essentials in cash.
> 2. Take the full employer pension match.
> 3. Use tax-favoured accounts first.
> 4. Buy one global index fund, every month, automatically.
> 5. Add bonds or savings for the part you cannot bear to see fall.
> 6. Look once a year. Ignore everything else.

This describes a widely used general approach. Whether it suits you depends on taxes, currency, job security, health and family, so check it against your own circumstances, or with a fee-only adviser.

## Setting it up

**1. The account.** Look for a regulated broker or platform with low or no custody fees, free savings plans, and client assets held separately from the firm’s own. Check the licence in your **regulator’s register**, not on the company’s website.

**2. The fund.** The criteria that matter:

- Index covers the **whole world**, or at least all developed markets.
- Ongoing charge **under about 0.3%**.
- Large (hundreds of millions or more) and several years old.
- Legally suitable for you. EU residents normally use **UCITS** funds, and the country where the fund is based affects taxes.
- *Accumulating* (reinvests dividends) or *distributing* (pays them out): choose what is taxed better locally.

**3. The amount.** Whatever leaves after payday without hurting. 50 a month is a real beginning.

**4. The date.** The day after payday. You can forget it now.

## What does it add up to?

300 a month at 5% real return minus 0.2% fee, in today’s money:

| Years | You paid in | Worth, if returns were smooth |
| --- | --- | --- |
| 10 | 36,000 | about 46,000 |
| 20 | 72,000 | about 120,000 |
| 30 | 108,000 | about 236,000 |

Returns are not smooth. In the lab’s simulation the middle outcome after 30 years is around 190,000, one in ten ends below about 94,000, and one in ten above 418,000. The range is the honest answer.

And note: this makes you **comfortable, not rich**. Rich usually takes a high income, a business, an inheritance or a lot of luck. Someone who tells you that 300 a month makes a millionaire is using nominal numbers, 11% returns, or both.

## Questions everybody asks

**All at once or in slices?** With a lump sum, investing at once has won about two thirds of the time historically, as markets rise more often than they fall. If a crash next month would make you sell, spread it over 6 to 12 months on fixed dates. Peace of mind has value too.

**Is now a bad time?** It has always looked like a bad time. If your horizon is over ten years, the start date matters less than starting.

**What about a bit of fun?** Fine. At most 5%, in a separate account, and do not top it up. Compare it with your index fund after three years. This lesson is cheap at that price.

**Ethical funds?** Reasonable, if it matters to you. Read what they actually hold, because the labels are generous, and check the fee.

## When to change something

- Your life changes: child, illness, divorce, a purchase within five years.
- Your mix has drifted by more than 5 to 10 points. Correct it once a year with new money.
- A clearly cheaper equivalent appears, and switching does not trigger large taxes.

**Not** because of elections, headlines, a good year or a bad one.

::: info ⚖️ The honest bit
With an unstable income and 80 left at the end of the month, all this will change your life less than a better contract will. Investing works on what is left over. If you are early on, spend your energy on [earning](/modules/05-earning/) and let this run quietly in the background.
:::

## ▶ Walkthrough

<SequencePlayer
  title="An investment plan in one afternoon"
  :actors="[
    { id: 'you', label: 'You', icon: '🧑' },
    { id: 'reg', label: 'Regulator', icon: '🛡️' },
    { id: 'brk', label: 'Broker', icon: '🏦' },
    { id: 'fund', label: 'World fund', icon: '🌍' },
  ]"
  :steps="[
    { from: 'you', to: 'you', label: 'buffer full, cards paid', kind: 'self', say: 'First check: three months in cash and no expensive debt. If not, stop here and come back later.' },
    { from: 'you', to: 'reg', label: 'is this broker licensed?', say: 'You look up the broker in the regulator’s own register. Scammers copy names and logos, but they cannot copy that entry.' },
    { from: 'reg', to: 'you', label: 'yes, since 2012', kind: 'res', say: 'It is licensed, with a matching name and web address.' },
    { from: 'you', to: 'brk', label: 'open tax-favoured account', say: 'You open the tax-favoured account first, if your country has one.' },
    { from: 'you', to: 'brk', label: '300 on the 26th, monthly', say: 'You set up a monthly plan for the day after payday.' },
    { from: 'brk', to: 'fund', label: 'buys a bit of 3,000+ firms', kind: 'event', say: 'Every month a small amount goes into thousands of companies in dozens of countries.' },
    { label: 'a year of headlines', over: ['you', 'fund'], say: 'A year passes. There were eleven reasons to sell and nine reasons to buy more. You read a few of them.' },
    { from: 'you', to: 'brk', label: 'yearly check: 20 minutes', say: 'Once a year you check amount, fees and mix. Then you close the tab and go outside.' },
  ]"
/>

## Quiz

<Quiz :questions="[
  { q: 'What comes before the first investment?', options: ['A trading app', 'Clearing expensive debt and building a cash buffer', 'A view on the economy'], answer: 1, explain: 'Without them the first bad month forces you to sell.' },
  { q: 'Where do you check whether a broker is real?', options: ['Its website', 'Reviews', 'The regulator’s own register'], answer: 2, explain: 'Websites and reviews can be faked in an afternoon.' },
  { q: 'What is a good reason to change your plan?', options: ['A worrying headline', 'You want to buy a home in three years', 'Your fund rose 20%'], answer: 1, explain: 'Your life and horizon changed. The market moving is not news about you.' },
]" />

## Do this now

If steps 1 and 2 of the postcard are done, open the account this week and start with a small amount. If they are not, write down the date by which they will be. Both count as progress.

## Key takeaways

- **One global fund, low cost, automatic, for decades.** That is most of it.
- Verify licences with the **regulator**.
- Think in **ranges**, and in today’s money.
- Change the plan when your **life** changes, not the news.
