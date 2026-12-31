import {createHash} from 'node:crypto'
import type {Catalogue,Pack,ReaderData,Challenge} from '../src/model'
import type {Plugin} from 'vite'
import type {Guides} from '../content/coaching/guide'

export function separate(pack:Pack,solutions:Record<string,string>,guides:Guides){
  const catalogue:Catalogue={goals:[],timeline:pack.timeline,lessons:[]}
  const books=new Map(pack.books.map(b=>[b.id,b]))
  const files:Record<string,ReaderData>={}
  const text:Record<string,string>={}
  const challenges:Record<string,Record<string,Challenge>>={}
  for(const {task,...goal} of pack.goals){
    catalogue.goals.push(goal)
    const group=challenges['challenge-'+goal.subject]??={}
    const solution=solutions[goal.id]
    if(!solution?.trim())throw Error('目标缺少参考解法 '+goal.id)
    group[goal.id]={task,solution}
    text[goal.id]=task
  }
  for(const {body,example,refs,quiz,...point} of pack.lessons){
    catalogue.lessons.push(point)
    text[point.id]=body+example
    const data=files[point.subject]??={lessons:{},sources:{}}
    const guide=guides[point.id]
    if(!guide)throw Error('短课缺少引导和变式 '+point.id)
    data.lessons[point.id]={body,example,refs,quiz,guide}
    for(const [id] of refs){
      const source=books.get(id)
      if(!source)throw Error(point.id+' 的引用缺失 '+id)
      data.sources[id]=source
    }
  }
  return {catalogue,text,...files,...challenges}
}

export function packageSchool(content:Pack,solutions:Record<string,string>,guides:Guides):Plugin{
  const files=Object.entries(separate(content,solutions,guides)).map(([key,value])=>{
    const source=JSON.stringify(value)
    const digest=createHash('sha256').update(source).digest('hex').slice(0,12)
    const fileName='courses/'+key+'-'+digest+'.json'
    return {key,fileName,source}
  })
  const names=Object.fromEntries(files.map(v=>[v.key,'./'+v.fileName]))
  return {
    name:'course-bundles',
    config(){
      return {define:{__SCHOOL_ASSETS__:JSON.stringify(names)}}
    },
    buildStart(){
      for(const {fileName,source} of files)this.emitFile({type:'asset',fileName,source})
    },
    transformIndexHtml(){
      return [{tag:'link',attrs:{rel:'preload',href:names.catalogue,as:'fetch',crossorigin:'anonymous'},injectTo:'head-prepend'}]
    },
  }
}
