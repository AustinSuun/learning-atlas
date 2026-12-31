import type {Point,Reading,GoalInfo,Challenge} from './model'
import {content} from '../content/school'

// 本地开发与测试直接使用课程源文件。发布时 Vite 将此入口换成 release.ts。
export {content}
const topics=new Map(content.lessons.map(l=>[l.id,l]))
const sources=Object.fromEntries(content.books.map(b=>[b.id,b]))
export async function readLesson(point:Point):Promise<Reading>{
  const {guides}=await import('../content/coaching')
  return {...topics.get(point.id)!,guide:guides[point.id],sources}
}
export async function readText():Promise<Record<string,string>>{
  return Object.fromEntries([...content.lessons.map(l=>[l.id,l.body+l.example]),...content.goals.map(g=>[g.id,g.task])])
}
export async function readChallenge(item:GoalInfo):Promise<Challenge>{
  const {solutions}=await import('../content/solutions')
  const goal=content.goals.find(g=>g.id===item.id)
  if(!goal)throw Error('未知的目标 '+item.id)
  return {task:goal.task,solution:solutions[item.id]}
}
