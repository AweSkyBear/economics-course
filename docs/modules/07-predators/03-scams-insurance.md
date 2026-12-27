# Scams, pressure & insurance

> After this lesson you recognise the four-part pattern of nearly every scam, and know which risks to insure and which to carry yourself.

## Why it matters

Victims are not stupid. Doctors, lawyers and police officers fall for scams. The people behind them do it all day, with scripts, and catch you on a bad day. You cannot be alert all the time, so you need rules that work when you are tired.

## The pattern

1. **Someone contacts you**, seemingly from an authority, a bank, a loved one or an attractive stranger.
2. **Strong feeling**: fear, greed, love, shame.
3. **Hurry**: now, today, before the account is closed.
4. **An unusual payment or secrecy**: crypto, gift cards, a "safe account", "do not tell the bank".

Two out of four are enough. Stop.

### Rules for bad days

- **Hang up and call back** using a number you find yourself. Real banks do not mind.
- No bank or police force *ever* asks you to move money to a safe account. Ever.
- Agree on a **family code word.** Voices can be cloned from a few seconds of audio.
- A new online friend who brings up an investment is **not** a friend. In "pig butchering" scams it takes months, small withdrawals work at first, and the profits on screen are drawn.
- **Never decide on the day.** "I never sign on the same day" is a full sentence.
- "Guaranteed 10% a year" is a guarantee of only one thing.

If it has happened: call your bank **right away**, then the police, and tell someone. Then expect a second wave: "recovery agents" who promise to get your money back for a fee are the same people.

## Insurance: buying off the disaster

Insurance pays back less than it takes in, on average; otherwise insurers would go broke. So buy it only where the loss would **ruin** you.

| Insure | Usually skip |
| --- | --- |
| Damage you cause to others (liability) | Phone and gadget cover |
| Health, if not provided | Extended warranties |
| Inability to work, if you live off your work | Small luggage cover |
| Death, **if someone depends on your income**: plain term life | Life insurance mixed with investment |
| Your home, if you own it | Anything sold at the till |

Two rules: **the highest excess you can pay out of your buffer**, since that lowers the premium, and **compare every two or three years**. A buffer is also a kind of insurance, the only one that pays back when nothing happens.

::: info ⚖️ The honest bit
Insurance companies do reject valid claims, or offer too little at first. Read the exclusions before signing, answer the health questions with painful accuracy, photograph what you own, and object in writing if they refuse. Most countries have a free ombudsman for this. Few people use it.
:::

## ▶ Walkthrough

<SequencePlayer
  title="A call from your bank"
  :actors="[
    { id: 'scam', label: 'Caller', icon: '🎭' },
    { id: 'you', label: 'You', icon: '🧑' },
    { id: 'bank', label: 'Real bank', icon: '🏦' },
  ]"
  :steps="[
    { from: 'scam', to: 'you', label: 'this is the fraud team', say: 'The display shows your bank’s name. Displays can be faked. They know your name and the last four digits of your card.' },
    { from: 'scam', to: 'you', label: 'someone is emptying it now!', kind: 'error', say: 'Fear, and hurry. You can feel your heart beat. That is the technique, and it works on everybody.' },
    { from: 'scam', to: 'you', label: 'move it to a safe account', kind: 'error', say: 'Here is the request. No real bank ever asks for this. A safe account is somebody else’s account.' },
    { from: 'scam', to: 'you', label: 'tell nobody, staff involved', kind: 'error', say: 'And secrecy, so that no one can break the spell.' },
    { from: 'you', to: 'scam', label: 'I will call you back', say: 'You do not need to be sure. You do not need to be polite. You have one rule, and you follow it. You hang up.' },
    { from: 'you', to: 'bank', label: 'number on your card', say: 'You call the number printed on your card, if possible from a different phone.' },
    { from: 'bank', to: 'you', label: 'nothing wrong here', kind: 'res', say: 'Your account is fine. That call was the only danger to it.' },
  ]"
/>

## Quiz

<Quiz :questions="[
  { q: 'Your child calls from an unknown number, crying, and needs 2,000 immediately. First step?', options: ['Pay, it is your child', 'Ask for the code word, or call the number you already have', 'Ask for the bank details'], answer: 1, explain: 'Voices can be imitated. A real emergency survives a two-minute check.' },
  { q: 'Which of these is most worth insuring?', options: ['A new 900 phone', 'Your ability to work', 'A flight for 120'], answer: 1, explain: 'Insure losses that would ruin you, and carry small ones yourself.' },
  { q: 'You were scammed and a company offers to recover it for 500 up front. This is:', options: ['Your best chance', 'Very probably the second scam', 'A normal legal service'], answer: 1, explain: 'Lists of victims are sold. Go to your bank and the police, which cost nothing.' },
]" />

## Do this now

Agree on a **family code word** tonight, including with older relatives. It takes two minutes. Then list your insurance policies and strike out any where you could pay the damage from your buffer.

## Key takeaways

- Contact + emotion + **hurry** + strange payment or secrecy = scam.
- **Hang up. Call back** on a number you looked up yourself.
- **Never sign on the same day.**
- Insure what would **ruin** you, skip what would annoy you.
