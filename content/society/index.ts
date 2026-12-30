import type { Pack } from '../../src/model'
import { books } from './books.ts'
import { community } from './community.ts'
import { interaction } from './interaction.ts'
import { structure } from './structure.ts'
import { institutions } from './institutions.ts'
import { survey } from './survey.ts'
import { fieldwork } from './fieldwork.ts'
import { evaluation } from './evaluation.ts'
import { goals } from './goals.ts'
import { timeline } from './timeline.ts'

export default {
  books,
  lessons: [...community, ...interaction, ...structure, ...institutions, ...survey, ...fieldwork, ...evaluation],
  goals,
  timeline,
} satisfies Pack
