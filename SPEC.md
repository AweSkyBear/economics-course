# SPEC: Economics for the Rest of Us

## 1. Goal

A working person without financial education or family wealth can explain how money works, name the
mechanisms that favour owners, avoid the expensive mistakes, and leave with a one-page plan.

## 2. Tone

- Honest and non-flattering. Never tell readers they are special, and never blame them for structural problems.
- Three kinds of claims: **mechanism**, **evidence**, **opinion**. Say which.
- Every lesson argues against itself once: `::: info ⚖️ The honest bit`.
- No product recommendations, no price forecasts, no promised outcomes. General education, not personal advice.
- Country-neutral: round numbers, euros by default, and name what must be looked up locally.

## 3. Lesson template

`# Title` → `> promise` → `## Why it matters` → concept sections → honest bit → `## ▶ Walkthrough` →
`## 🎬 Watch` (optional) → `## Quiz` → `## Do this now` → `## Key takeaways`.

`npm run verify:lessons` enforces it. Labs are `lab.md` with one Vue component, steps and exercises with solutions.

## 4. Components

| Component | Purpose |
| --- | --- |
| `<SequencePlayer title :actors :steps />` | Narrated walkthrough. Kinds: `req` (default), `res`, `event`, `error`, `self`, `note` |
| `<Quiz :questions />` | `{ q, options, answer, explain }`, `answer` is a zero-based index |
| `<VideoEmbed id title author />` | Click-to-load YouTube. Check the ID with `npm run verify:videos` |
| `<…Lab />`, `<PlanBuilder />` | In `theme/components/labs/`, built on `LabFrame` and `LineChart` |

Inside component attributes use single-quoted strings, the typographic apostrophe `’`, never a double
quote, and no blank lines. Actor labels up to 15 characters, step labels up to 34.

## 5. Labs

- All arithmetic lives in `labs/finance.ts`: pure, seeded, tested. Components only draw.
- Simulations say "Simulated" in the lab itself.
- Balance-sheet numbers are saved in `localStorage` (`econ-statement`) and shared by the stress test and the plan. Nothing leaves the browser.

## 6. Facts

- Every statistic is listed in `docs/reference/sources.md` with its status: checked, established or calculated.
- Numbers worked out in lessons must match `labs/finance.ts`.
- Last fact check: December 2026. Recheck yearly: card rates, deposit limits, SPIVA, withdrawal rates, wage growth.
