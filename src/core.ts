import { content } from './reader'
import { createGraph } from './graph'
import type { Subject } from './model'
import { subjects } from './subjects'

export const school = createGraph(content)
export const subjectGoals=school.goals.filter(g=>!g.major)
export const degreeGoals=new Map(school.goals.filter(g=>g.major).map(g=>[g.major!.code,g]))
export const departments = new Map(subjects.map(subject => [subject,school.bySubject(subject)]))
export const forSubject = (id:Subject) => departments.get(id)!
export const activeSubjects = subjects.filter(s=>forSubject(s).lessons.length>0)
export const starters = ['cs-generate','math-descent','economics-breakeven','physics-goal-battery','math-goal-filter','arts-palette','history-check','math-goal-recipe']
  .map(id=>school.ends.get(id)).filter(e=>!!e)
