import {areas} from './subjects'
import type { End } from './graph'

export const clean = (s:string) => s.normalize('NFKC').toLowerCase().replace(/[\s\p{P}]+/gu,'')
  .replace(/我想要|我希望|我想|怎样才能|怎么才能|如何|学会|弄懂|理解一下|我该|我可以|学习一下|入门|一下|什么是|是什么|到底|怎么|怎样|学好|从零开始|的原理/g,'')
type Token = {end: End, title:string, aliases:string[], tags:string, description:string, body:string}
export function searchIndex(ends:End[],corpus:Record<string,string>={}) {
  const index:Token[]=ends.map(end=>({
    end,title:clean(end.title),aliases:(end.aliases??[]).map(clean),
    tags:clean(areas[end.subject].name+('unit' in end ? end.unit+end.stage:'')),
    description:clean('targets' in end?end.description:end.hook??''),
    body:clean('targets' in end?end.task:corpus[end.id]??('body' in end?String(end.body):''))
  }))
  return (input:string) => {
    const q=clean(input).slice(0,96)
    if (!q) return []
    const grams = Array.from(new Set(Array.from({length:q.length-1},(_,i)=>q.slice(i,i+2))))
    const latin = /^[a-z0-9]+$/.test(q)
    function score(t:Token) {
      const titles = [t.title,...t.aliases]
      if(titles.includes(q)) return 600
      if(titles.some(k=>k.startsWith(q)))return 480
      if(titles.some(k=>k.includes(q)))return 440
      if(titles.some(k=>k.length>=2&&q.includes(k)))return 360
      let v=0
      if(t.tags.includes(q))v=205
      if(t.description.includes(q))v=240
      if(q.length>=2 && t.body.includes(q))v=Math.max(v,110)
      if(q.length<=2||latin) return v
      const terms=titles.join(' ')
      const direct=grams.filter(k=>terms.includes(k)).length
      const matching=grams.filter(k=>(terms+' '+t.tags+' '+t.description).includes(k)).length
      if(direct>0||matching>1) v=Math.max(v,(direct*120+matching*175)/grams.length)
      return v
    }
    return index.map(t=>({end:t.end,v:score(t)})).filter(x=>x.v>0)
      .sort((a,b)=>b.v-a.v|| Number('targets' in b.end)-Number('targets' in a.end))
      .map(x=>x.end)
  }
}
