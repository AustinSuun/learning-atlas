import type { Pack } from '../../src/model'
import { books } from './books.ts'
import { early } from './early.ts'
import { primary } from './primary.ts'
import { middle } from './middle.ts'
import { senior } from './senior.ts'
import { college } from './college.ts'
import { goals } from './goals.ts'
import { timeline } from './timeline.ts'

export default {
  books,
  lessons: [...early, ...primary, ...middle, ...senior, ...college],
  goals,
  timeline,
} satisfies Pack
