import type { Pack } from '../../src/model'
import { books } from './books'
import { observations } from './observations'
import { fields } from './fields'
import { systems } from './systems'
import { production } from './production'
import { resources } from './resources'
import { woodland } from './woodland'
import { animals } from './animals'
import { applications } from './applications'
import { goals } from './goals'
import { timeline } from './timeline'

export default {
  books,
  lessons: [
    ...observations, ...fields, ...systems,
    ...production, ...resources, ...woodland, ...animals,
    ...applications,
  ],
  goals,
  timeline,
} satisfies Pack
