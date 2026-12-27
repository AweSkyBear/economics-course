<script setup lang="ts">
import { computed, reactive } from 'vue'
import LabFrame from '../LabFrame.vue'
import LineChart from '../LineChart.vue'
import { betting } from '../../../../../labs/finance'
import { pct } from '../../money'
const m = reactive({ p: 50, win: 50, lose: 40, fraction: 100, rounds: 50 })
const fields = [
  { key: 'p', label: 'Chance of winning', min: 1, max: 99, step: 1, unit: '%' },
  { key: 'win', label: 'Gain when you win', min: 1, max: 300, step: 1, unit: '%' },
  { key: 'lose', label: 'Loss when you lose', min: 1, max: 100, step: 1, unit: '%' },
  { key: 'fraction', label: 'Share of your money on each bet', min: 1, max: 100, step: 1, unit: '%' },
  { key: 'rounds', label: 'Rounds', min: 5, max: 100, step: 5 },
]
const r = computed(() => betting({ pWin: m.p / 100, win: m.win / 100, lose: m.lose / 100, fraction: m.fraction / 100, rounds: m.rounds }))
const fmt = (v: number) => (v !== 0 && v < 0.1 ? v.toFixed(3) : v < 10 ? v.toFixed(Number.isInteger(v) ? 0 : 2) : v.toFixed(0)) + '×'
const series = computed(() => [
  { name: 'Average of everybody (the brochure)', color: 1 as const, dashed: true, values: r.value.expected },
  { name: 'Typical player (the median)', color: 2 as const, values: r.value.median },
])
const stats = computed(() => {
  const med = r.value.median.at(-1)!
  return [
    { label: 'average final wealth', value: fmt(r.value.expected.at(-1)!) },
    { label: 'typical final wealth', value: fmt(med), tone: med < 1 ? ('bad' as const) : ('good' as const) },
    { label: 'of players end with less than they started', value: pct(r.value.losers), tone: r.value.losers > 0.5 ? ('bad' as const) : undefined },
    { label: 'largest growth-maximising bet (Kelly)', value: r.value.kelly > 0 ? pct(r.value.kelly) : 'do not play' },
  ]
})
</script>

<template>
  <LabFrame title="The good bet that ruins you" :fields="fields" :model="m" :stats="stats" note="Simulated: 2,000 players starting with 1× and re-betting the same share of what they have left.">
    <LineChart title="Wealth, as a multiple of the start" :series="series" x-label="Round" :format="fmt" />
  </LabFrame>
</template>
