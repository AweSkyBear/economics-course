# A spending system that survives real life

> After this lesson you have a setup that saves by default, needs about ten minutes a month and does not depend on
> willpower.

## Why it matters

Detailed budgets work like crash diets: impressive for three weeks. The people selling you things employ whole teams to beat your self-control at eleven at night.
You will not win that by trying harder. You win it by setting things up so that you rarely have to try.

## The three-account setup

1. **Bills account.** Salary lands here. All fixed costs leave from here.
2. **Spending account**, with the card you carry. It gets a fixed amount every *week*. When it is empty, the week is over.
3. **Future account**, at a different bank, without a card. It gets its transfer the **day after payday**.

The order is everything: **income − saving = spending**, never income − spending = saving.

Add a **yearly pot** too. Add up the costs that "surprise" you every year (insurance, holidays, gifts, car service, school), divide by twelve, and move that
amount monthly. December is not an emergency. It comes every year.

## Cut big, cut once

| Decision | Typical effect per month | How often you decide |
| --- | --- | --- |
| Housing: a flatmate, a smaller place, a cheaper area | 150 to 600 | Once |
| Transport: one car less, or an older one | 150 to 500 | Once |
| Food: cook four more evenings | 100 to 250 | Weekly |
| Insurance, phone, energy, internet: compare and switch | 30 to 120 | Yearly |
| Forgotten subscriptions | 10 to 60 | Yearly |
| Coffee | 20 to 60 | Daily, with resentment |

Housing and transport usually decide the game. People who fight over coffee while financing a new car are bailing out a boat with a teaspoon and a hole.

## Tricks being played on you

- **Anchoring.** "Was 199, now 89." It was never 199.
- **Small monthly amounts.** "Only 39 a month" for 36 months is 1,404. Always multiply.
- **Free trials** that count on you forgetting. Cancel the minute you sign up; most keep running to the end.
- **Buy now, pay later.** It removes the pain of paying, which is exactly what it is for.
- **Lifestyle creep.** Every raise finds a new "need". Send **half of every raise** to the future account before you get used to it.

For anything above a day’s pay, wait 72 hours. Most wants do not survive the weekend.

::: info ⚖️ The honest bit
Frugality has a floor and earnings do not, at least not such a low one. You cannot save your way to security on a very low income, and extreme frugality costs friendships and health.
Cut what you do not care about without mercy, so that you can spend on what you do. If a coffee with a friend is the best part of your week, buy the coffee.
:::

## ▶ Walkthrough

<SequencePlayer
  title="The same month, rewired"
  :actors="[
    { id: 'job', label: 'Employer', icon: '🏢' },
    { id: 'bills', label: 'Bills', icon: '🧾' },
    { id: 'fut', label: 'Future', icon: '🌱' },
    { id: 'card', label: 'Spending card', icon: '💳' },
  ]"
  :steps="[
    { from: 'job', to: 'bills', label: '+2,200 on the 25th', kind: 'res', say: 'Salary lands in the bills account, which has no card you carry.' },
    { from: 'bills', to: 'fut', label: '220 on the 26th', kind: 'event', say: 'The next morning ten percent leaves automatically. You never saw it, so you do not miss it.' },
    { from: 'bills', to: 'fut', label: '90 to the yearly pot', kind: 'event', say: 'Ninety goes to the pot for insurance, gifts and repairs that happen every year.' },
    { from: 'bills', to: 'card', label: '90 every Monday', kind: 'event', say: 'Your card gets ninety a week. One number to remember, and it resets on Monday.' },
    { from: 'card', to: 'card', label: 'Thursday: 12 left', kind: 'self', say: 'On Thursday there is twelve left. No spreadsheet is needed to know what that means.' },
    { from: 'fut', to: 'bills', label: 'tooth: 170', kind: 'res', say: 'The tooth breaks again. This time the yearly pot pays, and nothing else changes.' },
    { label: 'no willpower was used', over: ['bills', 'fut'], say: 'Same salary, same person, same tooth. The default changed, and the default nearly always wins.' },
  ]"
/>

## Quiz

<Quiz :questions="[
  { q: 'When should the transfer to savings run?', options: ['At the end of the month, with whatever is left', 'The day after payday', 'When you feel ready'], answer: 1, explain: 'What is left over tends towards zero. Paying your future first makes saving the default.' },
  { q: 'A sofa costs “only 45 a month” for 40 months. What does it cost?', options: ['450', '1,800', 'It depends on how it feels'], answer: 1, explain: '45 × 40 = 1,800. Monthly prices exist so that you do not do this multiplication.' },
  { q: 'Where do most big savings hide?', options: ['Coffee and snacks', 'Housing and transport', 'Streaming'], answer: 1, explain: 'One decision about a flat or a car can outweigh a decade of skipped coffees.' },
]" />

## Do this now

Set up **one** automatic transfer for the day after your next payday. If you are unsure of the amount, take 20. The amount is easy to raise later. The transfer’s
existence is the achievement.

## Key takeaways

- **Income − saving = spending.** Automate it.
- Weekly money on a separate card beats categories.
- Fix **housing and transport** before coffee.
- Always multiply the monthly price.
- Send half of every raise to the future before you get used to it.
