<script setup lang="ts">
import { computed, reactive } from 'vue'
import LabFrame from '../LabFrame.vue'
import LineChart from '../LineChart.vue'
import { breakEven } from '../../../../../labs/finance'
import { money, short } from '../../money'
const m = reactive({ price: 60, variable: 22, fixed: 600, units: 45, hours: 90, savings: 5000 })
const fields = [
  { key: 'price', label: 'Price per sale', min: 1, max: 100000, step: 1, unit: 'money' },
  { key: 'variable', label: 'Cost per sale (materials, fees, delivery, refunds)', min: 0, max: 100000, step: 1, unit: 'money' },
  { key: 'fixed', label: 'Fixed costs per month', min: 0, max: 1000000, step: 50, unit: 'money' },
  { key: 'units', label: 'Honest sales per month', min: 0, max: 1000, step: 1 },
  { key: 'hours', label: 'Your hours per month, all of them', min: 1, max: 400, step: 5 },
  { key: 'savings', label: 'Money you can afford to lose', min: 0, max: 1000000, step: 500, unit: 'money' },
]
const be = computed(() => breakEven(m.price, m.variable, m.fixed))
const profit = computed(() => (m.price - m.variable) * m.units - m.fixed)
const top = computed(() => Math.max(20, m.units * 1.5, Number.isFinite(be.value) ? be.value * 1.6 : 0))
const xs = computed(() => Array.from({ length: 21 }, (_, i) => (i * top.value) / 20))
const series = computed(() => [
  { name: 'Money in', color: 1 as const, values: xs.value.map((u) => u * m.price) },
  { name: 'Money out', color: 2 as const, values: xs.value.map((u) => m.fixed + u * m.variable) },
])
const stats = computed(() => [
  { label: 'sales a month to break even', value: Number.isFinite(be.value) ? String(be.value) : 'impossible at this price', tone: be.value <= m.units ? ('good' as const) : ('bad' as const) },
  { label: 'profit per month before tax', value: money(profit.value), tone: profit.value > 0 ? ('good' as const) : ('bad' as const) },
  { label: 'what you really earn per hour', value: money(profit.value / m.hours) },
  { label: 'months until your safe money is gone', value: profit.value < 0 ? (m.savings / -profit.value).toFixed(1) : 'not burning' },
])
</script>

<template>
  <LabFrame title="Does this business work on paper?" :fields="fields" :model="m" :stats="stats">
    <LineChart title="Money in and out per month, by number of sales" :series="series" x-label="Sales per month" :x-step="top / 20" :format="short" />
  </LabFrame>
</template>
