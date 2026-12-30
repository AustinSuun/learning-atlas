import type {Catalogue,Point,ReaderData,Reading,Subject,GoalInfo,Challenge} from './model'

declare const __SCHOOL_ASSETS__:Record<string,string>
const files=__SCHOOL_ASSETS__
async function get<T>(key:string):Promise<T>{
  const response=await fetch(files[key])
  if(!response.ok)throw Error('课程加载失败 '+response.status)
  return response.json()
}

export const content=await get<Catalogue>('catalogue')
const cache=new Map<Subject,Promise<ReaderData>>()
export async function readLesson(point:Point):Promise<Reading>{
  const id=point.subject
  if(!cache.has(id))cache.set(id,get<ReaderData>(id).catch(error=>{
    cache.delete(id)
    throw error
  }))
  const data=await cache.get(id)!
  if(!data.lessons[point.id])throw Error('课程版本已更新，请刷新。')
  return {...point,...data.lessons[point.id],sources:data.sources}
}

let words:Promise<Record<string,string>>|undefined
export function readText(){
  return words??=get<Record<string,string>>('text').catch(error=>{
    words=undefined
    throw error
  })
}

const challenges=new Map<Subject,Promise<Record<string,Challenge>>>()
export async function readChallenge(item:GoalInfo):Promise<Challenge>{
  const group=item.subject
  if(!challenges.has(group))challenges.set(group,get<Record<string,Challenge>>('challenge-'+group).catch(error=>{
    challenges.delete(group)
    throw error
  }))
  const data=await challenges.get(group)!
  if(!data[item.id])throw Error('当前版本缺少这个任务，请刷新。')
  return data[item.id]
}
