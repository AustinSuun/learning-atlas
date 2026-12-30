import {cardTitle} from './labels'
import {labIndex} from './labIndex'
import {areas,subjects} from './subjects'
import type { End } from './graph'
import {stages,type Stage,type Subject} from './model'
import {years} from './ages'

export const clean = (s:string) => s.normalize('NFKC').toLowerCase().replace(/[\s\p{P}]+/gu,'')
  .replace(/我想要|我希望|我想|怎样才能|怎么才能|如何|学会|弄懂|理解一下|我该|我可以|学习一下|入门|一下|什么是|是什么|到底|怎么|怎样|学好|从零开始|的原理/g,'')
const schoolNames:Partial<Record<Subject,string[]>>={
  language:['语文','中文'],cs:['计算机','信息技术','信息科技'],physics:['物理'],
  earth:['地理','地球与宇宙'],biology:['生物','生物学'],arts:['美术','艺术'],music:['乐理'],
  politics:['政治','思想品德','公共生活'],law:['道德与法治','法治'],history:['历史'],
  sports:['体育'],medicine:['医学','健康常识'],engineering:['工学','工程设计'],data:['数据分析','数据处理'],
  agriculture:['农业观察'],education:['学习方法'],
  design:['设计学'],english:['英文'],spanish:['西语']
}
const yearForms=years.slice(1).map((year,i)=>[year,(i+1)+'年级',...(i>5?['初'+'一二三'[i-6]]:[])])
/** 把“初二物理”“数学六年级”“小学 4 年级语文”定位到同一个可分享的课程视图。 */
export function courseScope(input:string){
  let q=clean(input).replace(/^(?:请带我|我要|想|从)?(?:学习|学(?!前)|看|复习)/,'').replace(/(?:的)?(?:知识点|基础课|课程|科技树|知识地图)$/,'')
  let stage:Stage|''=stages.find(s=>q.includes(s))??''
  if(stage)q=q.replace(stage,'')
  else if(q.includes('学前')){stage='幼儿园';q=q.replace('学前','')}
  const grade=yearForms.findIndex(forms=>forms.some(y=>q.includes(y)))+1
  if(grade){
    const actual=grade>6?'初中':'小学'
    if(stage&&stage!==actual)return
    stage=actual
    q=q.replace(yearForms[grade-1].find(name=>q.includes(name))!,'')
  }
  q=q.replace(/^的|的$/g,'')
  const subject=subjects.find(s=>[areas[s].name,...schoolNames[s]??[]].some(name=>clean(name)===q))
  if(subject)return {subject,stage,grade,name:q}
  if(q==='科学'&&(stage==='小学'||stage==='幼儿园'))return {stage,grade,name:q,group:'科学'}
  if(!q&&stage)return {stage,grade}
}
type Token = {end: End, title:string, aliases:string[], tags:string, description:string, body:string, major:string}
export function searchIndex(ends:End[],corpus:Record<string,string>={}) {
  const index:Token[]=ends.map(end=>({
    end,title:clean(end.title),aliases:[...end.aliases??[],...('unit' in end?[cardTitle(end),labIndex.get(end.id)?.title??'']:[])].map(clean).filter(Boolean),
    tags:clean(areas[end.subject].name+('unit' in end ? end.unit+end.stage+areas[end.subject].name:'')),
    major:'targets' in end&&end.major?clean(end.major.name):'',
    description:clean('targets' in end?end.description:end.hook??''),
    body:clean(corpus[end.id]??('task' in end?String(end.task):'body' in end?String(end.body):''))
  }))
  return (input:string) => {
    const q=clean(input).slice(0,96)
    if (!q) return []
    const grams = Array.from(new Set(Array.from({length:q.length-1},(_,i)=>q.slice(i,i+2))))
    const latin = /^[a-z0-9]+$/.test(q)
    function score(t:Token) {
      const titles = [t.title,...t.aliases]
      if(t.title===q)return 740
      if(t.major&&(t.major===q||t.major+'专业'===q))return 700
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
