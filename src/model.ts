import type {Guide} from '../content/coaching/guide'

export const stages = ['幼儿园', '小学', '初中', '高中', '大学'] as const
export type Stage = typeof stages[number]
export type Subject = 'math' | 'physics' | 'chemistry' | 'biology' | 'earth' | 'cs' | 'engineering' | 'economics' | 'language' | 'history' | 'arts' | 'society'
  | 'english' | 'management' | 'agriculture' | 'medicine' | 'sports' | 'philosophy' | 'education' | 'law' | 'music' | 'labor' | 'politics' | 'japanese' | 'russian' | 'psychology' | 'technology' | 'design' | 'data' | 'german' | 'french' | 'spanish'

export interface Book {
  id: string
  title: string
  author: string
  edition: string
  url: string
  note: string
}

export type Reference = [book: string, section: string, url?: string]
export interface Lesson {
  id: string
  title: string
  subject: Subject
  stage: Stage
  /** 建议起始年级。六三制，七至九年级对应初一至初三。 */
  grade?: number | readonly [number, number]
  unit: string
  needs: string[]
  minutes: number
  hook?: string
  body: string
  example: string
  quiz: [question: string, correct: string, distractor1: string, distractor2: string, explanation: string]
  refs: Reference[]
  aliases?: string[]
}

export interface Goal {
  id: string
  title: string
  subject: Subject
  targets: string[]
  description: string
  task: string
  aliases?: string[]
  major?: {code:string,name:string}
}

export interface Timeline {
  subject: Subject
  time: string
  title: string
  body: string
  lesson: string
}

export interface Pack {
  books: Book[]
  lessons: Lesson[]
  goals: Goal[]
  timeline: Timeline[]
}

export type Detail = Pick<Lesson,'body'|'example'|'quiz'|'refs'>
export type Point = Omit<Lesson,keyof Detail>
export type GoalInfo = Omit<Goal,'task'>
export type Challenge = Pick<Goal,'task'> & {solution:string}
export type Catalogue = Omit<Pack,'lessons'|'books'|'goals'> & { lessons:Point[],goals:GoalInfo[],books?:Book[] }
export type ReaderData = {lessons:Record<string,Detail & {guide:Guide}>,sources:Record<string,Book>}
export type Reading = Lesson & {guide:Guide,sources:Record<string,Book>}
