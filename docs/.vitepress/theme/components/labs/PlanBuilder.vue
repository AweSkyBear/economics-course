<script setup lang="ts">
// Capstone: reads the saved balance sheet, picks the next step on the ladder, and exports a one-page plan as Markdown.
import { computed, onMounted, reactive, ref } from 'vue'
import { duration, money, pct, read, useCurrency, useSaved } from '../../money'
import { runway } from '../../../../../labs/finance'
import { STATEMENT, statementDefaults } from './statement'
useCurrency()
const s = reactive({ ...statementDefaults })
const real = ref(false)
onMounted(() => {
  const saved = read<typeof statementDefaults>(STATEMENT)
  real.value = !!saved
  Object.assign(s, saved ?? {})
})
const a = useSaved('econ-plan', {
  why: '', earn: '', negotiate: '', automate: '', cancel: '', never: '', crash: '', person: '', review: '',
})
const qs: [keyof typeof a, string, string][] = [
  ['why', 'What is the money for? One sentence, no numbers.', 'Enough runway to leave a job that is making me ill'],
  ['earn', 'The one thing I will do this quarter to earn more', 'Apply for three roles; ask two peers what they are paid'],
  ['negotiate', 'The number I will ask for, and my reason', '…'],
  ['automate', 'What moves automatically, how much, and on which date', 'The day after payday: 150 to the buffer account'],
  ['cancel', 'What I am cancelling or renegotiating this week', '…'],
  ['never', 'Things I have decided never to do', 'No borrowing to invest. No signing on the day.'],
  ['crash', 'What I will do when my investments fall 40%', 'Nothing. Keep the monthly transfer. Re-read this line.'],
  ['person', 'Who checks this with me', '…'],
  ['review', 'Dates of the next four reviews', '…'],
]
const left = computed(() => s.income - s.essentials - s.debtPay - s.fun)
const base = computed(() => s.essentials + s.debtPay)
const run = computed(() => runway(s.cash, base.value, 0))
const step = computed(() => {
  if (left.value < 0) return ['Stop the leak', `Spending beats income by ${money(-left.value)} a month. Nothing else works until this is zero or better.`]
  if (run.value < 1) return ['Build a one-month buffer', `You need ${money(base.value - s.cash)} more in cash to cover one month of essentials.`]
  if (s.badDebt > 0) return ['Kill the expensive debt', `Throw everything above the minimums at the ${money(s.badDebt)}, highest rate first.`]
  if (run.value < 3) return ['Grow the buffer to three months', `You need ${money(3 * base.value - s.cash)} more. Aim for six if your income is unstable.`]
  return ['Invest the surplus on autopilot', `${money(left.value)} a month is free to work. Take any employer pension match first.`]
})
const markdown = computed(() => [
  '# My money plan', '', `Date: ${new Date().toISOString().slice(0, 10)}`, '', '## Where I stand', '',
  `- Net worth: ${money(s.cash + s.invested + s.property - s.badDebt - s.otherDebt)}`, `- Left over each month: ${money(left.value)} (${pct(s.income ? left.value / s.income : 0)} of take-home pay)`,
  `- Runway on essentials: ${duration(run.value)}`, `- Expensive debt: ${money(s.badDebt)}`, '', '## My next step', '', `**${step.value[0]}.** ${step.value[1]}`, '', '## My decisions', '',
  ...qs.flatMap(([k, q]) => [`### ${q}`, '', String(a[k]).trim() || '_not decided yet_', '']),
].join('\n'))
const done = computed(() => qs.filter(([k]) => String(a[k]).trim()).length)
function download() {
  const url = URL.createObjectURL(new Blob([markdown.value], { type: 'text/markdown' }))
  Object.assign(document.createElement('a'), { href: url, download: 'my-money-plan.md' }).click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
</script>

<template>
  <section class="plan">
    <header><span class="badge">🏁 PLAN</span><strong>One page, your numbers, your decisions</strong><span class="n">{{ done }} / {{ qs.length }} answered</span></header>
    <p v-if="!real" class="warn">These are example numbers. <a href="../03-your-numbers/lab">Fill in your balance sheet</a> first, then come back.</p>
    <div class="step"><span>Your next step</span><b>{{ step[0] }}</b><p>{{ step[1] }}</p></div>
    <label v-for="[k, q, ex] in qs" :key="k">{{ q }}<textarea v-model="a[k]" rows="2" :placeholder="ex" /></label>
    <button type="button" @click="download">Download my plan (.md)</button>
    <p class="fine">Saved only in this browser. Nothing is sent anywhere.</p>
  </section>
</template>

<style scoped>
.plan { margin: 24px 0; padding: 14px 18px 18px; border: 1px solid var(--vp-c-brand-1); border-radius: 14px; }
header { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.badge { font-size: 11px; font-weight: 700; letter-spacing: 0.06em; background: var(--vp-c-brand-1); color: var(--on-brand); padding: 2px 8px; border-radius: 999px; }
.n { margin-left: auto; font-size: 13px; color: var(--vp-c-text-2); }
.warn { padding: 8px 12px; border-radius: 8px; background: var(--vp-c-warning-soft); font-size: 14px; }
.step { margin: 14px 0; padding: 12px 16px; border-radius: 10px; background: var(--vp-c-brand-soft); }
.step span { font-size: 13px; color: var(--vp-c-text-2); display: block; }
.step b { font-size: 20px; } .step p { margin: 4px 0 0; }
label { display: block; font-size: 14px; font-weight: 600; margin: 12px 0; }
textarea { display: block; width: 100%; margin-top: 4px; padding: 8px 10px; font-weight: 400; border: 1px solid var(--vp-c-divider); border-radius: 8px; background: var(--vp-c-bg-soft); color: var(--vp-c-text-1); }
textarea::placeholder { color: var(--vp-c-text-3); }
button { background: var(--vp-c-brand-1); color: var(--on-brand); font-weight: 600; border-radius: 10px; padding: 8px 16px; }
.fine { font-size: 13px; color: var(--vp-c-text-2); }
</style>
