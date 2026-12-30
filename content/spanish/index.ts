import type { Pack } from '../../src/model'
import { books } from './books.ts'
import { senior } from './senior.ts'
import { college } from './college.ts'
import { goals } from './goals.ts'
import { timeline } from './timeline.ts'

export default {
  books,
  lessons: [...senior, ...college],
  goals,
  timeline,
} satisfies Pack
