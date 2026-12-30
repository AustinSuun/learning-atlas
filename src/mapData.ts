import type { Point as Lesson,Subject,Stage } from './model'
import {stages} from './model'
import {forSubject} from './core'
import {grades} from './ages'

export type Lane = {stage:Stage,all:Lesson[]}
export function makeLanes(subject:Subject):Lane[] {
  const {lessons}=forSubject(subject)
  return stages.map(stage=>({
    stage,
    all:lessons.filter(l=>l.stage===stage).sort((a,b)=>(grades(a)?.[0]??0)-(grades(b)?.[0]??0))
  })).filter(l=>l.all.length)
}
