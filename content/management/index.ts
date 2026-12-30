import type { Pack } from '../../src/model'
import { books } from './books.ts'
import { daily } from './daily.ts'
import { projects } from './projects.ts'
import { planning } from './planning.ts'
import { planningGoals } from './planningGoals.ts'
import { teams } from './teams.ts'
import { marketing } from './marketing.ts'
import { operations } from './operations.ts'
import { logistics } from './logistics.ts'
import { optimization } from './optimization.ts'
import { accounting } from './accounting.ts'
import { publicServices } from './public.ts'
import { goals } from './goals.ts'
import { timeline } from './timeline.ts'

export default {
  books,
  lessons: [
    ...daily,
    ...projects,
    ...planning,
    ...teams,
    ...marketing,
    ...operations,
    ...logistics,
    ...optimization,
    ...accounting,
    ...publicServices,
  ],
  goals: [...goals, ...planningGoals],
  timeline,
} satisfies Pack
