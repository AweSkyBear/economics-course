<script setup lang="ts">
import { computed, reactive } from 'vue'
import LabFrame from '../LabFrame.vue'
import LineChart from '../LineChart.vue'
import { rentVsBuy } from '../../../../../labs/finance'
import { money, short } from '../../money'
const m = reactive({ price: 250000, deposit: 20, rate: 4, rent: 1000, house: 2.5, rentG: 2.5, invest: 6, upkeep: 1.5, years: 25 })
const p = (key: string, label: string, max: number, step = 0.1, min = 0) => ({ key, label, min, max, step, unit: '%' })
const fields = [
  { key: 'price', label: 'Home price', min: 10000, max: 5000000, step: 5000, unit: 'money' },
  { key: 'rent', label: 'Rent for the same home, per month', min: 0, max: 20000, step: 50, unit: 'money' },
  p('deposit', 'Deposit', 100, 5, 5), p('rate', 'Mortgage rate', 15), p('house', 'House price growth per year', 10, 0.1, -3),
  p('rentG', 'Rent growth per year', 10), p('invest', 'Investment return if you rent and invest the difference', 12),
  p('upkeep', 'Upkeep, tax and insurance, % of value per year', 5), { key: 'years', label: 'Years you stay', min: 1, max: 40, step: 1 },
]
const r = computed(() => rentVsBuy({
  price: m.price, deposit: m.deposit / 100, mortgageRate: m.rate / 100, termYears: 30, rent: m.rent, houseGrowth: m.house / 100,
  rentGrowth: m.rentG / 100, investReturn: m.invest / 100, upkeep: m.upkeep / 100, buyCost: 0.04, sellCost: 0.04, years: m.years,
}))
const series = computed(() => [
  { name: 'Buy', color: 1 as const, values: r.value.buy },
  { name: 'Rent and invest the difference', color: 2 as const, values: r.value.rent },
])
const stats = computed(() => {
  const cross = r.value.buy.findIndex((b, i) => b >= r.value.rent[i])
  const d = r.value.buy.at(-1)! - r.value.rent.at(-1)!
  return [
    { label: 'mortgage payment per month (30 years)', value: money(r.value.payment) },
    { label: 'first year in which buying is ahead', value: cross < 0 ? 'not in this period' : 'year ' + cross },
    { label: (d >= 0 ? 'buyer' : 'renter') + ' is ahead at the end by', value: money(Math.abs(d)) },
  ]
})
</script>

<template>
  <LabFrame title="Rent vs buy, with every cost counted" :fields="fields" :model="m" :stats="stats" note="Assumes 4% costs to buy and 4% to sell, no taxes or subsidies, and a renter who really invests every spare cent. Most do not, which is the best argument for buying.">
    <LineChart title="Net worth if you cashed out that year" :series="series" x-label="Years" :format="short" />
  </LabFrame>
</template>
