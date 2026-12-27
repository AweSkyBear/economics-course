<script setup lang="ts">
import { computed } from 'vue'
import LabFrame from '../LabFrame.vue'
import { runway } from '../../../../../labs/finance'
import { duration, money, pct, useSaved } from '../../money'
import { statementDefaults, STATEMENT } from './statement'
const m = useSaved(STATEMENT, statementDefaults)
const f = (key: string, label: string) => ({ key, label, min: 0, max: 100000000, step: 50, unit: 'money' })
const fields = [
  f('income', 'Take-home income per month'), f('essentials', 'Essentials per month (housing, food, transport, utilities, insurance)'),
  f('debtPay', 'Minimum debt payments per month'), f('fun', 'Everything else per month'),
  f('cash', 'Cash you can reach this week'), f('invested', 'Investments and pensions'),
  f('property', 'Property and car, at a quick-sale price'), f('badDebt', 'Expensive debt (cards, overdraft, payday, store credit)'),
  f('otherDebt', 'Other debt (mortgage, student, car)'),
]
const out = computed(() => m.essentials + m.debtPay + m.fun)
const stats = computed(() => {
  const left = m.income - out.value
  const net = m.cash + m.invested + m.property - m.badDebt - m.otherDebt
  const run = runway(m.cash, m.essentials + m.debtPay, 0)
  const rate = m.income ? left / m.income : 0
  return [
    { label: 'net worth', value: money(net), tone: net < 0 ? ('bad' as const) : undefined },
    { label: 'left over each month', value: money(left), tone: left < 0 ? ('bad' as const) : ('good' as const) },
    { label: 'of take-home pay kept', value: pct(rate), tone: rate <= 0 ? ('bad' as const) : rate >= 0.15 ? ('good' as const) : undefined },
    { label: 'runway on bare essentials if income stopped', value: duration(run), tone: run < 1 ? ('bad' as const) : run >= 3 ? ('good' as const) : undefined },
  ]
})
</script>

<template>
  <LabFrame title="Your personal balance sheet" :fields="fields" :model="m" :stats="stats" note="Everything you type stays in this browser. The stress-test, freedom and plan labs read the same numbers. The starting figures are an invented example: replace them all." />
</template>
