<script setup lang="ts">
import { computed, reactive } from 'vue'
import LabFrame from '../LabFrame.vue'
import LineChart from '../LineChart.vue'
import { cardMinimum, payoff } from '../../../../../labs/finance'
import { duration, money, short } from '../../money'
const m = reactive({ balance: 5000, apr: 21, pay: 200 })
const fields = [
  { key: 'balance', label: 'Card balance', min: 100, max: 200000, step: 100, unit: 'money' },
  { key: 'apr', label: 'Interest rate (APR)', min: 0, max: 100, step: 0.5, unit: '%' },
  { key: 'pay', label: 'Fixed payment you choose, per month', min: 10, max: 5000, step: 10, unit: 'money' },
]
const min = computed(() => payoff(m.balance, m.apr / 100, cardMinimum(m.apr / 100)))
const fix = computed(() => payoff(m.balance, m.apr / 100, () => m.pay))
const series = computed(() => {
  const len = Math.min(361, Math.max(min.value.balances.length, 2))
  return [
    { name: 'Paying the minimum', color: 2 as const, values: min.value.balances.slice(0, len) },
    { name: 'Fixed payment', color: 1 as const, values: fix.value.balances.slice(0, len) },
  ]
})
const stats = computed(() => {
  const trap = !Number.isFinite(fix.value.months)
  return [
    { label: 'to clear it on minimum payments', value: duration(min.value.months), tone: 'bad' as const },
    { label: 'interest paid on minimums', value: money(min.value.interest), tone: 'bad' as const },
    { label: 'to clear it on your payment', value: duration(fix.value.months), tone: trap ? ('bad' as const) : ('good' as const) },
    { label: trap ? 'interest: the payment never covers it' : 'interest on your payment', value: money(fix.value.interest), tone: trap ? ('bad' as const) : ('good' as const) },
  ]
})
</script>

<template>
  <LabFrame title="Minimum payment vs a fixed payment" :fields="fields" :model="m" :stats="stats" note="Minimum modelled as interest plus 1% of the balance, at least 25. Issuers differ: check your statement.">
    <LineChart title="Balance still owed" :series="series" x-label="Months" :format="short" />
  </LabFrame>
</template>
