import {content as subjects} from './index'
import {majorGoals} from './majors/tracks'
import type {Pack} from '../src/model'

export const content:Pack={
  ...subjects,
  goals:[...subjects.goals,...majorGoals(subjects.lessons)]
}
