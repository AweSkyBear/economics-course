<script setup lang="ts">
import { computed, onMounted, reactive } from 'vue'
import LabFrame from '../LabFrame.vue'
import LineChart from '../LineChart.vue'
import { runway } from '../../../../../labs/finance'
import { duration, money, read, short } from '../../money'
import { STATEMENT, statementDefaults } from './statement'
const s = reactive({ ...statementDefaults })
onMounted(() => Object.assign(s, read<typeof statementDefaults>(STATEMENT) ?? {}))
const m = reactive({ drop: 100, benefits: 800, up: 10, bill: 500, cut: 70 })
const fields = [
  { key: 'drop', label: 'Income lost', min: 0, max: 100, step: 5, unit: '%' },
  { key: 'benefits', label: 'Benefits or side income per month', min: 0, max: 20000, step: 50, unit: 'money' },
  { key: 'up', label: 'Essentials get more expensive by', min: 0, max: 50, step: 1, unit: '%' },
  { key: 'bill', label: 'Surprise bill in month one', min: 0, max: 50000, step: 100, unit: 'money' },
  { key: 'cut', label: 'Share of non-essentials you cut', min: 0, max: 100, step: 5, unit: '%' },
]
const income = computed(() => s.income * (1 - m.drop / 100) + m.benefits)
const base = computed(() => s.essentials * (1 + m.up / 100) + s.debtPay)
const spend = computed(() => base.value + s.fun * (1 - m.cut / 100))
const run = (sp: number) => runway(s.cash - m.bill, sp, income.value)
const line = (sp: number) => Array.from({ length: 13 }, (_, i) => s.cash - (i ? m.bill : 0) + i * (income.value - sp))
const series = computed(() => [
  { name: 'With your cuts', color: 1 as const, values: line(spend.value) },
  { name: 'Changing nothing', color: 2 as const, values: line(base.value + s.fun) },
])
const stats = computed(() => {
  const r = run(spend.value)
  return [
    { label: 'monthly gap', value: money(income.value - spend.value), tone: income.value < spend.value ? ('bad' as const) : ('good' as const) },
    { label: 'until the cash is gone, with cuts', value: Number.isFinite(r) ? duration(r) : 'it holds', tone: r < 3 ? ('bad' as const) : ('good' as const) },
    { label: 'cash needed to survive six months', value: money(m.bill + 6 * Math.max(0, spend.value - income.value)) },
  ]
})
</script>

<template>
  <LabFrame title="Stress-test your household" :fields="fields" :model="m" :stats="stats" :note="`Uses your balance sheet from Module 03: income ${money(s.income)}, essentials ${money(s.essentials)}, debt payments ${money(s.debtPay)}, other ${money(s.fun)}, cash ${money(s.cash)}.`">
    <LineChart title="Cash left (below zero means borrowing)" :series="series" x-label="Months" :format="short" />
  </LabFrame>
</template>
