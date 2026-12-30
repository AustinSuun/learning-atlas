import type { Pack } from '../../src/model'
import { books } from './books.ts'
import { early } from './early.ts'
import { middle } from './middle.ts'
import { senior } from './senior.ts'
import { doctrine } from './doctrine.ts'
import { procedure } from './procedure.ts'
import { goals } from './goals.ts'
import { timeline } from './timeline.ts'

export default {
  books,
  lessons: [
    ...early,
    ...middle,
    ...senior,
    ...doctrine,
    ...procedure,
  ],
  goals,
  timeline,
} satisfies Pack
