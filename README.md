# Economics for the Rest of Us

A free, honest course on how money works, why the game is tilted, and how to play it anyway.

**13 modules · 42 lessons · 12 interactive calculators · a downloadable one-page money plan.**
Same format as the *Backend Patterns* course: text, an animated narrated walkthrough, optional checked
videos, a quiz and progress tracking in every lesson. Added here: an "honest bit" that argues against
the lesson, and one small action.

| # | Module | Lab |
| --- | --- | --- |
| 00 | Start Here: the honesty contract, the mental model | |
| 01 | How Money Works: money, banks, inflation, interest rates | Inflation |
| 02 | The Tilted Game: wages, compounding, taxes, and the case against fatalism | Yard-sale economy |
| 03 | Your Real Numbers: balance sheet, spending system, first buffer | Personal balance sheet |
| 04 | Debt & Housing: interest, getting out, mortgages, rent vs buy | Card payoff, rent vs buy |
| 05 | Earning More: what sets pay, negotiation, skills | Career pay |
| 06 | Investing Without Illusions: assets, fees, behaviour, the boring plan | Monte Carlo |
| 07 | Predators & Traps: gambling, gurus, scams, insurance | Bet sizing and ruin |
| 08 | Think Like a Millionaire: who they are, ownership, asymmetric bets, luck | Skill vs luck |
| 09 | Building Something You Own: unit economics, starting small, equity | Break-even |
| 10 | When Things Break: layoffs, bubbles, changing the rules | Household stress test |
| 11 | A Life, Not a Spreadsheet: retirement, family, enough | Freedom number |
| 12 | Capstone: your one-page money plan | Plan builder with export |

Education, not personal financial advice.

## Run it

```bash
npm install
npm run docs:dev        # http://localhost:5173
```

| Script | What it checks |
| --- | --- |
| `npm test` | The arithmetic behind the labs (`labs/finance.ts`) |
| `npm run verify:lessons` | Every lesson exists, has its building blocks, and its quiz and walkthrough data are valid |
| `npm run verify:videos` | Every embedded YouTube ID still exists |
| `npm run docs:build` | The site builds, with no dead internal links |

## Deploy

Push to a GitHub repository, set **Settings → Pages → Source: GitHub Actions**, and
[`.github/workflows/deploy-docs.yml`](.github/workflows/deploy-docs.yml) publishes it. For Netlify, `netlify.toml` is included.

## Change it

[SPEC.md](SPEC.md) holds the goals, tone and authoring rules. The curriculum’s single source of truth is
[`docs/.vitepress/course.ts`](docs/.vitepress/course.ts).
