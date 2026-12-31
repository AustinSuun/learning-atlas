import type {Lesson} from '../../src/model'

/** 所有选项按数据中的原顺序对应。界面负责打乱顺序。 */
export type Guide = [
  hint: string,
  forFirstDistractor: string,
  forSecondDistractor: string,
  transfer: Lesson['quiz'],
  ask: string,
  listenFor: string,
  transferClues: [hint: string, forFirstDistractor: string, forSecondDistractor: string],
]
export type Guides = Record<string, Guide>
