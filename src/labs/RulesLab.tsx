import {useState, type ComponentType, type ReactNode} from 'react'
import {ArrowLeftRight, ArrowRight, RefreshCw, RotateCcw} from 'lucide-react'
import './rulesLab.css'

const ink='#294468',blue='#2c59bf',teal='#078273',gold='#e7aa41',orange='#b4570b',faint='#d6e3f3'
const seq=(n:number)=>Array.from({length:n},(_,i)=>i)
const delta=(n:number)=>n<0?'−'+(-n):n>0?'+'+n:'0'
const amount=(n:number)=>n<0?'（−'+(-n)+'）':String(n)
const minutes=(n:number)=>n<0?'−'+(-n):String(n)

function activity(goal:string,Model:ComponentType){
  return function Activity(){
    const [key,reset]=useState(0)
    return <div className="rul-desk">
      <div className="rul-shell">
        <div className="rul-intro">
          <strong>{goal}</strong>
          <button type="button" onClick={()=>reset(n=>n+1)}><RotateCcw aria-hidden="true" size={15}/>重来</button>
        </div>
        <Model key={key}/>
      </div>
    </div>
  }
}
function Dial({name,n,min,max,set,suffix='',step=1,format}:{name:string,n:number,min:number,max:number,
  set:(v:number)=>void,suffix?:string,step?:number,format?:(n:number)=>string}){
  const label=format?format(n):n+suffix
  return <label className="rul-dial">
    <span className="rul-row"><span>{name}</span><b>{label}</b></span>
    <input type="range" aria-label={name} aria-valuetext={label} min={min} max={max} step={step} value={n}
      onChange={e=>set(e.currentTarget.valueAsNumber)}/>
  </label>
}
function Options({name,items,n,set}:{name:string,items:string[],n:number,set:(v:number)=>void}){
  return <div className={items.length===3?'rul-choices':'rul-split'} role="group" aria-label={name}>
    {items.map((s,i)=><button type="button" key={s} aria-pressed={i===n} onClick={()=>set(i)}>{s}</button>)}
  </div>
}
function Finding({title,warn=false,children}:{title:ReactNode,warn?:boolean,children:ReactNode}){
  return <div className="rul-result" role="status" aria-atomic="true" data-warn={warn}>
    <strong>{title}</strong>{children}
  </div>
}
function Key({items}:{items:[string,string,boolean?][]}){
  return <div className="rul-key">{items.map(([color,s,dash])=>
    <span key={s}><i aria-hidden="true" data-dash={dash} style={{background:dash?'transparent':color,borderColor:color}}/>{s}</span>)}</div>
}

// The record contains no name. The directory is separate and stays available to the same reader.
const register=[
  ['小春','一班','合唱','周三'],['小宁','一班','美术','周五'],
  ['小舟','二班','合唱','周五'],['小可','二班','美术','周三'],
  ['小言','三班','美术','周五'],['小苏','三班','合唱','周三'],
]
function Privacy(){
  const [index,switchRow]=useState(0),[shown,reveal]=useState([true,false,false]),[type,swap]=useState(0)
  const row=register[index],columns=['班级','社团','到校日']
  let left=register
  const steps=['全表 '+left.length+' 人']
  shown.forEach((yes,i)=>{
    if(!yes)return
    left=left.filter(r=>r[i+1]===row[i+1])
    steps.push(row[i+1]+' '+left.length+' 人')
  })
  const single=left.length===1
  return <>
    <div className="rul-record">老师收到一条删去了姓名的记录。点字段保留或遮住线索，再和老师手里的名册对照。</div>
    <div className="rul-columns">
      <div className="rul-stack">
        <div className="rul-row"><b>无名记录 {index+1}</b>
          <button type="button" onClick={()=>switchRow((index+1)%register.length)}>
            <RefreshCw aria-hidden="true" size={14}/>换一条
          </button>
        </div>
        <Options name="记录内容" items={['公开获奖消息','私人日记摘录']} n={type} set={swap}/>
        <div className="rul-choices" role="group" aria-label="记录中保留的线索">
          {columns.map((c,i)=><button type="button" key={c} aria-pressed={shown[i]}
            aria-label={c+'，'+(shown[i]?row[i+1]:'已遮住')} className="rul-slip"
            onClick={()=>reveal(shown.map((v,j)=>i===j?!v:v))}>
            <span>{c}</span>{shown[i]?row[i+1]:'已遮住'}
          </button>)}
        </div>
        <div className="rul-note">{steps.join(' → ')}</div>
      </div>
      <div className="rul-mat">
        <table className="rul-table">
          <caption>老师的名册 · 六人均为虚构</caption>
          <thead><tr>{['姓名',...columns,'匹配'].map(s=><th scope="col" key={s}>{s}</th>)}</tr></thead>
          <tbody>{register.map(r=><tr key={r[0]} data-match={left.includes(r)}>
            <th scope="row">{r[0]}</th>
            {r.slice(1).map((s,i)=><td key={i} data-used={shown[i]&&s===row[i+1]}>{s}</td>)}
            <td>{left.includes(r)?'是':'否'}</td>
          </tr>)}</tbody>
        </table>
      </div>
    </div>
    <Finding title={single?'只剩'+left[0][0]+'符合，仍能识别本人':'还有 '+left.length+' 人符合，暂时分不清'} warn={single||type===1}>
      {type?'换成本人不愿公开的日记，匹配人数不变，内容却涉及隐私。':
        '获奖消息公开过，姓名与获奖事实仍可能是个人信息，使用也有范围限制。'}
      {single?'遮住一项，看看还有没有别的线索指向同一人。':'只凭眼前的表格分不清，也不能断定其他资料无法还原。'}
    </Finding>
    <div className="rul-bound">假定记录来自表中一人，且手头只用这三列比对。课堂不需要输入任何真实资料。</div>
  </>
}

function Delivery(){
  const [day,observe]=useState(3),[hand,deliver]=useState(2),[entry,record]=useState(5)
  const book=day>=hand,house=day>=entry
  const tracks:[string,number,string,string][]=[
    ['合同',1,'生效','生效'],['书主',hand,'卖方','买方'],['钥匙',hand,'卖方','买方'],['房主',entry,'卖方','买方'],
  ]
  return <>
    <div className="rul-record">买书和买房都在第 1 天签约生效。两笔交易同一天交书、交钥匙。调换交付与登记的先后，再移动观察日。</div>
    <div className="rul-mat">
      <div className="rul-track" role="img" aria-label={'第 '+day+' 天合同已生效，书和钥匙在'+(book?'买方':'卖方')+'手中，房主是'+(house?'买方':'卖方')}>
        <div className="rul-trackrow" data-date="true"><b>日期</b>{seq(5).map(i=><span key={i} data-today={day===i+1}>{i+1}</span>)}</div>
        {tracks.map(([title,start,left,right])=><div className="rul-trackrow" key={title}>
          <b>{title}</b>{seq(5).map(i=><span key={i} data-active={i+1>=start} data-today={day===i+1}>
            {i+1>=start?right:left}
          </span>)}
        </div>)}
      </div>
      <Dial name="观察日期" n={day} min={1} max={5} set={observe} format={v=>'第 '+v+' 天'}/>
    </div>
    <div className="rul-dials">
      <Dial name="交书、交钥匙" n={hand} min={2} max={5} set={deliver} format={v=>'第 '+v+' 天'}/>
      <Dial name="房屋转移登记" n={entry} min={2} max={5} set={record} format={v=>'第 '+v+' 天'}/>
    </div>
    <Finding title={'第 '+day+' 天结束时，书归'+(book?'买':'卖')+'方，房归'+(house?'买':'卖')+'方'}>
      {book&&!house?'书已交付，买方取得书的所有权。买方也拿到钥匙，但登记簿还没变更。':
        !book&&house?'房屋转移已记入登记簿，交钥匙还在后面。书没交付，书的所有权也还没转移。':
        book?'交付和登记都办完了。书的所有权看交付，房屋所有权看转移登记。':
          '合同已经约束双方。交书和房屋转移登记都还没发生，所有权尚未变动。'}
      {entry===hand?'两件事恰好同日，可把其中一项往前或往后移。':book===house?'把观察日调到第 '+Math.min(hand,entry)+' 天，看看哪件事先发生。':''}
    </Finding>
    <div className="rul-bound">普通书籍和二手房买卖，出卖人有处分权。无特别约定或法定例外。登记日指转移记入登记簿的日期。</div>
  </>
}

type Pool=[number,number,number]
const poolNames=['死者个人','夫妻共有','配偶个人']
const transfers:[number,number][]=[[1,0],[1,2],[0,1],[2,1]]
const shortNames=['死者','共有','配偶']
function Estate(){
  const [[own,shared,partner],replace]=useState<Pool>([6,14,4])
  const [last,describe]=useState('')
  const before=[own,shared,partner],total=own+shared+partner
  const estate=own+shared/2,kept=partner+shared/2
  const colors=[blue,teal,gold]
  function move(from:number,to:number){
    if(before[from]<2)return
    const next:Pool=[own,shared,partner]
    next[from]-=2
    next[to]+=2
    const change=next[0]+next[1]/2-estate
    describe('2 万元由'+poolNames[from]+'改列为'+poolNames[to]+'，遗产'+(change>0?'增加':'减少')+Math.abs(change)+' 万元。')
    replace(next)
  }
  return <>
    <div className="rul-record">总存款 24 万元不变。假定核实了不同的财产归属，每次把 2 万元改列到另一栏，观察分界线。</div>
    <div className="rul-mat">
      <div className="rul-choices">
        {before.map((v,i)=><div className="rul-node" key={i}>
          <span className="rul-bound">{poolNames[i]}</span><b>{v} 万</b>
        </div>)}
      </div>
      <div className="rul-flow" role="img" aria-label={'虚线左边是遗产 '+estate+' 万元，右边是配偶原有的 '+kept+' 万元'}>
        {before.map((v,i)=><span key={i} data-empty={!v} style={{width:(v/total*100)+'%',background:colors[i]}}/>)}
        {estate>0&&kept>0&&<i style={{left:(estate/total*100)+'%'}}/>}
      </div>
      <Key items={poolNames.map((s,i)=>[colors[i],s])}/>
      <div className="rul-row"><b>遗产 {estate} 万</b><b>配偶原有 {kept} 万</b></div>
      <div className="rul-note">{shared?'虚线平分共有款。两边各占 '+shared+' ÷ 2 ＝ '+shared/2+' 万。':'现在没有共有款，各自的个人存款直接归入对应一边。'}</div>
    </div>
    <div className="rul-split" role="group" aria-label="假设其中两万元的归属不同">
      {transfers.map(([a,b])=><button type="button" key={a+'-'+b} disabled={!before[a]} onClick={()=>move(a,b)}>
        {shortNames[a]} → {shortNames[b]}
      </button>)}
    </div>
    <Finding title={'遗产为 '+own+' ＋ '+shared/2+' ＝ '+estate+' 万元'}>
      {last||'死者个人存款全额计入，夫妻共有款只计死者那一半。'}
      配偶原有 {partner} ＋ {shared/2} ＝ {kept} 万。两边合计 {estate} ＋ {kept} ＝ {total} 万。
    </Finding>
    <div className="rul-bound">仅比较存款归属的不同假设。夫妻无另行约定、无债务和其他财产争议。这里只划定遗产范围，配偶能继承多少还要另算。</div>
  </>
}

function Timing(){
  const [act,happen]=useState(4),[begin,start]=useState(5),[decision,decide]=useState(7)
  const [revision,revise]=useState(0)
  const oldFine=600,newFine=[300,900,0][revision]
  const inForce=act>=begin,revised=decision>=begin
  const applyNew=inForce||(revised&&newFine<oldFine)
  const fine=applyNew?newFine:oldFine
  const dates:[number,string][]=[[2,'新规公布'],[begin,'新规施行'],[act,'行为发生'],[decision,'作出决定']]
  dates.sort(([a],[b])=>a-b)
  const when=(n:number)=>'第 '+n+' 天'
  return <>
    <div className="rul-record">旧规只罚 600 元。第 2 天公布新规，把施行日移到行为前、行为与决定之间或决定后。</div>
    <Options name="新规内容" items={['罚 300 元','罚 900 元','不再违法']} n={revision} set={revise}/>
    <div className="rul-columns">
      <div className="rul-mat">
        <table className="rul-table">
          <caption>按日期重排，同日先看施行时间</caption>
          <thead><tr><th scope="col">日期</th><th scope="col">事件</th><th scope="col">当日有效</th></tr></thead>
          <tbody>{dates.map(([d,event])=><tr key={event} data-match={d>=begin}>
            <th scope="row">第 {d} 天</th><td>{event}</td><td>{d>=begin?'新规':'旧规'}</td>
          </tr>)}</tbody>
        </table>
      </div>
      <div className="rul-stack">
        <Dial name="施行日" n={begin} min={3} max={8} format={when} set={start}/>
        <Dial name="行为日" n={act} min={1} max={5} format={when} set={happen}/>
        <Dial name="决定日" n={decision} min={6} max={8} format={when} set={decide}/>
      </div>
    </div>
    <Finding title={'适用'+(applyNew?'新规':'旧规')+'，'+(fine?'罚 '+fine+' 元':'不再处罚')}>
      {inForce?'行为发生时新规已施行，直接查新规。此时无需比较哪一版处罚更轻。':
        !revised?'行为时旧规有效，作决定时新规还没施行。之前已经公布，尚不能按它处理。':
          newFine===0?'行为时旧规有效。作决定时新规已施行，且不再认定该行为违法。':
            newFine<oldFine?'行为时旧规有效。作决定时新规已施行，同一行为的罚款从 600 元减到 300 元，适用较轻的新规。':
              '行为时旧规有效。作决定时新规已经施行，但 900 元重于 600 元，仍按行为时的规定。'}
    </Finding>
    <div className="rul-bound">按行政处罚法第三十七条模拟单次行为。金额为虚构的固定罚款。施行日从当天开始生效，无过渡条款或其他特殊情形。</div>
  </>
}

const seats=[[4,1],[5,0],[6,2]]
function Library(){
  const [place,move]=useState(3),[reach,speak]=useState(3)
  const distance=(x:number,y:number)=>Math.abs(x-place)+Math.abs(y-1)
  const nearest=distance(4,1),partner=distance(0,1),heard=partner<=reach
  const count=seats.filter(([x,y])=>distance(x,y)<=reach).length
  const possible=partner<nearest
  return <>
    <div className="rul-record">让同伴听清，同时让三位读者都能安静阅读。用下方的座号移动发言人，再调声音传到几格。</div>
    <div className="rul-mat">
      <svg className="rul-plot" viewBox="0 0 308 169" role="img"
        aria-label={'同伴离发言人 '+partner+' 格，最近读者相距 '+nearest+' 格，'+count+' 名读者受影响'}>
        <text x="90" y="20" fontSize="19" fill={ink} textAnchor="middle">讨论区</text>
        <text x="239" y="20" fontSize="19" fill={ink} textAnchor="middle">安静区</text>
        <g transform="translate(7 33)">
          {seq(21).map(i=>{
            const x=i%7,y=Math.floor(i/7),inside=distance(x,y)<=reach
            const reader=seats.some(([a,b])=>a===x&&b===y),talker=place===x&&y===1,friend=x===0&&y===1
            const fill=talker?blue:reader&&inside?orange:friend&&inside?teal:ink
            const mark=talker?'讲':friend?'伴':reader?(inside?'扰':'读'):''
            return <g key={i} transform={'translate('+x*42+' '+y*42+')'}>
              <rect x="1" y="1" width="40" height="40" rx="7"
                fill={inside?(x<4?'#d8eaff':'#ffe6c8'):x<4?'#f1f6fc':'#e5f4ed'}
                stroke={inside?(x<4?'#75a3df':'#dc965a'):'none'}/>
              {mark?<g>
                <circle cx="21" cy="21" r="16" fill={fill}/>
                <text x="21" y="28" textAnchor="middle" fill="white" fontSize="20">{mark}</text>
              </g>:y===1&&x<4?<text x="21" y="28" textAnchor="middle" fontSize="19" fill="#426492">{x}</text>:
                <circle cx="21" cy="21" r="2" fill={inside?'#5282bf':'#bdcede'}/>}
            </g>
          })}
          <path d="M168 -4V130" stroke={ink} strokeWidth="2" strokeDasharray="4 4"/>
        </g>
      </svg>
      <Key items={[[blue,'讲 · 发言人'],[heard?teal:ink,'伴 · 同伴'],[ink,'读 · 阅读中'],[orange,'扰 · 受影响']]}/>
      <div className="rul-note">同伴相距 {partner} 格，最近的读者相距 {nearest} 格。声音传到蓝框和橙框内。</div>
    </div>
    <Options name="发言人的座位" items={['坐 1 号','坐 2 号','坐 3 号']} n={place-1} set={i=>move(i+1)}/>
    <Dial name="传声范围" n={reach} min={0} max={5} suffix=" 格" set={speak}/>
    <Finding title={(heard?'同伴听清了':'同伴听不清')+'，'+count+' 位读者受影响'} warn={!heard||count>0}>
      {!possible?'最近的读者和同伴一样近，或更近。只调音量难以兼顾，试着向同伴移近。':
        !heard?'安静下来了，可讨论也停了。试着让声音刚好够到同伴。':
          count?'最靠近的读者也听到了。能让声音到达同伴，刚好传不到这位读者吗？':
            '这次声音够到同伴，还没传到读者。把发言人移向分界线，看看原来的音量还能否兼顾两边。'}
    </Finding>
    <div className="rul-bound">课堂格子模型。距离按上下左右走的最少格数计算，范围内就能听到。实际影响还要向读者核实，并遵守场馆规定。</div>
  </>
}

const possibilities=[[true,true],[true,false],[false,true],[false,false]]
const known=(state:number,value:boolean)=>!state||(state===1)===value
const stateOf=(yes:boolean)=>yes?'是':'否'
function Logic(){
  const [reverse,flip]=useState(false),[final,enter]=useState(0),[signed,record]=useState(1)
  const from=reverse?'已报名':'进决赛',to=reverse?'进决赛':'已报名'
  const rows=possibilities.map(([a,b])=>{
    const valid=reverse?!b||a:!a||b
    const fits=known(final,a)&&known(signed,b)
    return {a,b,valid,fits,possible:valid&&fits}
  })
  const remaining=rows.filter(r=>r.possible)
  const facts=['未知','是','否']
  const outcome=(a:boolean,b:boolean)=>(a?'进了决赛':'没进决赛')+'，'+(b?'已报名':'没报名')
  const summary=remaining.length===1?'只剩一种可能，'+outcome(remaining[0].a,remaining[0].b):
    remaining.length?'还剩 '+remaining.length+' 种可能':'没有相容的记录'
  return <>
    <div className="rul-mat">
      <div className="rul-row">
        <div className="rul-stamp">{from}<ArrowRight aria-hidden="true" size={18}/>{to}</div>
        <button type="button" aria-pressed={reverse} onClick={()=>flip(!reverse)}>
          <ArrowLeftRight aria-hidden="true" size={15}/>{reverse?'恢复规则':'反向试'}
        </button>
      </div>
      <div className="rul-record">{reverse?'假设换成“凡报名就能进决赛”。':'原规则是“进决赛的人都报过名”。'}{from}是{to}的充分条件，{to}是{from}的必要条件。</div>
    </div>
    <div className="rul-logic">
      <div className="rul-stack"><div className="rul-tag">进决赛了吗</div>
        <Options items={facts} name="决赛记录" n={final} set={enter}/>
      </div>
      <div className="rul-stack"><div className="rul-tag">报过名吗</div>
        <Options items={facts} name="报名记录" n={signed} set={record}/>
      </div>
    </div>
    <div className="rul-mat">
      <table className="rul-table">
        <caption>把一个人的四种可能逐行核对</caption>
        <thead><tr><th scope="col">进决赛</th><th scope="col">已报名</th><th scope="col">核对结果</th></tr></thead>
        <tbody>{rows.map(({a,b,valid,possible},i)=><tr key={i} data-match={possible} data-omit={!valid}>
          <td>{stateOf(a)}</td><td>{stateOf(b)}</td><td>{!valid?'违反规则':possible?'保留':'与记录不符'}</td>
        </tr>)}</tbody>
      </table>
    </div>
    <Finding title={summary} warn={!remaining.length}>
      {!remaining.length?'已知两项刚好组成规则排除的情况。先核对记录与规则，不能从矛盾里随意选结论。':
        remaining.length===3?'规则只排除箭头左边成立、右边不成立的情况。把右边设为“是”，左边还剩几种可能？':
          remaining.length===2?((reverse?final:signed)===1?
            '箭头右边成立，左边可以成立也可以不成立。保留的两行给出了反推不成立的例子。':
            '箭头左边不成立时，右边两种情况都能保留。没有满足充分条件，也可能得到同一个结果。'):
            final&&signed?'两项已知且符合规则。把其中一项换成未知，检查能否从另一项把它推回来。':
              (reverse?signed:final)===1?'左边成立，规则要求右边也成立。反向试一次，比较保留的行数。':
                '右边不成立，若左边成立就会违反规则，所以左边也不成立。'}
    </Finding>
    <div className="rul-bound">只使用当前的一条规则。切换方向会改变规则，已有记录保持原样，便于找出反例。</div>
  </>
}

const supply=80,initial=120,months=6
function ledger(request:number){
  let level=initial
  return seq(months).map(()=>{
    const start=level,taken=Math.min(request,start+supply)
    level+=supply-taken
    return {start,taken,level,short:request-taken}
  })
}
function Commons(){
  const [own,ask]=useState(35),[each,askOthers]=useState(25),[cap,limit]=useState(20),[month,select]=useState(5)
  const open=own+3*each,ruled=Math.min(own,cap)+3*Math.min(each,cap)
  const tracks=[ledger(open),ledger(ruled)]
  const [raw,capped]=tracks.map(rows=>rows[month-1])
  const levels=tracks.map(rows=>[initial,...rows.map(r=>r.level)])
  const max=Math.max(160,Math.ceil(Math.max(...levels.flat())/40)*40)
  const x=(i:number)=>40+i*43,y=(v:number)=>140-116*v/max
  const shortage=tracks[1].findIndex(r=>r.short>0)
  return <>
    <div className="rul-record">四组共用一池水，起初 120 桶，每月先补 80 桶。试着只增加甲组的用量，再看统一限额能保住多少水。</div>
    <div className="rul-analysis">
      <div className="rul-chart">
        <Key items={[[orange,'不限量 · 圆点'],[teal,'执行限额 · 方点']]}/>
        <svg className="rul-plot" viewBox="0 0 316 181" role="img"
          aria-label={'月末余水。不限量时为 '+levels[0].slice(1).join('、')+' 桶。执行限额时为 '+levels[1].slice(1).join('、')+' 桶'}>
          <rect x={x(month)-13} y="13" width="26" height="136" fill="#eaf2ff" rx="7"/>
          {[0,max/2,max].map(v=><g key={v}>
            <text fontSize="17" x="33" y={y(v)+6} textAnchor="end" fill={ink}>{v}</text>
            <path d={'M39 '+y(v)+'H305'} stroke={faint} strokeWidth="1.5"/>
          </g>)}
          {seq(months+1).map(i=><text key={i} x={x(i)} y="169" textAnchor="middle"
            fontSize="18" fill={i===month?blue:ink}>{i||'初'}</text>)}
          {levels.map((points,i)=><g key={i}>
            <polyline fill="none" strokeWidth={i?3:4} stroke={i?teal:orange} strokeDasharray={i?'7 4':undefined}
              points={points.map((v,j)=>x(j)+','+y(v)).join(' ')}/>
            {points.map((v,j)=>i?<rect key={j} x={x(j)-4} y={y(v)-4} width="8" height="8" fill={teal} stroke="white"/>:
              <circle key={j} cx={x(j)} cy={y(v)} r="6.4" fill="white" stroke={orange} strokeWidth="2.7"/>)}
          </g>)}
        </svg>
        <div className="rul-bound">余水桶数 · 期初至第 6 月末</div>
      </div>
      <div className="rul-dials">
        <Dial name="甲每月想取" n={own} min={10} max={50} step={5} suffix=" 桶" set={ask}/>
        <Dial name="乙丙丁每组想取" n={each} min={10} max={40} step={5} suffix=" 桶" set={askOthers}/>
        <Dial name="每组月限额" n={cap} min={10} max={40} step={5} suffix=" 桶" set={limit}/>
        <Dial name="查看账目" n={month} min={1} max={months} format={n=>'第 '+n+' 月'} set={select}/>
      </div>
      <table className="rul-table">
        <caption>第 {month} 月的账 · 单位为桶</caption>
        <thead><tr><th scope="col">方案</th><th scope="col">月初</th><th scope="col">补给</th><th scope="col">实取</th><th scope="col">月末</th></tr></thead>
        <tbody>{[raw,capped].map((r,i)=><tr key={i} data-match={i===1}>
          <th scope="row">{i?'限额':'不限量'}</th><td>{r.start}</td><td>80</td><td>{r.taken}</td><td>{r.level}</td>
        </tr>)}</tbody>
      </table>
      <div className="rul-note">
        不限量时共想取 {own} ＋ 3 × {each} ＝ {open} 桶。限额下每组先取计划与限额中的较小值，共申请 {Math.min(own,cap)} ＋ 3 × {Math.min(each,cap)} ＝ {ruled} 桶。
      </div>
    </div>
    <Finding title={'限额下余水 '+capped.start+' ＋ 80 − '+capped.taken+' ＝ '+capped.level+' 桶'} warn={ruled>supply}>
      {raw.short?'不限量时，本月申请超过可用水量 '+raw.short+' 桶，只能取到 '+raw.taken+' 桶。':''}
      {capped.short?'即使执行限额，本月仍缺 '+capped.short+' 桶。':''}
      {ruled>supply?'限额下每月申请仍比补给多 '+(ruled-supply)+' 桶。'+(shortage<0?'六个月内即使够取，水量也在下降。':'从第 '+(shortage+1)+' 月起无法足额供应。'):
        ruled===supply?'每月申请量等于补给量，水量保持在 120 桶。':'每月补给比限额下的申请量多 '+(supply-ruled)+' 桶，余水逐月增加。'}
      {open===ruled?'两条线重合，当前限额没有减少申请量。':''}
    </Finding>
    <div className="rul-bound">假设各组每月计划不变、限额能执行。水量不足就取完，存量不为负，不考虑池容量、损耗和缺水时的组间分配。</div>
  </>
}

function Trends(){
  const [early,change]=useState(22),[a,setA]=useState(12),[b,setB]=useState(13)
  const priorA=early-20,priorB=20-18
  const same=priorA===priorB,shortA=20-a,shortB=18-b,estimate=20-shortB,gap=shortA-shortB
  const x=(i:number)=>48+i*104,y=(v:number)=>146-4.2*v
  const curves=[[early,20,a],[20,18,b]]
  return <>
    <div className="rul-record">甲馆增座，乙馆未增。若甲馆没有试点，也会像乙馆那样变化吗？改动最早一次记录，观察试点前的两条线。</div>
    <div className="rul-analysis">
      <div className="rul-chart">
        <Key items={[[blue,'甲馆 · 圆点'],[teal,'乙馆 · 方点'],[orange,'甲未试点的推算',true]]}/>
        <svg className="rul-plot" viewBox="0 0 310 184" role="img"
          aria-label={'等候分钟数。甲馆 '+curves[0].join('、')+'。乙馆 '+curves[1].join('、')+'。甲馆未试点的假设值 '+estimate}>
          <rect x="202" y="12" width="97" height="139" rx="7" fill="#f0f5fd"/>
          {[0,10,20,30].map(v=><g key={v}>
            <text x="30" y={y(v)+6} fill={ink} fontSize="17" textAnchor="end">{v}</text>
            <path d={'M36 '+y(v)+'H300'} stroke={faint} strokeWidth="1.5"/>
          </g>)}
          {['两周前','一周前','试点后'].map((t,i)=><text key={t} x={x(i)} y="174" fill={ink} fontSize="18" textAnchor="middle">{t}</text>)}
          {curves.map((values,i)=><g key={i}>
            <polyline points={values.map((v,j)=>x(j)+','+y(v)).join(' ')} stroke={i?teal:blue} strokeWidth="3" fill="none"/>
            {values.map((v,j)=>i?<rect key={j} x={x(j)-4} y={y(v)-4} width="8" height="8" stroke="white" fill={teal}/>:
              <circle key={j} cx={x(j)} cy={y(v)} r="4.8" stroke={blue} fill="white" strokeWidth="2.4"/>)}
          </g>)}
          <path d={'M'+x(1)+' '+y(20)+'L'+x(2)+' '+y(estimate)} fill="none" stroke={orange} strokeWidth="3" strokeDasharray="8 6"/>
          <path d={'M250 '+(y(estimate)-6)+'L262 '+(y(estimate)+6)+'M262 '+(y(estimate)-6)+'L250 '+(y(estimate)+6)}
            fill="none" stroke={orange} strokeWidth="2.8"/>
          {gap!==0&&<path d={'M271 '+y(a)+'h9V'+y(estimate)+'h-9'} fill="none" stroke={orange} strokeWidth="2.4"/>}
        </svg>
      </div>
      <div className="rul-dials">
        <Dial name="甲馆两周前" n={early} min={14} max={28} suffix=" 分" set={change}/>
        <Dial name="甲馆试点后" n={a} min={6} max={26} suffix=" 分" set={setA}/>
        <Dial name="乙馆试点同期" n={b} min={6} max={26} suffix=" 分" set={setB}/>
      </div>
      <table className="rul-table">
        <caption>同一时段的平均等候分钟数</caption>
        <thead><tr><th scope="col">馆别</th><th scope="col">两周前</th><th scope="col">一周前</th><th scope="col">试点后</th></tr></thead>
        <tbody>{curves.map((line,i)=><tr key={i}>
          <th scope="row">{i?'乙':'甲'}</th>{line.map((v,j)=><td key={j}>{v}</td>)}
        </tr>)}</tbody>
      </table>
      <div className="rul-note">
        缩短量按前值减后值算。甲为 20 − {a} ＝ {minutes(shortA)} 分，乙为 18 − {b} ＝ {minutes(shortB)} 分。
        {shortA<0||shortB<0?'负数表示等得更久。':''}两者相差 {amount(shortA)} − {amount(shortB)} ＝ {minutes(gap)} 分。
        若甲也随乙变化，预计要等 20 − {amount(shortB)} ＝ {estimate} 分，实际等了 {a} 分。
      </div>
    </div>
    <Finding title={gap?'甲比推算值'+(gap>0?'少':'多')+'等 '+Math.abs(gap)+' 分钟':'甲和推算值相同'} warn={!same}>
      试点前，甲的等候时间变化为 {delta(-priorA)} 分，乙为 {delta(-priorB)} 分。
      {same?'两馆此前这段变化相同，提供了一条可比线索。还要核查更早走势和同期是否另有调整。':
        '两馆此前的走势已经不同。即使缩短量的差没变，也得重新考虑用乙馆来推算的理由。'}
    </Finding>
    <div className="rul-bound">三周记录均为虚构。虚线按“若未试点，两馆同期变化量相同”推算，还需排查读者转馆等影响。图上差值本身不能证实因果。</div>
  </>
}

export const activities={
  'law-privacy':activity('删去姓名，还能对上人吗？',Privacy),
  'law-delivery':activity('让房主先换人，钥匙后交接',Delivery),
  'law-estate':activity('总额一样，遗产会变吗？',Estate),
  'law-time':activity('新规已经公布，该用哪一版？',Timing),
  'politics-duties':activity('讨论和安静阅读如何共存？',Library),
  'politics-logic':activity('给推理找一个反例',Logic),
  'politics-commons':activity('限额能否让水量不再下降？',Commons),
  'politics-causality':activity('两馆少等的时间差在哪儿？',Trends),
}
