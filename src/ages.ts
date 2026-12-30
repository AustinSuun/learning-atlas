import type {Point as Lesson,Stage} from './model'
export const years = ['学前','一年级','二年级','三年级','四年级','五年级','六年级','七年级','八年级','九年级']
export const ageHint = '按六周岁入学、六年小学三年初中估算。建议年级会因教材版本和学习进度不同而变化。'
export const ages: Record<Stage,string> = {幼儿园:'约 3–6 岁',小学:'约 6–12 岁',初中:'约 12–15 岁',高中:'',大学:''}

export function grades(l:Pick<Lesson,'stage'|'grade'>):readonly [number,number]|undefined{
  const range=l.grade
  if(l.stage==='幼儿园')return [0,0]
  if(l.stage!=='小学'&&l.stage!=='初中')return
  return range===undefined?l.stage==='小学'?[1,6]:[7,9]:typeof range==='number'?[range,range]:range
}
export function ageLabel(start:number,end=start){
  return start===0?ages.幼儿园:'约 '+(start+5)+'–'+(end+6)+' 岁'
}
export function gradeLabel(l:Pick<Lesson,'stage'|'grade'>,full=false){
  const range=grades(l)
  if(!range)return l.stage
  const [a,b]=range
  const year=!l.grade?l.stage:(full?l.stage:'')+(a===b?years[a]:a+'–'+b+' 年级')
  return year+' · '+ageLabel(a,b)
}
export function includesGrade(l:Lesson,n:number){
  const limits=grades(l)
  return !!limits&&limits[0]<=n&&n<=limits[1]
}
