import {school} from './core'
import {schoolRows} from './curriculum'
import {grades,includesGrade} from './ages'
import {stages,type Point} from './model'
import {labIndex} from './labIndex'
import {cardTitle} from './labels'
import {clean,courseScope} from './search'

// 先给家长几个能直接试的问题。按标题、别名和动手课名检索时不下载全站课文。
const first=['math-classify','math-carry','language-cause','math-fraction-sum','english-there','physics-measure',
  'physics-loop','language-request','psychology-help']
function searchFields(p:Point){
  const names=[p.title,cardTitle(p),...p.aliases??[],labIndex.get(p.id)?.title??''].map(clean).filter(Boolean)
  return {names,terms:names.join(' '),more:[p.unit,p.hook??''].map(clean).join(' ')}
}
const index=new WeakMap<Point,ReturnType<typeof searchFields>>()
export function familyMatches(query:string):Point[]{
  const q=clean(query)
  if(!q)return [...new Set([...first.map(id=>school.points.get(id)!),...school.lessons])]
  const exact=school.points.get(query.trim())
  if(exact)return [exact]
  // “初二物理”指定了范围，“五年级数学分数”还带着要找的词。
  const prefix=q.match(/^(?:幼儿园|学前|小学|初中|高中|大学)?(?:[一二三四五六七八九1-9]年级|初[一二三])?/)![0]
  let filter=courseScope(q)
  let term=filter?'':q
  if(!filter&&prefix){
    for(let i=Math.min(q.length-1,prefix.length+8);i>=prefix.length;i--){
      const scope=courseScope(q.slice(0,i))
      if(scope){filter=scope;term=q.slice(i);break}
    }
  }
  const group=filter?.group&&filter.stage
    ?schoolRows(filter.stage,filter.grade).find(g=>g.name===filter.group)?.courses.map(c=>c.id):undefined
  const results=school.lessons.filter(p=>(!filter?.stage||p.stage===filter.stage)&&(!filter?.grade||includesGrade(p,filter.grade))
    &&(!filter?.subject||p.subject===filter.subject)&&(!filter?.group||group?.includes(p.subject)))
  if(!term)return results.sort((a,b)=>Number(labIndex.has(b.id))-Number(labIndex.has(a.id))||school.level.get(a.id)!-school.level.get(b.id)!)
  // 保留标题和别名的精确命中，同样相关时先展示低年级可学的内容。
  const pairs=Array.from({length:term.length-1},(_,i)=>term.slice(i,i+2))
  function rank(p:Point){
    if(!index.has(p))index.set(p,searchFields(p))
    const {names,terms,more}=index.get(p)!
    if(names.includes(term))return 0
    if(names.some(n=>n.startsWith(term)))return 1
    if(terms.includes(term))return 2
    if(more.includes(term))return 3
    // 允许“分数加减法”匹配“通分与分数加减”，避免只重合一词的长句挤满列表。
    if(term.length>=3&&!/^[a-z0-9]+$/.test(term)){
      const same=pairs.filter(pair=>terms.includes(pair)).length
      if(same>=2&&same*2>=pairs.length)return 5-same/pairs.length
    }
    return Infinity
  }
  return results.map(p=>({p,priority:rank(p)})).filter(x=>isFinite(x.priority))
    .sort((a,b)=>a.priority-b.priority||stages.indexOf(a.p.stage)-stages.indexOf(b.p.stage)||
      (grades(a.p)?.[0]??0)-(grades(b.p)?.[0]??0)).map(x=>x.p)
}
