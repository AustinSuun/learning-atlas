import type { Pack } from '../../src/model'
import { books } from './books.ts'
import { records } from './records.ts'
import { summaries } from './summaries.ts'
import { visual } from './visual.ts'
import { sampling } from './sampling.ts'
import { inference } from './inference.ts'
import { experiments } from './experiments.ts'
import { causal } from './causal.ts'
import { modeling } from './modeling.ts'
import { projects } from './projects.ts'
import { goals } from './goals.ts'
import { timeline } from './timeline.ts'

export default {
  books,
  lessons: [
    ...records,
    ...summaries,
    ...visual,
    ...sampling,
    ...inference,
    ...experiments,
    ...causal,
    ...modeling,
    ...projects,
  ],
  goals,
  timeline,
} satisfies Pack
