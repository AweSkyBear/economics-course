<script setup lang="ts">
import { computed, reactive } from 'vue'
import LabFrame from '../LabFrame.vue'
import LineChart from '../LineChart.vue'
import { monteCarlo } from '../../../../../labs/finance'
import { money, short } from '../../money'
const m = reactive({ start: 1000, monthly: 200, mean: 5, sd: 17, fee: 0.2, years: 30 })
const fields = [
  { key: 'start', label: 'Starting amount', min: 0, max: 10000000, step: 500, unit: 'money' },
  { key: 'monthly', label: 'Added every month', min: 0, max: 20000, step: 25, unit: 'money' },
  { key: 'mean', label: 'Average real return per year', min: 0, max: 10, step: 0.5, unit: '%' },
  { key: 'sd', label: 'Volatility (yearly swing)', min: 0, max: 40, step: 1, unit: '%' },
  { key: 'fee', label: 'Total fees per year', min: 0, max: 3, step: 0.05, unit: '%' },
  { key: 'years', label: 'Years', min: 1, max: 45, step: 1 },
]
const base = computed(() => ({ start: m.start, monthly: m.monthly, mean: m.mean / 100, sd: m.sd / 100, years: m.years }))
const mc = computed(() => monteCarlo({ ...base.value, fee: m.fee / 100 }))
const free = computed(() => monteCarlo({ ...base.value, fee: 0 }))
const paid = computed(() => m.start + m.monthly * 12 * m.years)
const series = computed(() => [
  { name: 'Good luck (1 in 10 do better)', color: 3 as const, values: mc.value.p90 },
  { name: 'Middle outcome', color: 1 as const, values: mc.value.p50 },
  { name: 'Bad luck (1 in 10 do worse)', color: 2 as const, values: mc.value.p10 },
])
const stats = computed(() => {
  const lo = mc.value.p10.at(-1)!
  return [
    { label: 'you put in', value: money(paid.value) },
    { label: 'middle outcome', value: money(mc.value.p50.at(-1)!) },
    { label: 'bad-luck outcome', value: money(lo), tone: lo < paid.value ? ('bad' as const) : undefined },
    { label: 'lost to fees in the middle outcome', value: money(free.value.p50.at(-1)! - mc.value.p50.at(-1)!), tone: 'bad' as const },
  ]
})
</script>

<template>
  <LabFrame title="A thousand possible futures" :fields="fields" :model="m" :stats="stats" note="Simulated: 1,000 random histories, in today’s money, before tax. Real markets have fatter tails than this model, so treat the bad-luck line as optimistic.">
    <LineChart title="Portfolio value in today’s money" :series="series" x-label="Years" :format="short" />
  </LabFrame>
</template>
