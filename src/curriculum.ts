import type {Stage,Subject} from './model'
import {forSubject,school} from './core'
import {grades,includesGrade} from './ages'
import {areas,subjects} from './subjects'

export const stageIds=['kindergarten','primary','middle','high','university']
export const introduction:Record<Stage,string>={
  幼儿园:'按健康、语言、社会、科学、艺术五个领域选活动。请大人把屏幕上的问题讲给孩子听，和孩子一起玩。',
  小学:'先选一门课，看看它从一年级到六年级怎样展开。点开一个知识点，就能看到它需要的基础。',
  初中:'可以分别从物理、化学、生物学进入科学学习。综合设课和分科开设的进度因学校而异。',
  高中:'按学科找一个想解决的问题。外语、技术和艺术的实际开设方向因学校而异。',
  大学:'按本科门类和专业类查找方向。每个方向从一个具体问题切入，推荐适合起步的知识点和任务。'
}
type Row=[name:string,items:Subject[]]
const preschool:Row[]=[
  ['健康',['sports','medicine','psychology','labor']],
  ['语言',['language','english']],
  ['社会',['law','politics','history','society','education','economics','management','philosophy']],
  ['科学',['math','biology','physics','chemistry','earth','cs','technology','engineering']],
  ['艺术',['arts','music','design']]
]
const foreign:Subject[]=['english','japanese','russian','german','french','spanish']
const practice:Subject[]=['labor','technology','engineering','agriculture','data','medicine','education','management','design']
const basic:Record<Exclude<Stage,'幼儿园'|'大学'>,Row[]>={
  小学:[
    ['基础课程',['math','language','english','law','politics','cs']],
    ['科学',['physics','chemistry','biology','earth']],
    ['体育、艺术与劳动',['sports','music','arts','labor']],
    ['综合实践与拓展',practice.slice(1)]
  ],
  初中:[
    ['基础课程',['math','language','law','politics','history','earth']],
    ['科学与信息科技',['physics','chemistry','biology','cs']],
    ['外语',foreign],
    ['体育、艺术与劳动',['sports','music','arts','labor']],
    ['综合实践与拓展',practice.slice(1)]
  ],
  高中:[
    ['基础课程',['math','language','politics','history','earth']],
    ['自然科学与技术',['physics','chemistry','biology','cs','technology']],
    ['外语',foreign],
    ['体育、艺术与劳动',['sports','music','arts','labor']],
    ['综合实践与拓展',practice.slice(2)]
  ]
}
const names:Partial<Record<Subject,string>>={
  language:'语文',cs:'信息科技',history:'历史',earth:'地理',biology:'生物学',physics:'物理',arts:'美术',
  medicine:'健康常识',engineering:'工程设计',agriculture:'农业观察',education:'学习方法',data:'数据处理'
}
export function titleIn(s:Subject,stage:Stage){
  if(stage==='幼儿园')return ({language:'听说与表达',math:'数与形',sports:'身体活动',cs:'分类与顺序',history:'时间与记忆',law:'规则与安全',politics:'共同生活'} as Partial<Record<Subject,string>>)[s]??areas[s].name
  if((stage==='小学'||stage==='初中')&&s==='law')return '道德与法治'
  if((stage==='小学'||stage==='初中')&&s==='politics')return '公共生活'
  if(stage==='小学'&&s==='earth')return '地球与宇宙'
  if(stage==='高中'&&s==='cs')return '信息技术'
  return names[s]??areas[s].name
}

export function schoolRows(stage:Exclude<Stage,'大学'>,grade=0){
  const groups=stage==='幼儿园'?preschool:basic[stage]
  const represented=new Set(groups.flatMap(([,ids])=>ids))
  const extra:Row=['更多探索',subjects.filter(s=>!represented.has(s))]
  return [...groups,extra].map(([name,ids])=>({
    name,courses:ids.flatMap(id=>{
      const pack=forSubject(id)
      const list=pack.lessons.filter(l=>l.stage===stage&&(!grade||includesGrade(l,grade)))
        .sort((a,b)=>(grades(a)?.[0]??0)-(grades(b)?.[0]??0))
      if(!list.length)return []
      const sample=pack.goals.find(goal=>{
        const last=school.plan(goal).all.at(-1)!
        return last.stage===stage&&(!grade||includesGrade(last,grade))
      })
      return [{id,title:titleIn(id,stage),list,sample}]
    })
  })).filter(g=>g.courses.length)
}
