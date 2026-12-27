// All the arithmetic behind the interactive labs, as pure functions.
// The Vue components only draw what these return; labs/finance.test.ts checks them.

/** Small seeded random generator, so every simulation is repeatable. */
export function rng(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function normal(r: () => number): number {
  const u = Math.max(r(), 1e-12)
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r())
}

export function percentile(sorted: number[], p: number): number {
  if (!sorted.length) return NaN
  const i = (sorted.length - 1) * p
  const lo = Math.floor(i)
  const hi = Math.ceil(i)
  return sorted[lo] + (sorted[hi] - sorted[lo]) * (i - lo)
}

/** What `amount` buys after `years`, in today's money, if it earns `rate` while prices rise by `inflation`. */
export function realValue(amount: number, rate: number, inflation: number, years: number): number {
  return amount * ((1 + rate) / (1 + inflation)) ** years
}

/** Balance after every year with monthly contributions at the end of each month. */
export function growth(start: number, monthly: number, annual: number, years: number): number[] {
  const m = (1 + annual) ** (1 / 12) - 1
  const out = [start]
  let b = start
  for (let i = 1; i <= years * 12; i++) {
    b = b * (1 + m) + monthly
    if (i % 12 === 0) out.push(b)
  }
  return out
}

/** Level monthly payment that clears a loan in `months`. */
export function loanPayment(principal: number, apr: number, months: number): number {
  const r = apr / 12
  return r === 0 ? principal / months : (principal * r) / (1 - (1 + r) ** -months)
}

export interface Payoff {
  months: number // Infinity when the payment never clears the debt
  interest: number
  balances: number[] // balance at month 0, 1, 2…
}

/** Pay `payment(balance)` every month until the debt is gone (or give up after 100 years). */
export function payoff(balance: number, apr: number, payment: (b: number) => number): Payoff {
  const r = apr / 12
  const balances = [balance]
  let b = balance
  let interest = 0
  for (let m = 1; m <= 1200; m++) {
    const i = b * r
    interest += i
    b = b + i - Math.min(b + i, payment(b))
    if (b < 0.005) return { months: m, interest, balances: [...balances, 0] }
    balances.push(b)
    if (m === 1200 || b > balance * 50) break
  }
  return { months: Infinity, interest: Infinity, balances }
}

/** Typical card minimum: this month's interest plus a share of the balance, with a floor. */
export function cardMinimum(apr: number, share = 0.01, floor = 25) {
  return (b: number) => Math.max(floor, b * (apr / 12) + b * share)
}

/** Percentile bands for a portfolio with random yearly returns (lognormal, no fat tails: real life is rougher). */
export function monteCarlo(o: {
  start: number; monthly: number; mean: number; sd: number; fee: number; years: number; paths?: number; seed?: number
}) {
  const paths = o.paths ?? 1000
  const r = rng(o.seed ?? 7)
  const sigma = Math.sqrt(Math.log(1 + (o.sd / (1 + o.mean)) ** 2))
  const mu = Math.log(1 + o.mean) - sigma ** 2 / 2
  const byYear: number[][] = Array.from({ length: o.years + 1 }, () => [])
  for (let p = 0; p < paths; p++) {
    let b = o.start
    byYear[0].push(b)
    for (let y = 1; y <= o.years; y++) {
      const g = Math.exp(mu + sigma * normal(r)) * (1 - o.fee)
      b = b * g + o.monthly * 12 * Math.sqrt(g)
      byYear[y].push(b)
    }
  }
  const at = (q: number) => byYear.map((v) => percentile([...v].sort((a, b) => a - b), q))
  return { p10: at(0.1), p50: at(0.5), p90: at(0.9) }
}

/**
 * Yard-sale economy: everybody starts equal and trades pairwise on a fair coin flip.
 * The stake is a share of the POORER trader's wealth. `tax` is a flat yearly wealth tax shared out equally.
 */
export function yardSale(o: { people: number; years: number; stake: number; tax: number; seed?: number }) {
  const r = rng(o.seed ?? 11)
  const w = new Array(o.people).fill(1)
  const top: number[] = []
  const bottom: number[] = []
  const record = () => {
    const s = [...w].sort((a, b) => b - a)
    const total = s.reduce((a, b) => a + b, 0)
    const sum = (a: number[]) => a.reduce((x, y) => x + y, 0)
    top.push(sum(s.slice(0, Math.round(o.people * 0.1))) / total)
    bottom.push(sum(s.slice(Math.round(o.people * 0.5))) / total)
  }
  record()
  for (let y = 0; y < o.years; y++) {
    for (let k = 0; k < o.people * 5; k++) {
      const i = Math.floor(r() * o.people)
      const j = Math.floor(r() * o.people)
      if (i === j) continue
      const stake = Math.min(w[i], w[j]) * o.stake
      const sign = r() < 0.5 ? 1 : -1
      w[i] += sign * stake
      w[j] -= sign * stake
    }
    if (o.tax > 0) {
      const pot = w.reduce((a, b) => a + b, 0) * o.tax
      for (let i = 0; i < w.length; i++) w[i] = w[i] * (1 - o.tax) + pot / w.length
    }
    record()
  }
  return { top, bottom }
}

/** Repeatedly bet a fixed fraction of your bankroll. Returns the typical path, not just the average. */
export function betting(o: {
  pWin: number; win: number; lose: number; fraction: number; rounds: number; players?: number; seed?: number
}) {
  const players = o.players ?? 2000
  const r = rng(o.seed ?? 3)
  const w = new Array(players).fill(1)
  const median = [1]
  for (let t = 0; t < o.rounds; t++) {
    for (let i = 0; i < players; i++) w[i] *= r() < o.pWin ? 1 + o.fraction * o.win : 1 - o.fraction * o.lose
    median.push(percentile([...w].sort((a, b) => a - b), 0.5))
  }
  const edge = o.pWin * o.win - (1 - o.pWin) * o.lose
  return {
    median,
    expected: median.map((_, t) => (1 + o.fraction * edge) ** t), // exact mathematical average
    losers: w.filter((x) => x < 1).length / players,
    kelly: Math.max(0, Math.min(1, o.pWin / o.lose - (1 - o.pWin) / o.win)),
  }
}

/** Success = (1-luck)*skill + luck*chance. Who wins when many people compete for few places? */
export function luckContest(o: { people: number; winners: number; luck: number; rounds?: number; seed?: number }) {
  const r = rng(o.seed ?? 5)
  const rounds = o.rounds ?? 200
  let winnerSkill = 0
  let winnerLuck = 0
  let bestWon = 0
  for (let k = 0; k < rounds; k++) {
    const people = Array.from({ length: o.people }, () => {
      const skill = r()
      const chance = r()
      return { skill, chance, score: (1 - o.luck) * skill + o.luck * chance }
    })
    const best = people.reduce((a, b) => (b.skill > a.skill ? b : a))
    const won = people.sort((a, b) => b.score - a.score).slice(0, o.winners)
    winnerSkill += won.reduce((a, b) => a + b.skill, 0) / won.length
    winnerLuck += won.reduce((a, b) => a + b.chance, 0) / won.length
    if (won.includes(best)) bestWon++
  }
  return { winnerSkill: winnerSkill / rounds, winnerLuck: winnerLuck / rounds, bestWon: bestWon / rounds }
}

/** Years until savings cover spending, starting from `have` years of spending already invested. */
export function yearsToFreedom(savingsRate: number, realReturn: number, withdrawal: number, have = 0): number {
  if (savingsRate >= 1) return 0
  const target = 1 / withdrawal
  if (have >= target) return 0
  const save = savingsRate / (1 - savingsRate) // measured in years of spending
  if (realReturn === 0) return save > 0 ? (target - have) / save : Infinity
  if (save <= 0 && have <= 0) return Infinity
  return Math.log((target * realReturn + save) / (have * realReturn + save)) / Math.log(1 + realReturn)
}

/** Months of cash left. Infinity when income covers spending. */
export function runway(cash: number, spending: number, income: number): number {
  return spending <= income ? Infinity : Math.max(0, cash) / (spending - income)
}

/** Net worth of renting vs buying the same home, year by year, investing whichever cash flow is left over. */
export function rentVsBuy(o: {
  price: number; deposit: number; mortgageRate: number; termYears: number; rent: number
  houseGrowth: number; rentGrowth: number; investReturn: number; upkeep: number; buyCost: number; sellCost: number; years: number
}) {
  const down = o.price * o.deposit
  const pay = loanPayment(o.price - down, o.mortgageRate, o.termYears * 12)
  const m = (1 + o.investReturn) ** (1 / 12) - 1
  let loan = o.price - down
  let renter = down + o.price * o.buyCost
  let buyerPot = 0
  let house = o.price
  let rent = o.rent
  const buy = [house * (1 - o.sellCost) - loan]
  const rentWorth = [renter]
  for (let y = 1; y <= o.years; y++) {
    for (let k = 0; k < 12; k++) {
      const due = loan > 0.005 ? Math.min(pay, loan * (1 + o.mortgageRate / 12)) : 0
      loan = Math.max(0, loan * (1 + o.mortgageRate / 12) - due)
      const owner = due + (house * o.upkeep) / 12
      renter = renter * (1 + m) + Math.max(0, owner - rent)
      buyerPot = buyerPot * (1 + m) + Math.max(0, rent - owner)
    }
    house *= 1 + o.houseGrowth
    rent *= 1 + o.rentGrowth
    buy.push(house * (1 - o.sellCost) - loan + buyerPot)
    rentWorth.push(renter)
  }
  return { buy, rent: rentWorth, payment: pay }
}

/** Yearly pay with a steady raise plus a jump every `every` years (0 = never). */
export function career(start: number, raise: number, jump: number, every: number, years: number): number[] {
  const out = [start]
  for (let y = 1; y < years; y++) out.push(out[y - 1] * (1 + (every && y % every === 0 ? jump : raise)))
  return out
}

/** Units you must sell each month before you earn anything. */
export function breakEven(price: number, variable: number, fixed: number): number {
  return price <= variable ? Infinity : Math.ceil(fixed / (price - variable))
}
