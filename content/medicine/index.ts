import type { Pack } from '../../src/model'
import { everyday } from './everyday.ts'
import { structure } from './structure.ts'
import { physiology } from './physiology.ts'
import { evidence } from './evidence.ts'
import { professions } from './professions.ts'
import { books } from './books.ts'
import { goals, timeline } from './paths.ts'

export default {
  books,
  lessons: [...everyday, ...structure, ...physiology, ...evidence, ...professions],
  goals,
  timeline,
} satisfies Pack
