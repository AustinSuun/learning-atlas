import type { Pack } from '../../src/model'
import { books } from './books.ts'
import { middle } from './middle.ts'
import { senior } from './senior.ts'
import { goals } from './goals.ts'
import { timeline } from './timeline.ts'

export default {
  books,
  lessons: [...middle, ...senior],
  goals,
  timeline,
} satisfies Pack
