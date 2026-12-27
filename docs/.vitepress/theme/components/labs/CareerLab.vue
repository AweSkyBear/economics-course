<script setup lang="ts">
import { computed, reactive } from 'vue'
import LabFrame from '../LabFrame.vue'
import LineChart from '../LineChart.vue'
import { career } from '../../../../../labs/finance'
import { money, short } from '../../money'
const m = reactive({ pay: 35000, ask: 10, raise: 2.5, jump: 12, every: 4, inflation: 2.5, years: 30 })
const fields = [
  { key: 'pay', label: 'Yearly pay offered', min: 1000, max: 2000000, step: 1000, unit: 'money' },
  { key: 'ask', label: 'Negotiated on top, once', min: 0, max: 50, step: 1, unit: '%' },
  { key: 'raise', label: 'Normal yearly raise', min: 0, max: 15, step: 0.5, unit: '%' },
  { key: 'jump', label: 'Raise in a year you move', min: 0, max: 50, step: 1, unit: '%' },
  { key: 'every', label: 'Move every … years', min: 2, max: 15, step: 1 },
  { key: 'inflation', label: 'Inflation', min: 0, max: 15, step: 0.5, unit: '%' },
  { key: 'years', label: 'Years', min: 5, max: 45, step: 1 },
]
const real = (a: number[]) => a.map((v, i) => v / (1 + m.inflation / 100) ** i)
const sum = (a: number[]) => a.reduce((x, y) => x + y, 0)
const series = computed(() => [
  { name: 'Accept and stay', color: 2 as const, values: real(career(m.pay, m.raise / 100, 0, 0, m.years)) },
  { name: 'Negotiate once', color: 3 as const, values: real(career(m.pay * (1 + m.ask / 100), m.raise / 100, 0, 0, m.years)) },
  { name: 'Negotiate and move', color: 1 as const, values: real(career(m.pay * (1 + m.ask / 100), m.raise / 100, m.jump / 100, m.every, m.years)) },
])
const stats = computed(() => {
  const [a, b, c] = series.value.map((s) => sum(s.values))
  return [
    { label: 'lifetime pay, accept and stay', value: money(a) },
    { label: 'gained from one negotiation', value: money(b - a), tone: 'good' as const },
    { label: 'gained from negotiating and moving', value: money(c - a), tone: c >= a ? ('good' as const) : ('bad' as const) },
  ]
})
</script>

<template>
  <LabFrame title="What one conversation is worth" :fields="fields" :model="m" :stats="stats" note="Before tax, in today’s money. Assumes every move works out. Real careers include layoffs, gaps and moves that fail.">
    <LineChart title="Yearly pay in today’s money" :series="series" x-label="Years from now" :format="short" />
  </LabFrame>
</template>
