import type { Pack } from '../../src/model'
import { books } from './books.ts'
import { early } from './early.ts'
import { china } from './china.ts'
import { world } from './world.ts'
import { issues } from './issues.ts'
import { methods } from './methods.ts'
import { goals } from './goals.ts'
import { timeline } from './timeline.ts'

export default {
  lessons: [...early, ...china, ...world, ...issues, ...methods],
  goals,
  books,
  timeline,
} satisfies Pack
