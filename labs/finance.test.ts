import { test } from 'node:test'
import assert from 'node:assert/strict'
import * as f from './finance.ts'

const near = (a: number, b: number, tol: number) => assert.ok(Math.abs(a - b) <= tol, `${a} is not within ${tol} of ${b}`)

test('cash at 0% loses about a third of its value in 20 years at 2% inflation', () => {
  near(f.realValue(10000, 0, 0.02, 20), 6729.7, 0.1)
  near(f.realValue(100, 0.03, 0.03, 50), 100, 1e-9)
})

test('growth matches the closed form', () => {
  const m = 1.07 ** (1 / 12) - 1
  near(f.growth(1000, 100, 0.07, 30).at(-1)!, 1000 * 1.07 ** 30 + (100 * (1.07 ** 30 - 1)) / m, 0.01)
  assert.equal(f.growth(0, 100, 0, 2).at(-1), 2400)
})

test('loan payment: textbook 200k at 6% over 30 years is 1,199.10', () => {
  near(f.loanPayment(200000, 0.06, 360), 1199.1, 0.01)
  assert.equal(f.loanPayment(1200, 0, 12), 100)
})

test('payoff clears a loan exactly on schedule, and detects a debt trap', () => {
  const pay = f.loanPayment(5000, 0.21, 36)
  const p = f.payoff(5000, 0.21, () => pay)
  near(p.months, 36, 1)
  near(p.interest, pay * 36 - 5000, 0.1)
  assert.equal(f.payoff(5000, 0.24, () => 90).months, Infinity)
})

test('card minimums take many times longer than a fixed payment', () => {
  const min = f.payoff(5000, 0.21, f.cardMinimum(0.21))
  const fixed = f.payoff(5000, 0.21, () => 200)
  assert.ok(min.months > 4 * fixed.months, `${min.months} vs ${fixed.months}`)
  assert.ok(min.interest > 3 * fixed.interest)
})

test('monte carlo: no volatility equals plain compounding; fees hurt; bands are ordered', () => {
  const base = { start: 1000, monthly: 0, mean: 0.05, sd: 0, fee: 0, years: 10 }
  near(f.monteCarlo(base).p50.at(-1)!, 1000 * 1.05 ** 10, 0.01)
  const v = f.monteCarlo({ ...base, sd: 0.17 })
  assert.ok(v.p10.at(-1)! < v.p50.at(-1)! && v.p50.at(-1)! < v.p90.at(-1)!)
  assert.ok(f.monteCarlo({ ...base, sd: 0.17, fee: 0.02 }).p50.at(-1)! < v.p50.at(-1)!)
})

test('yard sale: fair trades concentrate wealth, a small redistribution limits it', () => {
  const free = f.yardSale({ people: 200, years: 100, stake: 0.2, tax: 0 })
  const taxed = f.yardSale({ people: 200, years: 100, stake: 0.2, tax: 0.05 })
  near(free.top[0], 0.1, 1e-9)
  assert.ok(free.top.at(-1)! > 0.7, `top ${free.top.at(-1)}`)
  assert.ok(taxed.top.at(-1)! < free.top.at(-1)!)
})

test('betting: +50% / -40% has a positive average and a ruined median', () => {
  const b = f.betting({ pWin: 0.5, win: 0.5, lose: 0.4, fraction: 1, rounds: 50 })
  assert.ok(b.expected.at(-1)! > 10)
  assert.ok(b.median.at(-1)! < 0.3)
  assert.ok(b.losers > 0.7)
  near(b.kelly, 0.25, 1e-9)
})

test('luck contest: a little luck matters a lot at the top', () => {
  const none = f.luckContest({ people: 1000, winners: 10, luck: 0 })
  const some = f.luckContest({ people: 1000, winners: 10, luck: 0.1 })
  assert.equal(none.bestWon, 1)
  assert.ok(some.winnerLuck > 0.8, `luck ${some.winnerLuck}`)
  assert.ok(some.winnerSkill > 0.9)
})

test('years to freedom: 50% saved at 5% real is about 17 years', () => {
  near(f.yearsToFreedom(0.5, 0.05, 0.04), 16.6, 0.1)
  assert.equal(f.yearsToFreedom(0, 0.05, 0.04), Infinity)
  near(f.yearsToFreedom(0.5, 0, 0.04), 25, 1e-9)
  assert.equal(f.yearsToFreedom(0.1, 0.05, 0.04, 30), 0)
})

test('runway, break-even, career', () => {
  assert.equal(f.runway(6000, 2000, 0), 3)
  assert.equal(f.runway(6000, 2000, 2500), Infinity)
  assert.equal(f.breakEven(50, 20, 900), 30)
  assert.equal(f.breakEven(10, 12, 900), Infinity)
  assert.equal(f.career(100, 0, 0.1, 2, 4).at(-1)!.toFixed(2), '110.00')
})

test('rent vs buy: buyer ends owning the house; costless identical flows break even', () => {
  const o = { price: 300000, deposit: 0.2, mortgageRate: 0.04, termYears: 30, rent: 1200, houseGrowth: 0.03, rentGrowth: 0.03, investReturn: 0.06, upkeep: 0.015, buyCost: 0.03, sellCost: 0.03, years: 30 }
  const r = f.rentVsBuy(o)
  assert.ok(r.buy.at(-1)! >= 300000 * 1.03 ** 30 * 0.97 - 1)
  assert.ok(r.rent[0] > r.buy[0], 'buying starts behind because of transaction costs')
  // 100% deposit, no growth, no returns, no costs, no rent: both sides keep exactly the price
  const z = f.rentVsBuy({ ...o, deposit: 1, rent: 0, houseGrowth: 0, investReturn: 0, upkeep: 0, buyCost: 0, sellCost: 0 })
  near(z.buy.at(-1)!, 300000, 1e-6)
  near(z.rent.at(-1)!, 300000, 1e-6)
})
