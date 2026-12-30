import { useSyncExternalStore } from 'react'
import { areas } from './subjects'
import type { Subject } from './model'

export const link = (page:string,id='',query:Record<string,string>={})=>{
  const q = new URLSearchParams(Object.entries(query).filter(([,v])=>!!v)).toString()
  return '#/'+page+(id?'/'+id:'')+(q?'?'+q:'')
}
export const planLink = (id:string) => link('plan',id)
export const lessonLink = (id:string,target=id) => link('learn',id,{for:target})
export const mapLink = (id:Subject,tab='',stage='',grade=0) => link('map',id,{tab,stage,grade:grade?String(grade):''})
export function parseRoute(hash:string) {
  const [path,q] = hash.slice(1).split('?')
  const [page='map',id=''] = path.split('/').filter(Boolean)
  const params = new URLSearchParams(q)
  const subject = (Object.hasOwn(areas,id)?id:'math') as Subject
  return {page,id,params,subject,hash}
}
function subscribe(update:()=>void){
  window.addEventListener('hashchange',update)
  return ()=>window.removeEventListener('hashchange',update)
}
export function useRoute() {
  return parseRoute(useSyncExternalStore(subscribe, ()=>location.hash))
}
export type Route = ReturnType<typeof useRoute>
