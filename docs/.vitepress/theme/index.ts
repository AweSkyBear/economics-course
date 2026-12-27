import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import SequencePlayer from './components/SequencePlayer.vue'
import Quiz from './components/Quiz.vue'
import VideoEmbed from './components/VideoEmbed.vue'
import LessonMeta from './components/LessonMeta.vue'
import LessonFooter from './components/LessonFooter.vue'
import CourseProgress from './components/CourseProgress.vue'
import InflationLab from './components/labs/InflationLab.vue'
import YardSaleLab from './components/labs/YardSaleLab.vue'
import StatementLab from './components/labs/StatementLab.vue'
import DebtLab from './components/labs/DebtLab.vue'
import RentBuyLab from './components/labs/RentBuyLab.vue'
import CareerLab from './components/labs/CareerLab.vue'
import InvestLab from './components/labs/InvestLab.vue'
import BetLab from './components/labs/BetLab.vue'
import LuckLab from './components/labs/LuckLab.vue'
import BusinessLab from './components/labs/BusinessLab.vue'
import ShockLab from './components/labs/ShockLab.vue'
import FreedomLab from './components/labs/FreedomLab.vue'
import PlanBuilder from './components/labs/PlanBuilder.vue'
import './custom.css'

const components = {
  SequencePlayer, Quiz, VideoEmbed, CourseProgress,
  InflationLab, YardSaleLab, StatementLab, DebtLab, RentBuyLab, CareerLab,
  InvestLab, BetLab, LuckLab, BusinessLab, ShockLab, FreedomLab, PlanBuilder,
}

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'doc-before': () => h(LessonMeta),
      'doc-after': () => h(LessonFooter),
    })
  },
  enhanceApp({ app }) {
    for (const [name, c] of Object.entries(components)) app.component(name, c)
  },
} satisfies Theme
