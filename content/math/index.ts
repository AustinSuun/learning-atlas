import type { Pack } from '../../src/model'
import { books } from './books.ts'
import { early } from './early.ts'
import { lower } from './lower.ts'
import { primary } from './primary.ts'
import { bridge } from './bridge.ts'
import { upper } from './upper.ts'
import { middle } from './middle.ts'
import { senior } from './senior.ts'
import { chance } from './chance.ts'
import { algebra } from './algebra.ts'
import { calculus } from './calculus.ts'
import { analysis } from './analysis.ts'
import { inference } from './inference.ts'
import { applied } from './applied.ts'
import { geometry } from './geometry.ts'
import { goals } from './goals.ts'
import { timeline } from './timeline.ts'

export default {
  books,
  lessons: [
    ...early,
    ...lower,
    ...primary,
    ...bridge,
    ...upper,
    ...middle,
    ...senior,
    ...chance,
    ...algebra,
    ...calculus,
    ...analysis,
    ...inference,
    ...applied,
    ...geometry,
  ],
  goals,
  timeline,
} satisfies Pack
