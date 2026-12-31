import type {Guides} from './coaching/guide'
import agriculture from './coaching/agriculture'
import arts from './coaching/arts'
import biology from './coaching/biology'
import chemistry from './coaching/chemistry'
import cs from './coaching/cs'
import data from './coaching/data'
import design from './coaching/design'
import earth from './coaching/earth'
import economics from './coaching/economics'
import education from './coaching/education'
import engineering from './coaching/engineering'
import english from './coaching/english'
import french from './coaching/french'
import german from './coaching/german'
import history from './coaching/history'
import japanese from './coaching/japanese'
import labor from './coaching/labor'
import language from './coaching/language'
import law from './coaching/law'
import management from './coaching/management'
import math from './coaching/math'
import medicine from './coaching/medicine'
import music from './coaching/music'
import philosophy from './coaching/philosophy'
import physics from './coaching/physics'
import politics from './coaching/politics'
import psychology from './coaching/psychology'
import russian from './coaching/russian'
import society from './coaching/society'
import spanish from './coaching/spanish'
import sports from './coaching/sports'
import technology from './coaching/technology'

export const guides:Guides = {}
for(const set of [agriculture,arts,biology,chemistry,cs,data,design,earth,economics,education,engineering,english,french,german,history,japanese,labor,language,law,management,math,medicine,music,philosophy,physics,politics,psychology,russian,society,spanish,sports,technology]) {
  for(const [id,guide] of Object.entries(set)) {
    if(Object.hasOwn(guides,id))throw Error('重复的课堂引导 '+id)
    guides[id]=guide
  }
}
