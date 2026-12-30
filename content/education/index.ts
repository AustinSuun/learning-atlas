import type { Pack } from '../../src/model'
import { early } from './early.ts'
import { primary } from './primary.ts'
import { middle } from './middle.ts'
import { senior } from './senior.ts'
import { university } from './university.ts'
import { books } from './books.ts'
import { goals } from './goals.ts'
import { timeline } from './timeline.ts'
import { studyGoals, studySkills, studySources } from './study.ts'

export default {
  books: [...books, ...studySources],
  lessons: [...early, ...primary, ...middle, ...senior, ...university, ...studySkills],
  goals: [...goals, ...studyGoals],
  timeline,
} satisfies Pack
