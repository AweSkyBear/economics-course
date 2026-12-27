<script setup lang="ts">
import { computed, reactive } from 'vue'
import LabFrame from '../LabFrame.vue'
import LineChart from '../LineChart.vue'
import { yardSale } from '../../../../../labs/finance'
import { pct } from '../../money'
const m = reactive({ stake: 20, tax: 0, years: 100, seed: 1 })
const fields = [
  { key: 'stake', label: 'Stake per trade (share of the poorer side’s wealth)', min: 1, max: 50, step: 1, unit: '%' },
  { key: 'tax', label: 'Yearly wealth share pooled and split equally', min: 0, max: 10, step: 0.5, unit: '%' },
  { key: 'years', label: 'Years', min: 10, max: 200, step: 10 },
  { key: 'seed', label: 'Roll the dice again', min: 1, max: 50, step: 1 },
]
const run = computed(() => yardSale({ people: 500, years: m.years, stake: m.stake / 100, tax: m.tax / 100, seed: m.seed }))
const series = computed(() => [
  { name: 'Richest 10%', color: 1 as const, values: run.value.top },
  { name: 'Poorest 50%', color: 2 as const, values: run.value.bottom },
])
const stats = computed(() => [
  { label: 'of all wealth held by the richest 10% (started at 10%)', value: pct(run.value.top.at(-1)!) },
  { label: 'held by the poorest 50% (started at 50%)', value: pct(run.value.bottom.at(-1)!, 1) },
])
</script>

<template>
  <LabFrame title="A perfectly fair economy" :fields="fields" :model="m" :stats="stats" note="Simulated: 500 people with identical wealth, identical skill and a fair coin. Each makes about 10 trades a year.">
    <LineChart title="Share of total wealth" :series="series" x-label="Years" :format="(v) => pct(v)" :max="1" />
  </LabFrame>
</template>
