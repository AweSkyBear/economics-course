# Rent or buy: the honest version

> After this lesson you can compare renting and buying properly, and ignore everyone who says it is obvious.

## Why it matters

"Rent is throwing money away" is among the most expensive sentences in personal finance. So is "your home is a terrible investment". Both compare half of the costs.

## Count what you never get back

Renters have one unrecoverable cost: **rent**. Owners have four, and the mortgage *principal* is not among them, since that part builds your ownership.

| Owner’s unrecoverable cost | Typical per year |
| --- | --- |
| Interest on the loan | Rate × loan |
| Tax, insurance, building fees | 0.3 to 1.5% of the value |
| Maintenance | About 1% of the value |
| What the deposit could have earned elsewhere | 3 to 5% of the deposit |

Add **buying and selling costs** of often 6 to 12% together, which is why short stays rarely pay.

### The 5% rule of thumb

Canadian portfolio manager Ben Felix popularised a shortcut: owners’ unrecoverable costs are about **5% of the home’s value per year**. So multiply the price by 5% and divide by 12.

A 250,000 home: 12,500 a year, about **1,040 a month**. If you can rent an equivalent place for clearly less, renting wins on the numbers. If rent is clearly higher, buying does. The right percentage depends on local tax and
interest rates, so use the lab below for your own case.

## What the arithmetic leaves out

**For buying**
- It is **forced saving**. Many people would never invest the difference. For them a mortgage is the only savings plan that works.
- Nobody can end your lease, and you may paint the wall green.
- A fixed mortgage protects against rising rents.

**For renting**
- You can move for a better job. In your twenties and thirties this may be worth more than any house.
- Your wealth is not one building in one street, in the same town as your job.
- When the roof leaks, you make a phone call.

## What house prices really do

Over the very long run, house prices in most countries have risen only a little faster than inflation, perhaps 1 to 2% a year, with much better decades recently and in popular cities. Much of what owners remember as brilliance was leverage,
inflation and forty years of falling interest rates. The last of these cannot be repeated from here.

::: info ⚖️ The honest bit
The spreadsheet "rent and invest the difference" often wins, on paper. In practice the difference gets spent. Homeowners are far wealthier than renters nearly everywhere: partly because wealthier people buy, partly because owning makes people save. So the question is not
only "which is better?" but "**which one will I actually stick to?**"
:::

## A decision table

| Your situation | Lean |
| --- | --- |
| Staying under 5 years | Rent |
| Deposit would use up your whole buffer | Rent, for now |
| Relationship or job unsettled | Rent |
| Rent well above the 5% figure, staying 10 years | Buy |
| You know you will not invest on your own | Buy, modestly |
| Fear of missing out | Wait a month, then reread this |

## ▶ Walkthrough

<SequencePlayer
  title="Same flat, two households, one year"
  :actors="[
    { id: 'own', label: 'Buyer', icon: '🏠' },
    { id: 'gone', label: 'Gone forever', icon: '🕳️' },
    { id: 'rent', label: 'Renter', icon: '🔑' },
    { id: 'inv', label: 'Investments', icon: '📈' },
  ]"
  :steps="[
    { label: 'flat worth 250,000', over: ['own', 'rent'], say: 'Two households live in identical flats worth two hundred and fifty thousand. One bought with twenty percent down. One rents.' },
    { from: 'own', to: 'gone', label: '7,900 interest', kind: 'error', say: 'In year one the buyer pays about seven thousand nine hundred in interest at four percent.' },
    { from: 'own', to: 'gone', label: '3,750 upkeep, tax, insurance', kind: 'error', say: 'Upkeep, tax and insurance take another three thousand seven hundred and fifty.' },
    { from: 'rent', to: 'gone', label: '12,000 rent', kind: 'error', say: 'The renter pays twelve thousand in rent. It is gone too. So far they are almost level.' },
    { from: 'rent', to: 'inv', label: '50,000 stays invested', kind: 'res', say: 'But the renter still has the fifty thousand that the buyer used as a deposit, and it is earning something.' },
    { from: 'own', to: 'own', label: 'repays 3,500 of the loan', kind: 'self', say: 'The buyer has also paid off about three and a half thousand of the loan. That is saving, not a cost.' },
    { label: 'the winner depends on discipline', over: ['own', 'inv'], say: 'If the renter really invests, it is close. If the renter spends the difference, the buyer wins comfortably.' },
  ]"
/>

## 🎬 Watch

<VideoEmbed id="Uwl3-jBNEd4" title="Renting vs. Buying a Home: The 5% Rule" author="Ben Felix" />

## Run your own numbers

<RentBuyLab />

Change **one** thing at a time. The result reacts strongly to house price growth and years of stay, the two inputs nobody knows. If a tiny change flips the answer, money is not a reason to choose either way, so choose by how you
want to live.

## Quiz

<Quiz :questions="[
  { q: 'Which part of a mortgage payment is not a cost?', options: ['Interest', 'Principal', 'Insurance'], answer: 1, explain: 'Principal turns cash into ownership. It is saving in an awkward form.' },
  { q: 'By the 5% rule, a 300,000 home is about equal to a rent of:', options: ['750', '1,250', '2,000'], answer: 1, explain: '300,000 × 0.05 ÷ 12 = 1,250 per month.' },
  { q: 'Why does a short stay usually favour renting?', options: ['Rents fall quickly', 'Buying and selling costs are spread over few years', 'Banks forbid short loans'], answer: 1, explain: 'Losing 6 to 12% in transaction costs takes years to earn back.' },
]" />

## Do this now

Find the price and the rent for two similar homes in your area. Apply the 5% rule. Now you know which way your local market leans, which is more than most people who will advise you at family dinners.

## Key takeaways

- Compare **unrecoverable** costs: rent against interest, upkeep, taxes and lost returns.
- **Price × 5% ÷ 12** gives the break-even rent, roughly.
- Under five years, usually **rent**.
- Buying’s hidden benefit is **forced saving**. Renting’s is **freedom to move**.
