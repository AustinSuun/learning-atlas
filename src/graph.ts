import type { Book, GoalInfo, Point as Lesson, Catalogue, Subject } from './model'
import { stages } from './model'
import {grades} from './ages'

export type End = GoalInfo | Lesson
export type Learnt = ReadonlySet<string>
export const endpoints = (end: End): string[] => 'targets' in end ? end.targets : [end.id]
export interface RoutePlan {
  all: Lesson[]
  pending: Lesson[]
  active: Set<string>
  skipped: Lesson[]
  usage: Map<string, Lesson[]>
  minutes: number
  depth: Map<string, number>
}

function indexOf<T extends {id:string}>(items:T[]){
  const out = new Map<string,T>()
  for (const item of items) {
    if (out.has(item.id) || !/^[a-z][a-z0-9-]+$/.test(item.id)) throw new Error('ID 重复或无效 ' + item.id)
    out.set(item.id,item)
  }
  return out
}

export function createGraph(pack: Catalogue) {
  const {goals, lessons, timeline} = pack
  const books = indexOf<Book>(pack.books??[])
  const points = indexOf(lessons)
  const ends = indexOf<End>([...goals, ...lessons])
  const next = new Map<string,Lesson[]>()
  const level = new Map<string,number>()
  const stack = new Set<string>()
  function rank(id: string): number {
    if (level.has(id)) return level.get(id)!
    const node = points.get(id)
    if (!node) throw new Error('不存在的先修或终点 ' + [...stack, id].join(' → '))
    if (stack.has(id)) throw new Error('先修循环 ' + [...stack,id].join(' → '))
    stack.add(id)
    if(new Set(node.needs).size !== node.needs.length) throw new Error('重复的先修 ' + id)
    for (const before of node.needs) {
      if(!next.has(before)) next.set(before, [])
      next.get(before)!.push(node)
    }
    const n = 1 + Math.max(0,...node.needs.map(rank))
    level.set(id,n)
    stack.delete(id)
    return n
  }
  for (const {id} of lessons) rank(id)
  for(const goal of goals) {
    if(!goal.targets.length || new Set(goal.targets).size !== goal.targets.length) throw new Error('请核对目标终点 ' + goal.id)
    goal.targets.forEach(rank)
  }
  for (const event of timeline) rank(event.lesson)

  // 同一个节点可被几条支路依赖。每条支路遇到已会节点就停止，
  // 仅从当前剩余的终点反向可达的节点进入待学列表。
  function collect(targets: string[], known?: Learnt) {
    const seen = new Set<string>()
    const order: Lesson[] = []
    function visit(id:string) {
      if (seen.has(id) || known?.has(id)) return
      const node = points.get(id)
      if (!node) throw new Error('未知的知识点 ' + id)
      seen.add(id)
      node.needs.forEach(visit)
      order.push(node)
    }
    targets.forEach(visit)
    return {seen, order}
  }
  // 优先修完较早学段的分支。用从所有祖先继承的最高学段做稳定分组，
  // 这样即使某个知识点借用后一学段的内容，也不会被移到先修之前。
  const priority = new Map<string,number>()
  for (const [id] of level) {
    const l=points.get(id)!
    priority.set(id,Math.max(stages.indexOf(l.stage)*10+(grades(l)?.[0]??0),...l.needs.map(k=>priority.get(k)!)))
  }
  function plan(end: End, known: Learnt = new Set(), exempt: readonly string[] = []): RoutePlan {
    const targets = endpoints(end)
    const {order:all, seen} = collect(targets)
    all.sort((a,b)=>priority.get(a.id)!-priority.get(b.id)!)
    const stop=exempt.length?new Set([...known,...exempt.filter(id=>!targets.includes(id))]):known
    const {seen:active} = collect(targets,stop)
    const pending = all.filter(item=>active.has(item.id))
    const skipped = all.filter(item=>!active.has(item.id) && !known.has(item.id))
    const minutes = pending.reduce((s,n)=>s+n.minutes,0)
    const usage = new Map(all.map(n=>[n.id,(next.get(n.id) ?? []).filter(t=>seen.has(t.id))]))
    return { all, pending, active, skipped, minutes, usage, depth:level }
  }
  function bySubject(id:Subject) {
    return {
      goals:goals.filter(v=>v.subject===id&&!v.major),
      lessons:lessons.filter(v=>v.subject===id)
        .sort((a,b)=>stages.indexOf(a.stage)-stages.indexOf(b.stage) || level.get(a.id)!-level.get(b.id)!),
      timeline: timeline.filter(v=>v.subject===id)
    }
  }
  return { pack, lessons, goals, books, points, ends, next, plan, bySubject, level }
}
export type Graph = ReturnType<typeof createGraph>

export function studyTime(minutes:number) {
  if(minutes<60) return minutes+' 分钟'
  return Math.floor(minutes/60)+' 小时'+(minutes%60 ? ' '+minutes%60+' 分钟':'')
}
