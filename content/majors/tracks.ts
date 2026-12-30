import type {Tracks} from './types'
import type {Goal,Lesson} from '../../src/model'
import catalog from '../catalog/majors.json'
import arts from './arts'
import business from './business'
import civic from './civic'
import digital from './digital'
import ecology from './ecology'
import education from './education'
import health from './health'
import humanities from './humanities'
import industry from './industry'
import infra from './infra'
import sciences from './sciences'
import systems from './systems'
import world1 from './world1'
import world2 from './world2'

const parts:Tracks[]=[arts,business,civic,digital,ecology,education,health,humanities,industry,infra,sciences,systems,world1,world2]
export const tracks:Tracks={}
for(const part of parts)for(const [code,track] of Object.entries(part)){
  if(tracks[code])throw Error('专业任务代码重复 '+code)
  tracks[code]=track
}

export function majorGoals(lessons:Lesson[]):Goal[]{
  const points=new Map(lessons.map(l=>[l.id,l]))
  return catalog.items.flatMap(({name,code,group,category})=>{
    const data=tracks[code]
    if(!data)return []
    const [title,description,task,targets]=data
    const last=points.get(targets.at(-1)!)
    if(!last)throw Error('请核对专业任务终点 '+code)
    return [{id:'major-'+code.toLowerCase(),title,description,task,targets,subject:last.subject,
      major:{code,name},aliases:[name,code,category,group].filter(Boolean)}]
  })
}
