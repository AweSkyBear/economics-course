# Wages, productivity & bargaining power

> After this lesson you can explain why working harder does not automatically mean earning more, and which levers
> move pay.

## Why it matters

You did everything right. You took on two extra projects, the company had a record year, and your raise was 2.5%. Your
manager is not necessarily evil, and you are not necessarily bad at your job. You are looking at how wages work.

## The range, and where you land in it

For any job there are two numbers:

- **The least you would accept**, which depends on your alternatives: savings, other offers, benefits.
- **The most they would pay**, which depends on what you add and what replacing you would cost.

Pay lands somewhere between the two. *Productivity* moves the upper number. *Bargaining power* decides where in the
range you land. People told to "add value" are told about only half of it.

## What shifted

In the US, median full-time weekly earnings after inflation are only around 10% higher than in 1979, over more than four
decades in which output per hour roughly doubled. Reasons economists point to, roughly in order of how often they
agree:

- **Technology and trade** raised demand for some skills and exposed other jobs to global competition.
- **Unions shrank**, so more people negotiate alone.
- **Employers got larger and fewer** in many local markets.
- **Housing** ate raises in the cities where the good jobs are.
- **Compensation shifted** into health insurance (in the US) that you never see on the payslip.

::: info ⚖️ The honest bit
The famous chart of productivity soaring while pay lies flat is real, but its gap depends on choices: median or average
pay, wages or total compensation, which inflation index. With other reasonable choices much of the gap closes. A fair
reading: typical pay grew **slower** than productivity, the gains were tilted to the top, and nobody serious believes the
gap is either zero or as large as the scariest version.

US household income tells a kinder story: the real median rose about 40% from 1984 to 2025. Part of that is higher pay, and
part is more women in paid work and more education.
:::

## What this means in practice

Your employer’s costs are not your problem, and your rent is not theirs. "I need more because my rent went up" is an
honest argument with no force. What moves the number is one of these:

1. **A credible alternative.** Another offer is the strongest argument in the labour market.
2. **Being costly to replace.** Rare skills, key relationships, knowledge of the system everyone fears.
3. **Knowing the going rate.** You cannot negotiate a range you cannot see.
4. **Not being alone.** Unions and collective agreements raise pay for members and often neighbours too.
5. **A buffer.** Being able to walk away is visible in how you speak.

## ▶ Walkthrough

<SequencePlayer
  title="One raise, negotiated twice"
  :actors="[
    { id: 'you', label: 'You', icon: '🧑' },
    { id: 'boss', label: 'Manager', icon: '👔' },
    { id: 'mkt', label: 'Job market', icon: '📋' },
  ]"
  :steps="[
    { from: 'you', to: 'boss', label: 'I worked really hard', say: 'Round one. You ask for ten percent because you worked hard and your rent went up.' },
    { from: 'boss', to: 'you', label: '2.5%, great job!', kind: 'res', say: 'Your manager believes you. But nothing happens to them if they say no, so you get the default.' },
    { from: 'you', to: 'mkt', label: 'what is this job worth?', say: 'Round two, a year later. You first ask peers, recruiters and job adverts what this role pays.' },
    { from: 'mkt', to: 'you', label: 'offer: +18%', kind: 'event', say: 'Two interviews later you hold a written offer that is eighteen percent higher.' },
    { from: 'you', to: 'boss', label: 'I have an offer. Can you match?', say: 'Same person, same work, same manager. Now saying no has a cost: three months of hiring and a year of training.' },
    { from: 'boss', to: 'boss', label: 'finds budget', kind: 'self', say: 'A budget that did not exist last year is found by Thursday.' },
    { from: 'boss', to: 'you', label: '+15%', kind: 'res', say: 'You did not become fifteen percent better in a week. Your alternatives did.' },
  ]"
/>

## Quiz

<Quiz :questions="[
  { q: 'What decides where in the possible range your pay lands?', options: ['How hard you work', 'Bargaining power', 'Company profit'], answer: 1, explain: 'Productivity sets the ceiling. Alternatives and replaceability decide how close to it you get.' },
  { q: 'Which argument is strongest in a raise talk?', options: ['My rent went up', 'I have been here for six years', 'I have a written offer elsewhere'], answer: 2, explain: 'It changes the cost of saying no. The other two do not.' },
  { q: 'What is a fair summary of the productivity and pay debate?', options: ['Pay kept up perfectly', 'Typical pay grew more slowly, and the size of the gap depends on measurement', 'Pay has not grown at all'], answer: 1, explain: 'The gap is real. The most dramatic version uses the most dramatic choices.' },
]" />

## Do this now

Write down your best realistic alternative if your job ended on Friday. If the answer is "nothing", that explains your
current negotiating position better than any performance review. [Module 05](/modules/05-earning/) works on it.

## Key takeaways

- Productivity sets the **ceiling**. Bargaining power sets **your pay**.
- Typical pay has grown more slowly than output. By how much is honestly disputed.
- Effort without alternatives gets compliments.
- Alternatives, scarcity, information, allies and a buffer move the number.
