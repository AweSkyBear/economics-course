<script setup lang="ts">
import { computed, reactive } from 'vue'
import LabFrame from '../LabFrame.vue'
import LineChart from '../LineChart.vue'
import { realValue } from '../../../../../labs/finance'
import { money, pct, short } from '../../money'
const m = reactive({ amount: 10000, rate: 0.5, inflation: 3, years: 20 })
const fields = [
  { key: 'amount', label: 'Money today', min: 0, max: 10000000, step: 500, unit: 'money' },
  { key: 'rate', label: 'Interest it earns, after tax', min: 0, max: 15, step: 0.1, unit: '%' },
  { key: 'inflation', label: 'Inflation', min: 0, max: 20, step: 0.1, unit: '%' },
  { key: 'years', label: 'Years', min: 1, max: 50, step: 1 },
]
const years = computed(() => Array.from({ length: m.years + 1 }, (_, i) => i))
const series = computed(() => [
  { name: 'Number on the statement', color: 1 as const, dashed: true, values: years.value.map((y) => m.amount * (1 + m.rate / 100) ** y) },
  { name: 'What it buys (today’s prices)', color: 2 as const, values: years.value.map((y) => realValue(m.amount, m.rate / 100, m.inflation / 100, y)) },
])
const real = computed(() => (1 + m.rate / 100) / (1 + m.inflation / 100) - 1)
const stats = computed(() => {
  const end = series.value[1].values.at(-1)!
  return [
    { label: 'balance on paper', value: money(series.value[0].values.at(-1)!) },
    { label: 'what that buys in today’s money', value: money(end), tone: end < m.amount ? ('bad' as const) : ('good' as const) },
    { label: 'real return per year', value: pct(real.value, 2) },
    { label: 'years until buying power halves', value: real.value < 0 ? (Math.log(0.5) / Math.log(1 + real.value)).toFixed(0) : 'never' },
  ]
})
</script>

<template>
  <LabFrame title="The melting pile of cash" :fields="fields" :model="m" :stats="stats">
    <LineChart title="Same money, two ways to count it" :series="series" x-label="Years" :format="short" />
  </LabFrame>
</template>
