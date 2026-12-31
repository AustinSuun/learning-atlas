import type {Lesson} from './model'

// 只比较单位一致的十进制数，或不带单位的精确分数。
// 日期、编号、进制、比例、带条件的文字答案继续按原题辨析。
const unit=/^([+\-−]?\d+(?:\.\d+)?)\s*(%|％|‰|°|℃|人|个|只|支|本|张|辆|棵|盒|件|包|份|袋|天|秒|分钟|小时|时|元|角|万元|元钱|次|杯|块|条|朵|根|颗|组|页|倍|分|岁|千米|公里|米|厘米|分米|毫米|平方米|平方厘米|立方米|立方厘米|克|千克|吨|毫升|升|度|牛|焦|瓦|伏|安|欧|帕|千瓦时|米\/秒|千米\/时|km|cm|kg|mm|mL|m|g|L|s|N|J|W|V|A|Pa|Hz|Ω|m\/s|km\/h|kWh|kW|kJ|m²|cm²|m³|cm³)?$/u

// 不经浮点运算，允许负号、全角数字与末尾的零。
function decimal(s:string){
  const parts=/^([+-]?)(\d*)(?:\.(\d+))?$/.exec(s.normalize('NFKC').replace(/−/g,'-').trim())
  if(!parts||(!parts[2]&&!parts[3]))return
  const integer=parts[2].replace(/^0+/,'')||'0'
  const fraction=parts[3]?.replace(/0+$/,'')
  return (parts[1]==='-'&&(integer!=='0'||fraction)?'-':'')+integer+(fraction?'.'+fraction:'')
}

function plain(value:string){
  return value.trim().replace(/^\$([-−+\d./]+)\$$/,'$1')
}

function ratio(value:string){
  const s=plain(value).normalize('NFKC').replace(/−/g,'-').trim()
  const fraction=/^([+-]?\d+)\s*\/\s*(\d+)$/.exec(s)
  if(fraction){
    const denominator=BigInt(fraction[2])
    if(!denominator)return
    return {top:BigInt(fraction[1]),bottom:denominator}
  }
  const n=decimal(s)
  if(n===undefined)return
  const [integer,tail='']=n.split('.')
  return {top:BigInt(integer+tail),bottom:10n**BigInt(tail.length)}
}

function fractions(choices:string[]){
  const values=choices.map(ratio)
  const check=(value:string)=>{
    const n=ratio(value)
    if(!n)return
    const pos=values.findIndex(v=>v&&v.top*n.bottom===n.top*v.bottom)
    return pos<0?-1:pos+1
  }
  // 某项无法按数值解释，或不同写法代表相同数值时，交给原来的辨析题。
  if(choices.some((s,i)=>check(s)!==i+1))return
  return {suffix:'',signed:values.some(v=>v&&v.top<0n),fraction:true,check}
}

export function numberAnswer(quiz:Lesson['quiz']){
  if(/编号|编码|进制|有效数字|小数位|保留.{0,3}位|邮编|前导零|年份|公元|年号|哪一年|室号|密码|第几项|拍号|几拍|时值|日期|最简分数|约成最简|约分|化为最简/.test(quiz[0]))return
  const choices=quiz.slice(1,4).map(plain)
  if(choices.some(s=>s.includes('/'))&&choices.every(s=>/^[+−-]?(?:0|[1-9]\d*)(?:[./]\d+)?$/.test(s)))return fractions(choices)
  const matches=choices.map(s=>unit.exec(s))
  if(matches.some(m=>!m||/^[+-]?0\d/.test(m[1])||m[2]!==matches[0]?.[2]))return
  const suffix=matches[0]![2]||''
  const values=matches.map(m=>decimal(m![1]))
  if(new Set(values).size!==3)return
  return {suffix,signed:values.some(v=>v?.startsWith('-')),fraction:false,check:(input:string)=>{
    let s=plain(input)
    if(suffix&&s.endsWith(suffix))s=s.slice(0,-suffix.length)
    const n=decimal(s)
    if(n===undefined)return
    const found=values.indexOf(n)
    return found<0?-1:found+1
  }}
}
