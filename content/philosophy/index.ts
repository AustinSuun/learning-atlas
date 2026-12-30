import type { Pack } from '../../src/model'
import { books } from './books.ts'
import { beginnings } from './beginnings.ts'
import { reasoning } from './reasoning.ts'
import { formal } from './formal.ts'
import { knowledge } from './knowledge.ts'
import { traditions } from './traditions.ts'
import { ethics } from './ethics.ts'
import { goals } from './goals.ts'
import { timeline } from './timeline.ts'

export default {
  books,
  lessons: [...beginnings, ...reasoning, ...formal, ...knowledge, ...traditions, ...ethics],
  goals,
  timeline,
} satisfies Pack
