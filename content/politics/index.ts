import type { Pack } from '../../src/model'
import { books } from './books.ts'
import { early } from './early.ts'
import { middle } from './middle.ts'
import { senior } from './senior.ts'
import { reasoning } from './reasoning.ts'
import { policy } from './policy.ts'
import { theory } from './theory.ts'
import { goals } from './goals.ts'
import { timeline } from './timeline.ts'

export default {
  books,
  lessons: [
    ...early,
    ...middle,
    ...senior,
    ...reasoning,
    ...policy,
    ...theory,
  ],
  goals,
  timeline,
} satisfies Pack
