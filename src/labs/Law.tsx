import {useId, useRef, useState, type ComponentType} from 'react'
import './law.css'

type Row = [label:string, record:string, answer:0|1|2, why:string]
type Case = {
  title:string
  brief:string
  choices:[string,string,string]
  rows:[Row,Row,Row,Row]
  finding:string
  follow:[change:string, options:[string,string], answer:0|1, why:string]
}

const mandate:Case['choices'] = ['相符','不符','待查']
const authorizations:Case[] = [
  {
    title:'采购纸张',
    brief:'松风公司授权林川以公司名义采购复印纸。期限为 6 月 1 日至 30 日，含首尾两日。单笔合同总价不得超过 720 元。以下均为同年记录。',
    choices:mandate,
    rows:[
      ['签约名义','林川代表松风公司签字。',0,'受托人是林川，合同中的买方是松风公司。'],
      ['采购事项','合同标的是 18 箱复印纸。',0,'复印纸在指定采购范围内。'],
      ['金额上限','每箱 40 元，合同无其他费用。',0,'18 × 40 等于 720 元。“不得超过”包括等于上限。'],
      ['签约期限','签约日为 6 月 30 日。',0,'委托书写明包含最后一天。'],
    ],
    finding:'四项都落在这份书面授权范围内。金额和日期恰好都在边界上。',
    follow:['若合同另列 40 元运费并计入总价，金额一栏怎么改？',['仍在限额内','超出 40 元'],1,'限额看整笔合同总价。纸款 720 元加上运费，合计 760 元。'],
  },
  {
    title:'租借设备',
    brief:'青杉公司授权许宁在 5 月内以公司名义租用投影仪，合同总价至多 1,500 元。下列记录与委托书属于同一年。',
    choices:mandate,
    rows:[
      ['签约名义','许宁以青杉公司名义签约。',0,'签约人和代表的公司都对得上。'],
      ['交易事项','约定付清后取得投影仪所有权，合同为买卖合同。',1,'授权只写租用。买下同一型号的设备也改变了交易事项。'],
      ['金额上限','合同总价 1,450 元。',0,'单看金额低于上限。事项和期限仍须单独核对。'],
      ['签约期限','5 月 28 日询价，6 月 1 日签约。',1,'本题核对签约日，询价在期限内不能把签约日提前。'],
    ],
    finding:'代表的公司和价款均相符，买卖事项与签约日期超出原授权。仅凭这张表还不能确定合同的最终效力。',
    follow:['公司后来书面确认接受这份买卖合同。应怎样整理这份新材料？',['另列为事后追认材料','改写原授权为允许购买'],0,'事后追认可影响行为对公司的效力，应核实确认主体、内容和时间。原委托书在签约时的范围仍照原文记录。'],
  },
  {
    title:'印制图册',
    brief:'石桥公司授权程雨在 9 月以公司名义订印图册，最多 50 本。现有一份不完整的合同扫描件，先判断看得见的部分。',
    choices:mandate,
    rows:[
      ['签约名义','能辨认程雨的签名，委托印制方名称被裁掉。',2,'签名能提示谁在签字。还要查合同抬头或签署栏，确认代表谁。'],
      ['印制事项','正文写明印制产品图册。',0,'印制图册属于授权列出的事项。'],
      ['数量上限','交付清单列明共 55 本。',1,'55 本比上限多 5 本。数量已有明确记录。'],
      ['签约期限','扫描件只见 9 月 25 日交货，签约日期一栏缺失。',2,'交货和签约是两个时间点。签约日期缺失时须查原件。'],
    ],
    finding:'数量已知超限，签约名义和签约日都缺材料。不要把看不见的内容填成确定事实。',
    follow:['补到完整的签署页，显示程雨代表石桥公司于 9 月 2 日签约。哪一项仍不相符？',['签约期限','印制数量'],1,'签署页补齐了名义和日期，却没有改变合同中的 55 本。还要另查有无追加授权等事实。'],
  },
]

const evidence:Case[] = [
  {
    title:'清点画册',
    brief:'订单 D17。先确认双方约定买几本，再查买方这次实际清点收到几本。逐份判断它直接记下了哪件事。',
    choices:['约定数量','实收数量','均未记录'],
    rows:[
      ['结算凭证','D17 已付 360 元，未列单价和件数。',2,'付款金额单独不能还原订购数，也没有记录实收数量。'],
      ['订单确认页','买卖双方确认 D17 订购画册 18 本。',0,'双方确认的订购数量属于约定内容。'],
      ['当面清点单','买卖双方在 D17 清点单上确认本次实收画册 16 本。',1,'清点单直接对应这一批实收的 16 本。'],
      ['另一张签收单','订单 D71，签收画册 18 本。',2,'订单号是 D71，不能把另一笔交易并入 D17。'],
    ],
    finding:'D17 约定 18 本，本次清点 16 本，差 2 本。是否另有分批交付约定，还须查合同。',
    follow:['另找到 D17 的补寄单，显示已寄出 2 本。现在能否确认全部收齐？',['仍缺补寄件的收货记录','已经确认全部收齐'],0,'寄出记录能说明发货。确认收齐还要核对补寄件是否由买方收到、实际数量是多少。'],
  },
  {
    title:'核对交期',
    brief:'订单 K08。双方约定最迟哪天由买方签收？买方实际哪天签收？分别寻找能直接回答这两问的记录。',
    choices:['约定期限','实际签收','均未记录'],
    rows:[
      ['物流扫描','K08 于 9 月 5 日到达中转站。',2,'到达中转站只说明运输进度，不能当成买方签收。'],
      ['买方留言','买方单独留言“最好 9 月 3 日送到”，未见卖方回复。',2,'一方希望的日期还不能当成双方确认的期限。'],
      ['合同交付条款','双方签署的 K08 合同写明，买方最迟应于 9 月 6 日签收。',0,'合同条款明确了双方约定的签收期限。'],
      ['发货单','卖方 9 月 4 日发出 K08 包裹。',2,'发货日不等于签收日，单据也未记载约定期限。'],
    ],
    finding:'现有材料可以定位到 9 月 6 日的期限。实际签收日尚缺直接记录，所以还不能比较两者。',
    follow:['补到同年 9 月 7 日买方签署的 K08 收货回执。哪句话有材料支持？',['责任全部由卖方承担','签收日晚于约定期限一天'],1,'两个日期相差一天。迟延原因、是否变更约定以及责任归属仍要分别核实。'],
  },
  {
    title:'查验退款',
    brief:'订单 R26。分别核对商家明确同意退多少钱，以及这笔退款实际到账多少。金额相同也要确认记录的主体和状态。',
    choices:['商家同意','退款到账','均未记录'],
    rows:[
      ['买方账户明细','R26 原路退款入账 80 元，交易状态为已到账。',1,'账户记录直接对应买方收到的 80 元。'],
      ['退货申请','买方提交申请，希望退回 100 元。',2,'买方提出的金额不代表商家的答复，也不能当作到账金额。'],
      ['商家回复','R26 完整对话中商家写“同意退回 80 元”。',0,'商家的明确回复能说明承诺金额。实际到账要另看收款记录。'],
      ['其他订单','R62 的退款记录显示已到账 100 元。',2,'R62 和 R26 是不同订单，不能交叉使用到账记录。'],
    ],
    finding:'R26 的商家答复和买方账户都指向 80 元。买方最初申请的金额与这两个数字有区别。',
    follow:['如果账户明细只显示“处理中”，其余材料不变，哪项结论需要撤回？',['商家同意退 80 元','买方已收到 80 元'],1,'处理中的退款仍可能尚未完成。商家表示同意的对话记录没有因此改变。'],
  },
]

type Attempt = {picks:(number|null)[], follow:number|null}
const fresh = ():Attempt => ({picks:[null,null,null,null], follow:null})
const matches = (item:Case, attempt:Attempt) => item.rows.every((row,i)=>row[2]===attempt.picks[i])

function Choices({label, options, value, onPick, explanation}:{
  label:string, options:string[], value:number|null, onPick:(i:number)=>void, explanation?:string
}){
  const name=useId()
  return <div className="law-options" role="radiogroup" aria-label={label}>
    {options.map((option,i)=><label key={option}>
      <input type="radio" name={name} checked={value===i} aria-describedby={explanation} onChange={()=>onPick(i)}/>
      <span>{option}</span>
    </label>)}
  </div>
}

function Casebook({cases,heading,instructions,scope}:{
  cases:Case[], heading:string, instructions:string, scope:string
}){
  const [index,open]=useState(0)
  const [attempts,save]=useState(()=>cases.map(fresh))
  const tabs=useRef<(HTMLButtonElement|null)[]>([])
  const group=useId()
  function returnToCase(next:number){
    open(next)
    const tab=tabs.current[next]
    tab?.focus({preventScroll:true})
    tab?.scrollIntoView({block:'nearest'})
  }
  const item=cases[index]
  const attempt=attempts[index]
  const update=(next:Attempt)=>save(old=>old.map((a,i)=>i===index?next:a))
  const completed=cases.map((entry,i)=>matches(entry,attempts[i]) && attempts[i].follow===entry.follow[2])
  const answered=attempt.picks.filter(v=>v!==null).length
  const checked=answered===item.rows.length
  const right=matches(item,attempt)
  const wrong=item.rows.filter((row,i)=>row[2]!==attempt.picks[i]).map(row=>row[0])
  const [change,options,answer,why]=item.follow
  return <div className="law-lab">
    <div className="law-head">
      <strong>{heading}</strong><span>完成 {completed.filter(Boolean).length} / {cases.length}</span>
    </div>
    <div className="law-cases" role="group" aria-label="选择模拟案例">
      {cases.map((entry,i)=><button type="button" key={entry.title} ref={button=>{tabs.current[i]=button}} aria-pressed={index===i}
        aria-label={entry.title+(completed[i]?'，已完成':'')} onClick={()=>open(i)}>
        {completed[i]&&<span aria-hidden="true">✓ </span>}{entry.title}
      </button>)}
    </div>
    <p className="law-brief" aria-live="polite">{item.brief}</p>
    <p className="law-instruction">{instructions}</p>
    <div className="law-list">
      {item.rows.map(([label,text,expected,reason],i)=>{
        const picked=attempt.picks[i]
        const ok=picked===expected
        return <div className="law-row" key={index+'-'+i}>
          <div><strong>{label}</strong><span>{text}</span></div>
          <Choices label={label+'。'+text} options={item.choices} value={picked}
            explanation={checked?group+'-'+i:undefined} onPick={pick=>
            update({picks:attempt.picks.map((v,j)=>j===i?pick:v),follow:null})}/>
          {checked&&<div className="law-reason" id={group+'-'+i} data-ok={ok}>
            <b>{ok?'判断正确':'再核对'}</b>{reason}
          </div>}
        </div>
      })}
    </div>
    <div role="status" aria-atomic="true">
      <p className="law-summary" data-state={!checked?'ready':right?'good':'retry'}>
        {!checked?'已判断 '+answered+' / 4 项。选齐后显示理由，还可以改选。'
          :right?item.finding:'请再看'+wrong.map(t=>'「'+t+'」').join('、')+'。对照各行理由改选。'}
      </p>
    </div>
    {right&&<div className="law-change">
      <strong>换一个条件</strong>
      <div>{change}</div>
      <Choices label={change} options={options} value={attempt.follow} onPick={follow=>update({...attempt,follow})}/>
      <div role="status" aria-atomic="true">
        {attempt.follow!==null&&<p className="law-summary" data-state={completed[index]?'good':'retry'}>
          <b>{attempt.follow===answer?'本案完成。':'再试一次。'}</b>{why}
        </p>}
      </div>
    </div>}
    <div className="law-actions">
      <button className="plain-link" type="button" onClick={()=>{update(fresh());returnToCase(index)}}>重做本案</button>
      <button className="btn outline" type="button" onClick={()=>returnToCase((index+1)%cases.length)}>下一案</button>
    </div>
    <p className="law-scope">{scope}</p>
  </div>
}

function Agency(){
  return <Casebook cases={authorizations} heading="模拟委托书核对"
    instructions="逐项与原委托书对照。明确超出选“不符”，记录不够选“待查”。"
    scope="中国内地模拟案例。依据民法典第 162、165、171、172 条，只比较原授权与签约事实。判断实际效力还须核实其他授权、追认及相对人有无理由相信代理权存在。"/>
}
function Evidence(){
  return <Casebook cases={evidence} heading="模拟订单证据核对"
    instructions="按本单的两个问题归类。材料不能直接回答任一问题时，选“均未记录”。"
    scope="中国内地模拟案例。参照民事诉讼法第 66、67、71 条，只练习材料与待证事实的对应。实际认定事实还须核验原始来源、完整性并依法审查证据。"/>
}

export const activities:Record<string,ComponentType>={
  'law-agency': Agency,
  'law-evidence': Evidence,
}
