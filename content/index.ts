import type {Pack} from '../src/model'
import spanish from './spanish/index'
import french from './french/index'
import politics from './politics/index'
import management from './management/index'
import german from './german/index'
import sports from './sports/index'
import history from './history/index'
import math from './math/index'
import science from './science/index'
import engineering from './engineering/index'
import arts from './arts/index'
import cs from './cs/index'
import economics from './economics/index'
import english from './english/index'
import labor from './labor/index'
import law from './law/index'
import psychology from './psychology/index'
import language from './language/index'
import philosophy from './philosophy/index'
import medicine from './medicine/index'
import music from './music/index'
import japanese from './japanese/index'
import data from './data/index'
import technology from './technology/index'
import design from './design/index'
import agriculture from './agriculture/index'
import russian from './russian/index'
import education from './education/index'
import society from './society/index'

export function combine(...packs:Pack[]):Pack {
  return {
    lessons:packs.flatMap(p=>p.lessons),
    books:packs.flatMap(p=>p.books),
    timeline:packs.flatMap(p=>p.timeline),
    goals:packs.flatMap(p=>p.goals)
  }
}

export const content = combine(math, science, engineering, arts, cs, economics, english, labor, law, psychology, language, philosophy, medicine, music, japanese, data, technology, design, agriculture, russian, education, society, management, german, sports, history, politics, french, spanish)
