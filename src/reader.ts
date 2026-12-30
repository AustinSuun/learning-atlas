import type {Point,Reading} from './model'
import {content} from '../content/school'

// 本地开发与测试直接使用课程源文件。发布时 Vite 将此入口换成 release.ts。
export {content}
const topics=new Map(content.lessons.map(l=>[l.id,l]))
const sources=Object.fromEntries(content.books.map(b=>[b.id,b]))
export async function readLesson(point:Point):Promise<Reading>{
  return {...topics.get(point.id)!,sources}
}
export async function readText():Promise<Record<string,string>>{
  return Object.fromEntries(content.lessons.map(l=>[l.id,l.body+l.example]))
}
