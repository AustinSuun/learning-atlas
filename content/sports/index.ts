import type { Pack } from '../../src/model'
import { movement } from './movement.ts'
import { games } from './games.ts'
import { fitness } from './fitness.ts'
import { culture } from './culture.ts'
import { analysis } from './analysis.ts'
import { physiology } from './physiology.ts'
import { books } from './books.ts'
import { goals, timeline } from './paths.ts'

export default {
  books,
  lessons: [...movement, ...games, ...fitness, ...culture, ...analysis, ...physiology],
  goals,
  timeline,
} satisfies Pack
