import type { Pack } from '../../src/model'
import { books } from './books.ts'
import { foundations } from './foundations.ts'
import { representations } from './representations.ts'
import { python } from './python.ts'
import { processing } from './processing.ts'
import { algorithms } from './algorithms.ts'
import { systems } from './systems.ts'
import { networks } from './networks.ts'
import { web } from './web.ts'
import { databases } from './databases.ts'
import { learning } from './learning.ts'
import { language } from './language.ts'
import { aiPractice } from './aiPractice.ts'
import { goals } from './goals.ts'
import { practicalGoals } from './practicalGoals.ts'
import { timeline } from './timeline.ts'

export default {
  books,
  lessons: [
    ...foundations,
    ...representations,
    ...python,
    ...processing,
    ...algorithms,
    ...systems,
    ...networks,
    ...web,
    ...databases,
    ...learning,
    ...language,
    ...aiPractice,
  ],
  goals: [...goals, ...practicalGoals],
  timeline,
} satisfies Pack
