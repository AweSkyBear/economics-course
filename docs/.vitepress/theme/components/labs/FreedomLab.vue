<script setup lang="ts">
import { computed, reactive } from 'vue'
import LabFrame from '../LabFrame.vue'
import LineChart from '../LineChart.vue'
import { growth, yearsToFreedom } from '../../../../../labs/finance'
import { money, short } from '../../money'
const m = reactive({ income: 2200, spend: 1900, have: 4000, ret: 4, wr: 3.5 })
const fields = [
  { key: 'income', label: 'Take-home income per month', min: 0, max: 1000000, step: 50, unit: 'money' },
  { key: 'spend', label: 'Spending per month', min: 1, max: 1000000, step: 50, unit: 'money' },
  { key: 'have', label: 'Already invested', min: 0, max: 100000000, step: 500, unit: 'money' },
  { key: 'ret', label: 'Real return after fees and tax', min: 0, max: 8, step: 0.5, unit: '%' },
  { key: 'wr', label: 'Share you withdraw per year', min: 2, max: 6, step: 0.1, unit: '%' },
]
const target = computed(() => (m.spend * 12) / (m.wr / 100))
const rate = computed(() => (m.income > 0 ? Math.max(0, (m.income - m.spend) / m.income) : 0))
const years = (r: number) => yearsToFreedom(r, m.ret / 100, m.wr / 100, m.have / (m.spend * 12))
const fmt = (y: number) => (Number.isFinite(y) ? y.toFixed(0) + ' years' : 'never')
const horizon = computed(() => Math.max(5, Math.min(60, Math.ceil(years(rate.value)) || 5)))
const series = computed(() => [
  { name: 'Your investments', color: 1 as const, values: growth(m.have, Math.max(0, m.income - m.spend), m.ret / 100, horizon.value) },
  { name: 'Freedom number', color: 2 as const, dashed: true, values: Array(horizon.value + 1).fill(target.value) },
])
const stats = computed(() => {
  const less = m.spend * 0.9
  const y2 = yearsToFreedom(m.income > 0 ? Math.max(0, (m.income - less) / m.income) : 0, m.ret / 100, m.wr / 100, m.have / (less * 12))
  return [
    { label: 'freedom number', value: money(target.value) },
    { label: 'of income saved', value: (rate.value * 100).toFixed(0) + '%' },
    { label: 'at this pace', value: fmt(years(rate.value)) },
    { label: 'if you spent 10% less', value: fmt(y2) },
    { label: 'yearly income your investments could already pay', value: money((m.have * m.wr) / 100) },
  ]
})
</script>

<template>
  <LabFrame title="Your freedom number" :fields="fields" :model="m" :stats="stats" note="In today’s money, with a smooth return that no real market delivers. State pensions are ignored: subtract any you trust from your spending.">
    <LineChart title="Investments vs the freedom number" :series="series" x-label="Years" :format="short" />
  </LabFrame>
</template>
