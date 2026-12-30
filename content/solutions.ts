import {solutions as agriculture} from './solutions/agriculture'
import {solutions as arts} from './solutions/arts'
import {solutions as civics} from './solutions/civics'
import {solutions as computing} from './solutions/computing'
import {solutions as economics} from './solutions/economics'
import {solutions as engineering} from './solutions/engineering'
import {solutions as health} from './solutions/health'
import {solutions as history} from './solutions/history'
import {solutions as language} from './solutions/language'
import {solutions as languages} from './solutions/languages'
import {solutions as learning} from './solutions/learning'
import {solutions as practical} from './solutions/practical'
import {solutions as quant} from './solutions/quant'
import {solutions as sciences} from './solutions/sciences'
import {solutions as society} from './solutions/society'

// 答案按任务 ID 归档，专业任务沿用 major- 加小写专业代码。
const groups:Record<string,string>[]=[agriculture,arts,civics,computing,economics,engineering,health,history,language,languages,learning,practical,quant,sciences,society]
export const solutions:Record<string,string>={}
for(const group of groups)for(const [id,solution] of Object.entries(group)){
  if(Object.hasOwn(solutions,id))throw Error('参考解法重复 '+id)
  solutions[id]=solution
}
