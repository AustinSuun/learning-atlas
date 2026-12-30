import {createHash} from 'node:crypto'
import type {Catalogue,Pack,ReaderData} from '../src/model'
import type {Plugin} from 'vite'

export function separate(pack:Pack){
  const catalogue:Catalogue={goals:pack.goals,timeline:pack.timeline,lessons:[]}
  const books=new Map(pack.books.map(b=>[b.id,b]))
  const files:Record<string,ReaderData>={}
  const text:Record<string,string>={}
  for(const {body,example,refs,quiz,...point} of pack.lessons){
    catalogue.lessons.push(point)
    text[point.id]=body+example
    const data=files[point.subject]??={lessons:{},sources:{}}
    data.lessons[point.id]={body,example,refs,quiz}
    for(const [id] of refs){
      const source=books.get(id)
      if(!source)throw Error(point.id+' 的引用缺失 '+id)
      data.sources[id]=source
    }
  }
  return {catalogue,text,...files}
}

export function packageSchool(content:Pack):Plugin{
  const files=Object.entries(separate(content)).map(([key,value])=>{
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
