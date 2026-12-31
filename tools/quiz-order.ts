// Run from the repository root with npx tsx tools/quiz-order.ts [--json] [--strict].
// Inspect the assembled pack only. A detection asks for review, not an automatic edit.
import { content } from '../content/index.ts'
import { guides } from '../content/coaching.ts'
import { orderContexts } from './quiz-contexts.ts'
import type { Lesson } from '../src/model.ts'

type Finding = {
  id: string
  kind: 'order' | 'same-answer' | 'equivalent' | 'overlap' | 'same-question' | 'invalid'
  where: string
  detail: string
}
const findings: Finding[] = []
const fields = ['题干', '正确答案', '干扰项 1', '干扰项 2', '解析']
const args = new Set(process.argv.slice(2))
const usage = 'npx tsx tools/quiz-order.ts [--json] [--strict] [--all-hits]'
if (args.has('--help')) {
  console.log(usage)
  console.log('默认输出待核条目。--json 包含完整题目，--strict 在有待核条目时返回 1，--all-hits 也列出已核准的顺序短语和同值选项。')
  process.exit(0)
}
for (const flag of args) {
  if (!['--json', '--strict', '--all-hits'].includes(flag)) throw new Error(usage)
}

// Match references to alternatives only. "另两项" and "其余两项" remain true under shuffling.
// A phrase allowlist is paired with an ID, so new references in the same lesson are still checked.
const reviewed: Record<string, string[]> = {
  "math-pattern": ["第二组只放了一"],
  "math-cycle": ["落在最后一组的末尾"],
  "math-long-times": ["第一行是 92", "第二行表示多少", "第二行算十份 46"],
  "math-grid": ["第 4 列第 3 行怎样写", "往上数到第 3 行"],
  "math-line-chart": ["第一段上升 4", "第二段下降 1", "第三段上升 2", "最大升幅发生在第一段"],
  "math-coordinate": ["右由第一项表示，右", "下由第二项表示，下"],
  "math-function": ["示从第一列到第二列", "列到第二列的函数？"],
  "math-sequence": ["列的第一项为 5，", "从第一项到第五项"],
  "math-geometric": ["第一项是 3，", "5。最后一项只有 2"],
  "math-transpose": ["第 2 行第 3 ", " 行第 3 列", "第 3 行第 2 ", " 行第 2 列", "第 3 行第 3 "],
  "math-matvec": ["第一行点积为 ", "$，第二行是 $3"],
  "math-span": ["线，第二个是第一个", "合的第二个分量都等", "个是第一个的两倍。", "等于第一个分量的两"],
  "math-rank": ["落在第一列张成的直"],
  "math-determinant": ["$。第二列是第一列", "列是第一列的两倍，"],
  "math-trapezoid": ["首段估成 $"],
  "math-geometric-series": ["首项 6，公"],
  "math-plane": ["足。第三个分量系数"],
  "earth-province": ["第二栏改为粤", "第一栏改为广州", "第三栏改为深圳"],
  "engineering-overflow": ["6。第一段进 5、", "1，第二段进 0、", "第一段净增 4", "8。第二段再排 3"],
  "engineering-rms": ["平方后两段均为 9"],
  "arts-pattern": ["数到第二组，圆后只"],
  "arts-context": ["大的第二张截图"],
  "cs-fix-step": ["第二张", "第一张", "第三张", "第一张相同。看", "看到第二张，小车提", "上，最后一张可以保留"],
  "cs-files": ["比，第一段相同，第", "同，第二段就分开了"],
  "cs-decompose": ["拿最上面一张，读出编", "“拿最上面一张，读出编"],
  "cs-byte": ["位。第三个字节接下"],
  "cs-py-name": ["第二行先取出旧"],
  "cs-py-list": ["第一个元素 7", "0，第二个元素 4"],
  "cs-py-share": ["里的第一个位置。改"],
  "cs-py-fields": ["结果中间那项是什么"],
  "cs-py-csv": ["前面两个零都还在"],
  "cs-py-json": ["索引 1 读到第二个对象"],
  "cs-bigram-count": ["本句最后一个普通词元"],
  "cs-py-autocomplete": ["列表里第三个位置的雨"],
  "cs-tensor-shape": ["只取最后一个位置"],
  "cs-bfs": ["场是第 1 段，再到主", "堂是第 2 段，从那里", "场是第 3 段。没有从"],
  "cs-cpu": ["8。末条指令里的"],
  "cs-gates": ["1。第二个输入仍为"],
  "cs-pipeline": ["完成首条指令"],
  "cs-ip": [" 的末段超出范围"],
  "cs-sensor-data": ["前两个时段都没"],
  "cs-sql-null": ["值。第一行填了明确"],
  "cs-transaction": ["新。第一条语句执行"],
  "cs-isolation": ["甲的首个查询已经"],
  "cs-linear-fit": ["在第一个点，2 ", "4。第二个点也得到"],
  "cs-convolution": ["第一个窗口计算", "暗。第二个窗口两边"],
  "cs-attention": ["第一个位置贡献", "2，第二个贡献 4"],
  "economics-principal": ["第二个月期初欠"],
  "french-plan": ["又给第二个动词变"],
  "english-initial": [" 的第一个音都是 "],
  "english-known": ["前一句已让读者"],
  "english-prefix": ["”，后句“请远离"],
  "english-context": ["根据后一句，nar"],
  "english-revision": ["前句的新信息"],
  "english-voicing": ["。若第二个音有持续"],
  "english-implicature": ["后句保留“有"],
  "labor-paper-weave": ["行从第一条经条下方"],
  "labor-risk": ["让第一组自行选择"],
  "psychology-multitask": ["前写第一段的五分钟", "，写第一段也是原任"],
  "language-initial": ["拼音第一个字母的大"],
  "language-collocation": ["只顾第二个对象换动", "会让第一个对象又失"],
  "language-zhi": ["。前后两个动作帮助"],
  "language-pause": ["人，前句的“好之", "又是后句的开头。"],
  "language-linebreak": ["留到第二行才揭晓，"],
  "language-inversion": ["？”前一句怎样恢复"],
  "language-semantic-role": ["后一句改由壁画"],
  "language-regulated": ["句是第三组，即颈联"],
  "language-cipai": ["两首题材和地点"],
  "language-interview": ["迁后第一个营业日是", "讲“第一个营业日”"],
  "language-inverted": ["。除首段的闭园地"],
  "language-reverse-plan": ["末段直接断言", "把末段结论移到"],
  "language-frame": ["前者强调文化", "忆，后者强调就业", "前者一定反对", "造，后者一定支持"],
  "language-coding": ["第一、三条都发出招", "求，第二条只回顾行", "误收第二条。"],
  "philosophy-valid": ["效，第二个前提不真", "只要第一句真，整个", "满足第二个前提，伤"],
  "philosophy-aesthetic": ["末段句子突然"],
  "medicine-renal": ["管。最后一段箭头该标"],
  "music-rest": ["时，第三个休止拍还"],
  "music-sections": ["录中前两段的主要材", "同，第三段换成全新", "所以前两个字母相同"],
  "music-octave": ["只是第一个八度，第", "度，第二个是 12"],
  "music-harmonics": ["若从第一个泛音开始"],
  "japanese-vowels": ["第一个 う 对", "u，第二个 え 对"],
  "japanese-of": ["所以最后一个名词是 "],
  "data-countifs": ["上，第二个范围下移"],
  "technology-lines": ["线。中间那条通常表示"],
  "technology-resource": ["可在第二份打印期间"],
  "design-type": ["把第三项再放大两"],
  "design-punct": ["文行首行尾规则调"],
  "design-trial": ["，到第三栏读教室"],
  "design-charttext": ["第二张相同且无"],
  "design-captions": ["只显示镜头里人物的最后一句"],
  "agriculture-cold": ["℃，末段超出上限", "0。末段的 13"],
  "agriculture-portions": ["最后一份的去向没写"],
  "russian-stress": ["落在第三个 о 上"],
  "russian-where": ["馆，后者适合回答"],
  "education-sequence": ["吃。中间那幅图该画什"],
  "education-check": ["己补最后一项"],
  "education-checklist": ["划出答案首句帮助起笔", "首句会提供起点"],
  "education-mistake": ["把最后一行抄得更整", "重写末行不能修正"],
  "education-help": ["以从第一行重新念一"],
  "education-formative": ["期末项目交初稿"],
  "society-function": ["助。后者在此例中"],
  "management-float": ["乙线第一项已多花 ", "天，第二项还可额外"],
  "management-path": ["7。第一段最短和转"],
  "german-v-two": [" 占第一个位置，紧", "挤到第三个成分，s"],
  "sports-split": ["第三段", "第一段", "属于第一段，却不是"],
  "sports-power": ["第二段的平均功", "第一段的瞬时峰", "0。第二段总功更多"],
  "history-inca": ["检验前者是否承担"],
  "history-constitution-us": ["宪法第三条", "宣言末段", "宪法第一条中关于国", "第三条安排联邦", "宣言末段说明独立", "份，第一条主要配置"],
  "history-verdict": ["阅簿首条是 9 ", "首条存留记录"],
  "history-historybooks": ["记的末段"],
  "history-collation": ["没有第二份独立读数"],
  "politics-participation": ["社团前两组各自的表"],
}
const position = new RegExp([
  /(?:第\s*[一二三123１２３](?:\s*[、和或与]\s*第?[一二三123１２３])?\s*|[前后]面?的?[两二2]|最后一|最[前后]面?的?一|最[上下]面?的?一|中间[的那这]?一?|[首末])(?:个(?:选项|答案|式子|例子|句子|方案|选择)?|选项|答案|种|条|组|套|项|句|对|幅|张|行|列|题|箱|段|版|则|图|栏|份)/u,
  /(?:前者|后者|前一句|后一句|前句|后句)/u,
  /(?:以上|上述|其上|上面|前面)(?:选项|答案|说法|三项|两项)?(?:全都?|都|均|皆)(?:对|错|正确|错误|可以|符合|不是|不对|不符合|没有)/u,
  /(?:选项|答案(?:是|为|[:：])|选择?|选中|选定|应选|故选|所以选|正确的是)\s*[（(“「]?[ABCＡＢＣ①②③](?![A-Za-z])/u,
  /(?<![a-zA-Z])[ABCＡＢＣ]\s*(?:项(?:正确|错误|是|把|的|说|只|错|对|不|都|中|，|。|$)|选项|才正确|是正确答案|是错误答案|错在)/u,
  /\b(?:[Tt]he (?:first|second|third|last) (?:choice|answer|option)|[Aa]ll of the above|[Nn]one of the above|(?:[Aa]nswer|[Oo]ption) [ABC])\b/u,
].map(r => r.source).join('|'), 'gu')

const normalized = (s: string) => s.normalize('NFC').replace(/[\u200B\uFEFF]/gu, '').trim().replace(/\s+/gu, ' ')
const unquote = (s: string) => normalized(s).replace(/^[“「](.*)[”」]$/u, '$1').replace(/[。！？!?]$/u, '')

// Only literal quantities. Keep decimal points, signs, case, dimensions and tone marks.
// Fractions are compared by cross multiplication, not an arbitrary floating-point tolerance.
const factors: Record<string, [string, number]> = {
  '毫米':['mm',1], 'mm':['mm',1], '厘米':['mm',10], 'cm':['mm',10], '米':['mm',1000], 'm':['mm',1000],
  '千米':['mm',1_000_000], '公里':['mm',1_000_000], 'km':['mm',1_000_000],
  '毫克':['mg',1], 'mg':['mg',1], '克':['mg',1000], 'g':['mg',1000], '千克':['mg',1_000_000], 'kg':['mg',1_000_000],
  '分钟':['s',60], '小时':['s',3600], '秒':['s',1], '秒钟':['s',1],
  '毫升':['ml',1], 'mL':['ml',1], '升':['ml',1000], 'L':['ml',1000],
  '元':['分币',100], '角':['分币',10], '万元':['分币',1_000_000],
}
function literal(s: string) {
  const text = normalized(s).replace(/^\$(.*)\$$/u, '$1').replace(/[−－]/gu, '-')
    .replace(/％|\\%/gu, '%').replace(/\\(?:d|t)?frac\{([-+]?\d+)\}\{(\d+)\}/gu, '$1/$2')
  const parts = /^([+-]?)(\d+)(?:\.(\d+))?(?:\s*[/／]\s*(\d+))?\s*(%|‰|[\p{L}°²³]{0,7})$/u.exec(text)
  if (!parts || (parts[4] && BigInt(parts[4]) === 0n)) return
  const [, sign, whole, tail = '', divisor = '1', suffix] = parts
  const [unit, factor] = Object.hasOwn(factors, suffix) ? factors[suffix] : [suffix, 1]
  return {
    unit: suffix === '%' || suffix === '‰' ? '' : unit,
    top: BigInt(whole + tail) * BigInt(factor) * (sign === '-' ? -1n : 1n),
    bottom: 10n ** BigInt(tail.length) * BigInt(divisor) * (suffix === '%' ? 100n : suffix === '‰' ? 1000n : 1n),
  }
}

// Restrict each reviewed distinction to a particular stem and ordered answer pair.
// Any other equivalent choice, including a second distractor with the same value, stays visible.
function reviewedPair(id: string, question: string, correct: string, distractor: string) {
  // 三个分数等值，但只有一项的分子、分母互质。
  if(id==='math-reduce:2'&&question==='纸袋里 16 支铅笔有 6 支红色。三个人都写了红铅笔所占的分数，谁写成了最简分数？'){
    return [['$3/8$','$6/16$'],['$3/8$','$12/32$'],['$6/16$','$12/32$']].some(([a,b])=>correct===a&&distractor===b)
  }
  // 需要八位数字串。首月的 0 必须保留。
  if(id==='psychology-chunk:2'&&question.includes('按先月后日、各写两位'))return correct==='01250501'&&distractor==='1250501'
  // 12/30 reduces to 2/5. The numbers 2 and 5 are coprime. 6/15 still has the factor 3.
  if (id === 'math-reduce' && question === '把 $12/30$ 约成最简分数得到什么？') {
    return correct === '$2/5$' && distractor === '$6/15$'
  }
  // Equal bar durations, different grouping of beats.
  return id === 'music-time' && question === '一小节有六个相同的八分时值，听成两个大拍，每个大拍三等分。最符合哪种常用拍号？' &&
    correct === '6/8' && distractor === '3/4'
}

const questions = new Map<string, string>()
const add = (id:string, kind:Finding['kind'], where:string, detail:string) => findings.push({id,kind,where,detail})
function audit({ id, quiz }: Pick<Lesson,'id'|'quiz'>) {
  if (!Array.isArray(quiz) || quiz.length !== 5 || quiz.some(s => typeof s !== 'string' || !normalized(s))) {
    add(id, 'invalid', '整题', '需有题干、一个正确答案、两个干扰项和解析')
    return
  }
  const [question, ...rest] = quiz
  const prior = questions.get(normalized(question))
  if (prior) add(id, 'same-question', fields[0], prior)
  else questions.set(normalized(question), id)
  for (const [i, s] of quiz.entries()) {
    const hits = [...s.matchAll(position)].filter(match =>
      args.has('--all-hits') || ![...reviewed[id]??[],...orderContexts[id]??[]].some(phrase => {
        const at = s.indexOf(phrase)
        return at >= 0 && at <= match.index && match.index + match[0].length <= at + phrase.length
      }))
    if (hits.length) add(id, 'order', fields[i], [...new Set(hits.map(m=>m[0]))].join('、'))
  }
  const choices = rest.slice(0,3)
  for (const [i,a] of choices.entries()) {
    for (let j=i+1;j<choices.length;j++) {
      const b=choices[j]
      const at = fields[i+1] + ' / ' + fields[j+1]
      const detail = a+' ↔ '+b
      if (normalized(a) === normalized(b)) {
        add(id, 'same-answer', at, detail)
        continue
      }
      const x=literal(a), y=literal(b)
      if ((x && y && x.unit===y.unit && x.top*y.bottom===y.top*x.bottom) ||
          (unquote(a) && unquote(a)===unquote(b))) {
        if (!args.has('--all-hits') && reviewedPair(id, question, a, b)) continue
        add(id, 'equivalent', at, detail)
        continue
      }
      // A copied clause plus an extra condition may make both choices defensible.
      // 此题专门考查表头缺单位，干扰项有意省去单位。
      if(!args.has('--all-hits')&&id==='design-table'&&question.includes('数字用分钟记录')&&a==='借阅时长（分钟）'&&b==='借阅时长')continue
      // 词元重复出现时仍要查表，故意漏一次 2 的短答案是干扰项。
      if(!args.has('--all-hits')&&id==='cs-embedding:2'&&question.includes('输入编号依次为 2、0、2')&&a==='(2,3)、(1,0)、(2,3)'&&b==='(2,3)、(1,0)')continue
      if (i===0 && [ [a,b], [b,a] ].some(([short,long]) =>
        short.length>=3 && !/^\s*[0-9、,\s]+$/u.test(short) && long.startsWith(short) && /^[，、,（(。]/u.test(long.slice(short.length)))
      ) add(id, 'overlap', at, detail)
    }
  }
}

const exercises=content.lessons.flatMap(({id,quiz})=>{
  const result=[{id,quiz}]
  if(guides[id])result.push({id:id+':2',quiz:guides[id][3]})
  return result
})
for (const q of exercises) audit(q)
const ids = new Set(findings.map(f=>f.id))
if (args.has('--json')) {
  console.log(JSON.stringify({
    checked: exercises.length,
    affected: ids.size,
    findings,
    lessons: exercises.filter(l=>ids.has(l.id)),
  },null,2))
} else {
  for (const f of findings) console.log([f.id,f.kind,f.where,f.detail].join('\t'))
  console.log('已检查 '+exercises.length+' 题，'+ids.size+' 题共 '+findings.length+' 处待核。')
}
if (args.has('--strict') && findings.length) process.exitCode=1
