// Single source of truth for the curriculum.
// The sidebar, progress tracking and "next lesson" navigation are all generated from this file.
// Every lesson listed here MUST exist as `docs/<base><slug>.md`.

export interface Lesson {
  slug: string // file name without .md ('index' = overview page)
  title: string
  minutes: number // estimated reading + walkthrough time
}

export interface Module {
  id: string // '01'
  title: string
  base: string // url base, e.g. '/modules/01-money/'
  summary: string
  lab?: string // Vue component that must appear in the module
  lessons: Lesson[]
}

export const modules: Module[] = [
  {
    id: '00',
    title: 'Start Here',
    base: '/start/',
    summary: 'What this course promises, what it refuses to promise, and the four ideas everything else hangs on.',
    lessons: [
      { slug: 'index', title: 'Welcome & the honesty contract', minutes: 8 },
      { slug: 'mental-model', title: 'The mental model: flows, stocks, risk, power', minutes: 12 },
    ],
  },
  {
    id: '01',
    title: 'How Money Works',
    base: '/modules/01-money/',
    summary: 'What money is, who creates it, and why it leaks value.',
    lab: 'InflationLab',
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-what-money-is', title: 'What money actually is', minutes: 10 },
      { slug: '02-banks-create-money', title: 'How banks create money', minutes: 12 },
      { slug: '03-inflation', title: 'Inflation: the quiet transfer', minutes: 12 },
      { slug: '04-interest-rates', title: 'Interest rates & central banks', minutes: 12 },
      { slug: 'lab', title: 'Lab: the melting pile of cash', minutes: 15 },
    ],
  },
  {
    id: '02',
    title: 'The Tilted Game',
    base: '/modules/02-tilted-game/',
    summary: 'Why the system favours people who already own things, and whether that is inevitable.',
    lab: 'YardSaleLab',
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-wages-power', title: 'Wages, productivity & bargaining power', minutes: 12 },
      { slug: '02-capital-compounds', title: 'Why wealth concentrates by itself', minutes: 12 },
      { slug: '03-taxes-rules', title: 'Taxes, rules & who writes them', minutes: 12 },
      { slug: '04-is-it-inevitable', title: 'Is it inevitable? The case against this course', minutes: 12 },
      { slug: 'lab', title: 'Lab: a perfectly fair economy', minutes: 15 },
    ],
  },
  {
    id: '03',
    title: 'Your Real Numbers',
    base: '/modules/03-your-numbers/',
    summary: 'Net worth, cash flow, runway: the only dashboard that matters.',
    lab: 'StatementLab',
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-balance-sheet', title: 'Your balance sheet & cash flow', minutes: 12 },
      { slug: '02-spending-system', title: 'A spending system that survives real life', minutes: 12 },
      { slug: '03-cost-of-being-poor', title: 'The cost of being poor & the first buffer', minutes: 12 },
      { slug: 'lab', title: 'Lab: your personal balance sheet', minutes: 30 },
    ],
  },
  {
    id: '04',
    title: 'Debt & Housing',
    base: '/modules/04-debt-housing/',
    summary: 'Compound interest pointed at you, and the biggest purchase of your life.',
    lab: 'DebtLab',
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-how-interest-eats', title: 'How interest eats you', minutes: 12 },
      { slug: '02-getting-out', title: 'Getting out of debt', minutes: 12 },
      { slug: '03-mortgages', title: 'Mortgages without the fog', minutes: 12 },
      { slug: '04-rent-vs-buy', title: 'Rent or buy: the honest version', minutes: 15 },
      { slug: 'lab', title: 'Lab: escape velocity', minutes: 20 },
    ],
  },
  {
    id: '05',
    title: 'Earning More',
    base: '/modules/05-earning/',
    summary: 'Your income is your biggest asset for decades. Manage it like one.',
    lab: 'CareerLab',
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-what-sets-pay', title: 'What really sets your pay', minutes: 12 },
      { slug: '02-negotiation', title: 'Negotiation for people who hate it', minutes: 15 },
      { slug: '03-skills-moves', title: 'Skills, moves & side income', minutes: 12 },
      { slug: 'lab', title: 'Lab: what one conversation is worth', minutes: 20 },
    ],
  },
  {
    id: '06',
    title: 'Investing Without Illusions',
    base: '/modules/06-investing/',
    summary: 'What you own, what it can do for you, and what it costs.',
    lab: 'InvestLab',
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-what-you-own', title: 'Stocks, bonds, cash & everything else', minutes: 12 },
      { slug: '02-index-fees', title: 'Index funds & the tyranny of fees', minutes: 12 },
      { slug: '03-risk-behaviour', title: 'Risk, crashes & your own behaviour', minutes: 12 },
      { slug: '04-boring-plan', title: 'The boring plan, step by step', minutes: 12 },
      { slug: 'lab', title: 'Lab: a thousand possible futures', minutes: 20 },
    ],
  },
  {
    id: '07',
    title: 'Predators & Traps',
    base: '/modules/07-predators/',
    summary: 'Who profits from your hope, fear and hurry.',
    lab: 'BetLab',
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-gambling-trading', title: 'Gambling, day trading & leverage', minutes: 12 },
      { slug: '02-gurus-mlm', title: 'Gurus, MLMs & selling the dream', minutes: 12 },
      { slug: '03-scams-insurance', title: 'Scams, pressure & insurance', minutes: 12 },
      { slug: 'lab', title: 'Lab: the good bet that ruins you', minutes: 15 },
    ],
  },
  {
    id: '08',
    title: 'Think Like a Millionaire',
    base: '/modules/08-millionaire/',
    summary: 'What wealthy people really do differently, minus the mythology.',
    lab: 'LuckLab',
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-who-they-are', title: 'Who millionaires actually are', minutes: 12 },
      { slug: '02-ownership-leverage', title: 'Ownership & the four kinds of leverage', minutes: 12 },
      { slug: '03-asymmetric-bets', title: 'Asymmetric bets & staying in the game', minutes: 12 },
      { slug: '04-luck-status', title: 'Luck, status & the stories winners tell', minutes: 12 },
      { slug: 'lab', title: 'Lab: who gets to the top?', minutes: 15 },
    ],
  },
  {
    id: '09',
    title: 'Building Something You Own',
    base: '/modules/09-business/',
    summary: 'Starting small without betting the house.',
    lab: 'BusinessLab',
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-unit-economics', title: 'Does it work on paper?', minutes: 12 },
      { slug: '02-start-small', title: 'Start small, sell first, survive', minutes: 12 },
      { slug: '03-equity-deals', title: 'Equity, partners & contracts', minutes: 12 },
      { slug: 'lab', title: 'Lab: break-even & your real hourly rate', minutes: 20 },
    ],
  },
  {
    id: '10',
    title: 'When Things Break',
    base: '/modules/10-shocks/',
    summary: 'Recessions, layoffs, bubbles and the politics of money.',
    lab: 'ShockLab',
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-recessions-layoffs', title: 'Recessions & the layoff playbook', minutes: 12 },
      { slug: '02-bubbles-crises', title: 'Bubbles, crashes & currency crises', minutes: 12 },
      { slug: '03-changing-the-rules', title: 'Changing the rules, together', minutes: 10 },
      { slug: 'lab', title: 'Lab: stress-test your household', minutes: 20 },
    ],
  },
  {
    id: '11',
    title: 'A Life, Not a Spreadsheet',
    base: '/modules/11-life/',
    summary: 'Family, retirement, and knowing when you have enough.',
    lab: 'FreedomLab',
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-retirement', title: 'Retirement without a miracle', minutes: 12 },
      { slug: '02-family-money', title: 'Partners, children & parents', minutes: 12 },
      { slug: '03-enough', title: 'How much is enough?', minutes: 10 },
      { slug: 'lab', title: 'Lab: your freedom number', minutes: 20 },
    ],
  },
  {
    id: '12',
    title: 'Capstone: Your Money Plan',
    base: '/modules/12-capstone/',
    summary: 'One page, your numbers, your decisions.',
    lab: 'PlanBuilder',
    lessons: [
      { slug: 'index', title: 'Capstone overview', minutes: 5 },
      { slug: '01-diagnose', title: 'Diagnose: find your bottleneck', minutes: 20 },
      { slug: '02-build', title: 'Build the one-page plan', minutes: 40 },
      { slug: '03-review', title: 'Run it: the quarterly review', minutes: 12 },
    ],
  },
]

export const reference = {
  title: 'Reference',
  base: '/reference/',
  pages: [
    { slug: 'index', title: 'Reference home' },
    { slug: 'decision-guides', title: 'Decision guides' },
    { slug: 'cheatsheets', title: 'Cheat sheets & scripts' },
    { slug: 'glossary', title: 'Glossary' },
    { slug: 'sources', title: 'Sources & further reading' },
  ],
}

export function lessonPath(m: Module, l: Lesson): string {
  return l.slug === 'index' ? m.base : `${m.base}${l.slug}`
}

export const allLessons = modules.flatMap((m) =>
  m.lessons.map((l) => ({ module: m, lesson: l, path: lessonPath(m, l) })),
)
