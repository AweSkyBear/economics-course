<script setup lang="ts">
import { computed, reactive } from 'vue'
import LabFrame from '../LabFrame.vue'
import LineChart from '../LineChart.vue'
import { luckContest } from '../../../../../labs/finance'
import { pct } from '../../money'
const m = reactive({ people: 1000, winners: 10, luck: 10 })
const fields = [
  { key: 'people', label: 'People competing', min: 50, max: 3000, step: 50 },
  { key: 'winners', label: 'Places at the top', min: 1, max: 50, step: 1 },
  { key: 'luck', label: 'Share of the result that is luck', min: 0, max: 50, step: 1, unit: '%' },
]
const run = (luck: number) => luckContest({ people: m.people, winners: m.winners, luck, rounds: 60 })
const now = computed(() => run(m.luck / 100))
const sweep = computed(() => Array.from({ length: 11 }, (_, i) => run(i * 0.05)))
const series = computed(() => [
  { name: 'Average skill of winners', color: 1 as const, values: sweep.value.map((r) => r.winnerSkill) },
  { name: 'Average luck of winners', color: 2 as const, values: sweep.value.map((r) => r.winnerLuck) },
  { name: 'Chance the most skilled person wins a place', color: 3 as const, values: sweep.value.map((r) => r.bestWon) },
])
const stats = computed(() => [
  { label: 'average skill of the winners (percentile)', value: pct(now.value.winnerSkill) },
  { label: 'average luck of the winners (percentile)', value: pct(now.value.winnerLuck) },
  { label: 'of contests give the most skilled person a place', value: pct(now.value.bestWon) },
])
</script>

<template>
  <LabFrame title="Who gets to the top?" :fields="fields" :model="m" :stats="stats" note="Simulated: skill and luck are both random from 0 to 100%, and 60 contests are averaged. A toy model, not a measurement of any real economy.">
    <LineChart title="What winners look like as luck matters more" :series="series" x-label="Share of the result that is luck (%)" :x-step="5" :format="(v) => pct(v)" :max="1" />
  </LabFrame>
</template>
