import type { Pack } from '../../src/model'
import { books } from './books.ts'
import { household } from './household.ts'
import { business } from './business.ts'
import { markets } from './markets.ts'
import { finance } from './finance.ts'
import { cash } from './cash.ts'
import { cashGoals } from './cashGoals.ts'
import { macro } from './macro.ts'
import { trade } from './trade.ts'
import { evidence } from './evidence.ts'
import { goals } from './goals.ts'
import { timeline } from './timeline.ts'

export default {
  books,
  lessons: [
    ...household,
    ...business,
    ...markets,
    ...finance,
    ...cash,
    ...macro,
    ...trade,
    ...evidence,
  ],
  goals: [...goals, ...cashGoals],
  timeline,
} satisfies Pack
