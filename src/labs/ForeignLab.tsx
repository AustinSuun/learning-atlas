import {useState, type ReactNode} from 'react'
import {ArrowLeftRight, RefreshCw, BookmarkPlus} from 'lucide-react'
import './foreignLab.css'

const sequence=(n:number)=>Array.from({length:n},(_,i)=>i)
const initial=(s:string)=>s.charAt(0).toUpperCase()+s.slice(1)

function Deck({title,count,children}:{title:string,count:number,children:(scene:number)=>ReactNode}){
  const [scene,set]=useState(0)
  return <div className="flab">
    <div className="flab-head"><strong>{title}</strong>
      <button type="button" onClick={()=>set((scene+1)%count)}><RefreshCw size={16} aria-hidden/>换情境 {scene+1}/{count}</button>
    </div>
    <div key={scene} className="flab-stack">{children(scene)}</div>
  </div>
}
function Note({children,state='info'}:{children:ReactNode,state?:'info'|'good'|'warn'}){
  return <div role="status" aria-atomic="true" className="flab-note" data-state={state}>{children}</div>
}
function Tune({label,value,onSet,min=0,max=100,read=String}:{label:string,value:number,onSet:(v:number)=>void,min?:number,max?:number,read?:(v:number)=>string}){
  return <label className="flab-tune">{label}
    <input type="range" aria-label={label} min={min} max={max} value={value} aria-valuetext={read(value)} onChange={e=>onSet(Number(e.target.value))}/>
    <b>{read(value)}</b>
  </label>
}
function Switches({label,items,value,onSet,lang}:{label:string,items:string[],value:number,onSet:(n:number)=>void,lang?:string}){
  return <div role="group" aria-label={label} className="flab-flex">
    {items.map((item,i)=><button type="button" key={item} lang={lang} aria-pressed={value===i} onClick={()=>{if(value!==i)onSet(i)}}>{item}</button>)}
  </div>
}
function Face({i}:{i:number}){
  const skin=['#ffce9b','#b8744e','#ffe0bd','#df956b'][i]
  return <svg className="flab-face" viewBox="0 0 44 46" aria-hidden="true">
    <path d="M4 46Q5 34 22 34Q39 34 40 46Z" fill={['#308577','#4264c8','#bd6032','#764fa4'][i]}/>
    {i===1&&<circle cx="30" cy="9" r="9" fill="#382c35"/>}
    <ellipse cx="22" cy="19" rx="17" ry="17" fill="#433441"/>
    <rect x="8" y="10" width="28" height="27" rx="13" fill={skin}/>
    <path d={i%2?'M7 19Q7 2 24 5Q38 4 37 21Q28 20 22 12Q19 18 7 19Z':'M7 18Q8 1 25 4Q37 5 37 17L30 13L28 16L24 12L22 16L15 13Z'} fill="#433441"/>
    <g fill="#322533"><circle cx="16" cy="23" r="1.65"/><circle cx="28" cy="23" r="1.65"/></g>
    <path d="M19 29q3 3 6 0" stroke="#723925" strokeWidth="1.6" strokeLinecap="round" fill="none"/>
    {i===2&&<g fill="none" stroke="#245483" strokeWidth="1.4"><circle cx="16" cy="23" r="5"/><circle cx="28" cy="23" r="5"/><path d="M21 23h2"/></g>}
  </svg>
}

const moments=[
  {who:'We',be:'were',action:'eating',event:'the bell rang',name:'吃饭',cue:'铃响'},
  {who:'Ning',be:'was',action:'reading',event:'the bus arrived',name:'读书',cue:'车到'},
  {who:'I',be:'was',action:'drawing',event:'the lights went out',name:'画画',cue:'灯灭'},
]
type Frame={start:number,end:number,point:number}
const clock=(v:number)=>'8:'+String(v).padStart(2,'0')
const position=({start,end,point}:Frame)=>point<start?0:point===start?1:point<end?2:point===end?3:4
function PastFrame({scene}:{scene:number}){
  const [frame,move]=useState<Frame>({start:8,end:22,point:15})
  const [saved,hold]=useState<Frame>()
  const {start,end,point}=frame
  const {who,be,action,event,name,cue}=moments[scene]
  const relation=position(frame)
  const x=(minute:number)=>15+minute*6.4
  function sentence(f:Frame){
    const at=position(f)
    const verb=['started','started',be,'stopped','stopped'][at]
    const join=['after','when','when','when','before'][at]
    return <span lang="en">{who} <span className="flab-blue">{verb} {action}</span> <span className="flab-gold">{join}</span> {event}.</span>
  }
  const result=[
    cue+'时还没开始'+name+'。把起点往前调，直到它与竖线重合。',
    name+'的起点正好碰上'+cue+'。started 交代起点。让'+cue+'晚一分钟，再看动词。',
    cue+'时已经开始，仍在继续。'+be+' '+action+' 单凭这一句不能确定起止时刻。',
    cue+'时刚好停下。stopped 强调停止，不保证任务已完成。',
    cue+'前已经停下。把'+cue+'的时刻往回调，看看经过终点时句子怎样变。'
  ][relation]
  return <>
    <div>{name}用一段线表示。拖动{cue}的时刻，看它落在这段线的哪里。</div>
    <div className="flab-split">
      <div className="flab-stack">
        <svg className="flab-art" viewBox="0 0 222 102" role="img" aria-label={name+'从'+clock(start)+'到'+clock(end)+'，'+clock(point)+cue}>
          <rect width="222" height="102" fill="#e9f2ff"/>
          <path d="M15 70H207" stroke="#8da8ca" strokeWidth="1.5"/>
          {sequence(31).map(i=><path key={i} d={'M'+x(i)+' 70v'+(i%5===0?7:3)} stroke="#7697bd"/>)}
          <rect x={x(start)} y="43" width={x(end)-x(start)} height="14" rx="3" fill="#3866cc"/>
          {[start,end].map(n=><path key={n} d={'M'+x(n)+' 39v23'} stroke="#21498b" strokeWidth="2"/>)}
          <path d={'M'+x(point)+' 26V72'} stroke="#a9550f" strokeWidth="2" strokeDasharray="4 2"/>
          <circle cx={x(point)} cy="50" r="5.5" stroke="white" strokeWidth="2" fill="#c46513"/>
          <g textAnchor="middle" fontSize="12" fill="#314e75">
            <text x={Math.min(175,Math.max(47,x(point)))} y="19" fill="#91430e" fontWeight="650">{cue} {clock(point)}</text>
            {[0,15,30].map(n=><text key={n} x={Math.min(201,Math.max(21,x(n)))} y="94">{clock(n)}</text>)}
          </g>
        </svg>
        <div className="flab-tools">
          <Tune label={cue} value={point} max={30} read={clock} onSet={v=>move({...frame,point:v})}/>
          <Tune label={name+'开始'} value={start} max={end-1} read={clock} onSet={v=>move({...frame,start:v})}/>
          <Tune label={name+'停止'} value={end} min={start+1} max={30} read={clock} onSet={v=>move({...frame,end:v})}/>
        </div>
      </div>
      <div className="flab-stack">
        <div className="flab-card">
          <div className="flab-label">现在的记录</div><div className="flab-say">{sentence(frame)}</div>
          <button type="button" onClick={()=>hold({...frame})}><BookmarkPlus size={17} aria-hidden/>{saved?'更新对照':'留下这句作对照'}</button>
        </div>
        {saved&&<div className="flab-plate">
          <div className="flab-label">对照 · {clock(saved.start)}–{clock(saved.end)}，{cue} {clock(saved.point)}</div>
          {sentence(saved)}
        </div>}
      </div>
    </div>
    <Note>{result}{saved&&position(saved)===relation&&(start!==saved.start||end!==saved.end||point!==saved.point)?' 时刻变了，两者的位置关系没变，所以句子也没变。':''}</Note>
  </>
}
function Past(){return <Deck title="把一刻放进一段时间" count={moments.length}>{i=><PastFrame scene={i}/>}</Deck>}

const teams=[
  {group:'students',fact:'submitted the form',claim:'could enter',who:'同学',yes:'已交',no:'未交',meaning:'交了表',outcome:'获准进入'},
  {group:'runners',fact:'trained here',claim:'won medals',who:'跑者',yes:'练过',no:'没练',meaning:'在这里训练过',outcome:'获奖'},
  {group:'guests',fact:'wore blue',claim:'joined us',who:'客人',yes:'蓝衣',no:'别色',meaning:'穿了蓝衣',outcome:'加入我们'},
]
const names=['Amy','Ben','Lin','Jo']
function Team({scene}:{scene:number}){
  const [facts,edit]=useState([true,false,true,false])
  const [commas,punctuate]=useState(false)
  const [omit,fold]=useState(false)
  const data=teams[scene]
  const coverage=facts.map(v=>v||commas||omit)
  const missing=names.filter((_,i)=>!facts[i])
  const none=missing.length===names.length
  const all=!missing.length
  const one=missing.length===names.length-1
  const conflicts=!omit&&commas&&!all
  const detail=omit?
    (commas?'原来有逗号，删去补充后仍指这四人。':'原来没有逗号，删去限定就改成了前文这整组。'+(all?'本次恰好都是同一批人。':''))+' 现在句子没再提谁'+data.meaning+'。':
    conflicts?'整组都被说成'+data.meaning+'，但记录里 '+missing.join('、')+' 不符合。句子与记录冲突。':
    commas?'整组都符合，逗号内是四人共有的补充信息。删去它，主句仍指四人。':
    none?'没有人符合限定。按这份名单，找不到这句话所指的人。不能据此断言四人都没有'+data.outcome+'。':
    one?'筛完只剩 '+names[facts.indexOf(true)]+'。原句用的是复数 '+data.group+'，与这份名单还不完全相符。再让一人符合条件试试。':
    all?'筛选后恰好留下全部四人。改一个人的记录，再看范围。':
    '主句只说到符合条件的人。'+missing.join('、')+' 是否'+data.outcome+'，这句话没有交代。'
  return <>
    <div>前文只提到这四位{data.who}。点头像改记录，再给 who 从句加上或去掉一对逗号。</div>
    <div className="flab-split">
      <div className="flab-stack">
        <div className="flab-label">记录 · 谁{data.meaning}？</div>
        <div className="flab-people">{names.map((n,i)=>
          <button type="button" key={n} aria-label={n+'，'+(facts[i]?data.yes:data.no)+'，切换记录'} aria-pressed={facts[i]} onClick={()=>edit(facts.map((f,j)=>i===j?!f:f))}>
            <Face i={i}/>{n}<span>{facts[i]?data.yes:data.no}</span>
          </button>)}</div>
        <div className="flab-card">
          <div className="flab-label">主句说谁{data.outcome}？</div>
          <div className="flab-row" aria-hidden="true">{names.map((n,i)=><span key={n} className="flab-badge" data-hit={coverage[i]}>{n}</span>)}</div>
          <div className="flab-dim flab-center">{coverage.every(Boolean)?'提到全部四人':coverage.some(Boolean)?'提到 '+names.filter((_,i)=>coverage[i]).join('、'):'没有符合的人'}</div>
        </div>
      </div>
      <div className="flab-stack">
        <div className="flab-card">
          <div className="flab-label">{omit?'暂时删去从句':commas?'整组 + 补充':'按条件筛选'}</div>
          <div className="flab-say" lang="en">The {data.group}{!omit&&<span className={commas?'flab-gold':'flab-blue'}>{commas?', ': ' '}who {data.fact}{commas?',':''}</span>} {data.claim}.</div>
        </div>
        <div className="flab-pair">
          <button type="button" onClick={()=>{punctuate(!commas);fold(false)}}>{commas?'去掉逗号':'加上逗号'}</button>
          <button type="button" onClick={()=>fold(!omit)}>{omit?'放回从句':'移走从句'}</button>
        </div>
      </div>
    </div>
    <Note state={conflicts||(!omit&&(none||one))?'warn':'info'}>{detail}</Note>
  </>
}
function Commas(){return <Deck title="谁在句子的范围里？" count={teams.length}>{i=><Team scene={i}/>}</Deck>}

const reports=[
  {topic:'completion rate',name:'完成率',values:[30,36]},
  {topic:'share',name:'占比',values:[50,40]},
  {topic:'response rate',name:'回复率',values:[20,25]},
]
const pct=(v:number)=>v+'%'
function Report({scene}:{scene:number}){
  const {topic,name,values}=reports[scene]
  const [[from,to],change]=useState(values)
  const delta=to-from
  const diff=Math.abs(delta)
  const word=delta>0?'rose':'fell'
  const quantity=diff+' percentage point'+(diff===1?'':'s')
  const rounded=from?Math.round(diff*1000/from)/10:0
  const approx=!!from&&(diff*1000)%from!==0
  const shift=from<=90&&to<=90?10:from>=10&&to>=10?-10:0
  const collision=from>0&&diff*100===from*to&&diff>0
  return <>
    <div>调节{name}，把两条柱子的末端对齐比较。橙色区间量出它们相差多少。</div>
    <div className="flab-split">
      <div className="flab-stack">
        <div className="flab-card">
          <div className="flab-scale" role="img" aria-label={'起点'+from+'%，终点'+to+'%，相差'+diff+'个百分点'}>
            <div className="flab-label"><span>起点 {from}%</span><span>终点 {to}%</span><span>差额</span></div>
            <div className="flab-bars">
              <div><i style={{width:pct(from)}}/></div>
              <div><i style={{width:pct(to)}}/></div>
              <div><i style={{width:pct(diff),left:pct(Math.min(from,to))}}/></div>
            </div>
          </div>
          <div className="flab-dim">每格 10 个百分点 · 相差 {diff} 个百分点</div>
        </div>
        <div className="flab-tools">
          <Tune label="起点 from" value={from} read={pct} onSet={v=>change([v,to])}/>
          <Tune label="终点 to" value={to} read={pct} onSet={v=>change([from,v])}/>
        </div>
        <div className="flab-flex">
          <button type="button" onClick={()=>change([to,from])}><ArrowLeftRight size={16} aria-hidden/>互换起终点</button>
          <button type="button" disabled={!shift} onClick={()=>change([from+shift,to+shift])}>{shift?'同'+(shift<0?'减':'加')+' 10 个百分点':'平移 10 个点会越界'}</button>
        </div>
      </div>
      <div className="flab-card">
        <div className="flab-label">读终点</div>
        <div className="flab-say" lang="en">The {topic} {delta?<>{word} <span className="flab-blue">from {from}%</span> <span className="flab-mint">to {to}%</span>.</>:<>stayed at {from}%.</>}</div>
        <div className="flab-label">读差额 · {Math.max(from,to)} − {Math.min(from,to)} = {diff}</div>
        <div className="flab-say" lang="en">{delta?<>It {word} <span className="flab-gold">by {quantity}</span>.</>:'It did not change.'}</div>
        <div className="flab-label">读相对{delta<0?'降幅':delta>0?'增幅':'变化'}{from>0&&<> · {diff} ÷ {from} {approx?'≈':'='} {rounded}%</>}</div>
        {from>0?<div className="flab-say" lang="en">{delta?<>It {word} <span className="flab-gold">by {approx?'about ':''}{rounded}%</span>.</>:'The relative change was 0%.'}</div>:<div>起点是零，不能用它作分母。</div>}
      </div>
    </div>
    <Note>{from===0?'起点为 0%，相对变化率没有定义。仍能读出终点和百分点差。':
      !delta?'两端重合，差额为零。此时不用 rose 或 fell。':
      collision?'by 和 to 后面恰好都是 '+to+'%。一个读相对变化，一个读终点。把两个数同时平移再试。':
      '相差 '+diff+' 个百分点。用原来的 '+from+' 作分母，相对'+(delta>0?'增加':'减少')+(approx?'约 ':' ')+rounded+'%。'+(approx?'这里四舍五入到小数点后一位。':'互换起终点，分母也跟着换。')}</Note>
  </>
}
function Change(){return <Deck title="用两把尺读变化" count={reports.length}>{i=><Report scene={i}/>}</Deck>}

const actions=[
  {te:'窓を開けて',verb:'开窗',before:'窗关着',after:'窗开了'},
  {te:'ドアを閉めて',verb:'关门',before:'门开着',after:'门关了'},
  {te:'電気をつけて',verb:'开灯',before:'灯关着',after:'灯亮了'},
]
const speakers=['小夏','阿悠']
function Room({scene,done}:{scene:number,done:boolean}){
  return <svg className="flab-art" viewBox="0 0 108 100" role="img" aria-label={done?actions[scene].after:actions[scene].before}>
    <rect width="108" height="100" fill={scene===2?(done?'#fff2c6':'#cbd6ed'):'#e0f0fc'}/>
    <path d="M0 87H108V100H0Z" fill="#cba681"/>
    {scene===0?<g stroke="#385984" strokeWidth="2.5" strokeLinejoin="round">
      <rect x="16" y="13" width="76" height="60" fill="#8dd2f3"/>
      <path d="M17 61Q35 40 55 60Q71 38 91 59V72H17Z" fill="#76b8a3" stroke="none"/>
      <circle cx="65" cy="29" r="9" fill="#ffda71" stroke="none"/>
      <rect x="17" y="14" width="37" height="58" fill="#c3e9ff" fillOpacity=".5"/>
      <path d={done?'M91 14L103 5V82L91 72Z':'M54 14H91V72H54Z'} fill="#d2eaff" fillOpacity={done?'.95':'.65'}/>
      <path d="M25 33L35 23M26 47L44 29" fill="none" stroke="#fff"/>
      <rect x="10" y="73" width="88" height="5" rx="2" fill="#fff"/>
      {done&&<path d="M80 47H51q-8 0-5 5M86 40H67q-8 0-5-6" stroke="#0f7166" fill="none" strokeLinecap="round"/>}
    </g>:scene===1?<g stroke="#685341" strokeWidth="2.5" strokeLinejoin="round">
      <rect x="21" y="11" width="61" height="76" fill="#7a92b6"/>
      <path d="M24 85L70 50L81 60V85Z" fill="#d4e8f4" stroke="none"/>
      <path d={done?'M22 12H81V87H22Z':'M22 12L47 5V94L22 87Z'} fill="#edb779"/>
      <path d={done?'M30 20H73V52H30Z':'M27 20L42 16V52L27 51Z'} fill="#f8cf9d"/>
      <circle cx={done?71:40} cy="60" r="3.6" fill="#fff7cb"/>
    </g>:<g stroke="#354d76" strokeWidth="3" strokeLinejoin="round">
      {done&&<path d="M33 49L3 87H105L75 49Z" stroke="none" fill="#ffdf7d"/>}
      <path d="M54 0V29"/>
      <circle cx="54" cy="51" r="10" fill={done?'#fffbd8':'#b0bdd1'}/>
      <path d="M28 49H80L65 25H43Z" fill={done?'#ffb04e':'#6c85ad'}/>
      <path d="M30 87V74H78V87" fill="#dbaf79"/>
    </g>}
  </svg>
}
type Reply='waiting'|'yes'|'no'|'done'
function Dialogue({scene}:{scene:number}){
  const [speaker,speak]=useState(0)
  const [form,write]=useState(0)
  const [reply,answer]=useState<Reply>('waiting')
  const listening=1-speaker
  const actor=form===0?speaker:listening
  const {te,verb,before,after}=actions[scene]
  const done=reply==='done'
  const ok=reply==='yes'||done
  const accept=form?'はい、わかりました。':'はい、どうぞ。'
  return <>
    <div>点头像换说话人，换句尾再演一次。留意谁接话，谁负责{verb}。</div>
    <div className="flab-split">
      <div className="flab-stack">
        <div className="flab-speakers">{speakers.map((person,i)=>
          <div key={person} style={{gridColumn:i===0?1:3,gridRow:1}} className="flab-stack">
            <button type="button" aria-label={'由'+person+'说话'} aria-pressed={speaker===i} data-actor={actor===i} onClick={()=>{if(i!==speaker){speak(i);answer('waiting')}}}>
              <Face i={i}/>{person}<span>{speaker===i?'说话':'听话'}</span>
            </button>
          </div>)}
          <div style={{gridColumn:2,gridRow:1}} className="flab-stack flab-center"><Room scene={scene} done={done}/><span className="flab-label">{done?after:before}</span></div>
        </div>
        <Switches label="换句尾" lang="ja" items={['もいいですか','ください']} value={form} onSet={n=>{write(n);answer('waiting')}}/>
        <div className="flab-voice" data-side={speaker?'right':'left'}>
          <div className="flab-label">{speakers[speaker]} · {form?'请你'+verb+'。':'我可以'+verb+'吗？'}</div>
          <div lang="ja" className="flab-say">{te}<span className="flab-gold">{form?'ください。':'もいいですか。'}</span></div>
        </div>
      </div>
      <div className="flab-stack">
        <div className="flab-voice" data-side={speaker?'left':'right'}>
          <div className="flab-label">{speakers[listening]} · {reply==='waiting'?'等候答复':ok?(form?'好的，明白了。':'可以，请吧。'):'不好意思，有点不方便。'}</div>
          <div className="flab-say" lang="ja">{reply==='waiting'?'……':ok?accept:'すみません、ちょっと……。'}</div>
        </div>
        <div className="flab-pair">
          <button type="button" disabled={done} aria-pressed={ok} onClick={()=>answer('yes')}>{speakers[listening]}答应</button>
          <button type="button" disabled={done} aria-pressed={reply==='no'} onClick={()=>answer('no')}>{speakers[listening]}婉拒</button>
        </div>
        <button type="button" className={ok?'flab-go':''} disabled={!ok} onClick={()=>answer(done?'waiting':'done')}>{done?'再演一次':'让'+speakers[actor]+verb}</button>
      </div>
    </div>
    <Note state={done?'good':reply==='no'?'warn':'info'}>
      {form?'てください 把动作交给听者'+speakers[listening]+'。':'てもいいですか 是说话人'+speakers[speaker]+'想自己做，先问对方。'}
      {reply==='waiting'?'先让'+speakers[listening]+'回应。':reply==='no'?'这次对方婉拒了，场景保持原样。':done?speakers[actor]+'已经动手，'+after+'。换个句尾再看分工。':'已经答应，'+before+'。只有实施动作后才能说事情做了。'}
    </Note>
  </>
}
function Permission(){return <Deck title="这次轮到谁动手？" count={actions.length}>{i=><Dialogue scene={i}/>}</Deck>}

const readings=[
  {subject:'Она́',noun:'кни́гу',name:'她',title:'一本书',unit:'本',ending:'а',pages:60},
  {subject:'Он',noun:'расска́з',name:'他',title:'一篇故事',unit:'篇',ending:'',pages:24},
  {subject:'А́нна',noun:'по́весть',name:'安娜',title:'一部中篇小说',unit:'部',ending:'а',pages:90},
]
const hours=['час','два часа́','три часа́']
function Book({pages,read,hidden}:{pages:number,read:number,hidden:boolean}){
  const edge=18+184*read/pages
  return <svg className="flab-art" role="img" viewBox="0 0 220 107" aria-label={hidden?'只知道阅读时长，页数已盖住':read+' 页已读，共 '+pages+' 页'}>
    <rect width="220" height="107" fill="#e5efff"/>
    <path d="M17 29Q64 18 110 30Q156 18 203 29L207 76Q157 69 110 81Q63 69 13 76Z" fill="#819ddd" stroke="#335b9b" strokeWidth="2"/>
    <path d="M18 21Q64 10 110 23Q156 10 202 21V69Q156 59 110 72Q64 59 18 69Z" fill="white" stroke="#5576ae" strokeWidth="1.5"/>
    {[0,1].map(side=><g key={side} transform={'translate('+(28+side*92)+' 0)'}>
      {sequence(5).map(i=><path key={i} d={'M0 '+(29+i*7)+'q30 '+(side?'-5':'-3')+' 72 '+(side?'-1':'3')} fill="none" stroke="#b5c5db" strokeWidth="2" strokeLinecap="round"/>)}
    </g>)}
    {!hidden&&<path d="M18 22Q64 11 110 24Q156 11 202 22V68Q156 58 110 71Q64 58 18 68Z" fill="#48c8a8" opacity=".5" style={{clipPath:'inset(0 '+(100-read/pages*100)+'% 0 0) fill-box'}}/>}
    <path d="M110 24V72" stroke="#6481ac" strokeWidth="1.6"/>
    {hidden?<g>
      <rect x="34" y="28" width="152" height="31" rx="6" fill="#e9effc" stroke="#93a8cd"/>
      <text x="110" y="48" fontWeight="650" fill="#38568b" textAnchor="middle" fontSize="13">停在哪一页？</text>
    </g>:<path d={'M'+(edge-4)+' 10h8v27l-4-4-4 4Z'} fill="#b26314"/>}
    <text x="110" y="97" fontSize="12" fontWeight="600" fill="#294b7b" textAnchor="middle">{hidden?'结局未知':read===pages?'读到最后一页':'读到第 '+read+' 页，还剩 '+(pages-read)+' 页'}</text>
  </svg>
}
function AspectScene({scene}:{scene:number}){
  const {subject,noun,name,title,unit,ending,pages}=readings[scene]
  const [duration,time]=useState(1)
  const [read,turn]=useState(pages/2)
  const [hidden,cover]=useState(false)
  const complete=read===pages
  const verb='чита́л'+ending
  const durationText=duration+1+' 小时'
  return <>
    <div>{name}从头连续读{title}，共 {pages} 页。调节停下时的页码，看两句话还能不能用。</div>
    <div className="flab-split">
      <div className="flab-stack">
        <Book read={read} pages={pages} hidden={hidden}/>
        <Switches label="持续阅读时间" items={['1 小时','2 小时','3 小时']} value={duration} onSet={time}/>
        {hidden?<div className="flab-plate flab-center">记下了 {durationText}，页码被遮住。</div>:
          <Tune label="已读" min={1} max={pages} value={read} read={v=>v+' 页'} onSet={turn}/>}
        <div className="flab-pair">
          <button type="button" onClick={()=>cover(!hidden)}>{hidden?'查看页码':'盖住页码'}</button>
          <button type="button" disabled={hidden} onClick={()=>turn(complete?pages/2:pages)}>{hidden?'换进度':complete?'只读半'+unit:'读到末页'}</button>
        </div>
      </div>
      <div className="flab-card">
        <div className="flab-proof" data-fit="yes">
          <div className="flab-label">记录时长 · 成立</div>
          <div lang="ru" className="flab-say">{subject} <span className="flab-blue">{verb}</span> {noun} <span className="flab-blue">{hours[duration]}</span>.</div>
          <div className="flab-dim">{name}读了 {durationText}。</div>
        </div>
        <div className="flab-proof" data-fit={hidden?'unknown':complete?'yes':'no'}>
          <div className="flab-label">记录完读用时 · {hidden?'证据不足':complete?'成立':'不成立'}</div>
          <div lang="ru" className="flab-say">{subject} <span className="flab-gold">про{verb}</span> {noun} <span className="flab-gold">за {hours[duration]}</span>.</div>
          <div className="flab-dim">{name}用了 {durationText} 读完整{unit}。</div>
        </div>
      </div>
    </div>
    <Note state={hidden?'info':complete?'good':'warn'}>{hidden?
      '只留下时长，第一句仍有根据。第二句还要知道是否读完整'+unit+'。':
      complete?'恰好读完，两句都能用。第一句只说时长，并没有否认读完。换成半'+unit+'比较。':
      '还差 '+(pages-read)+' 页。'+verb+' 只记阅读过程，про'+verb+' 在这里要求到达最后一页。保持时长不变，试着读到末页。'}</Note>
  </>
}
function Aspect(){return <Deck title="读了多久，读完了吗？" count={readings.length}>{i=><AspectScene scene={i}/>}</Deck>}

const verbs=[
  {prefix:'an',stem:'rufen',forms:['rufe','rufen','rufst'],middle:'Ben',meaning:'给本打电话'},
  {prefix:'auf',stem:'stehen',forms:['stehe','stehen','stehst'],middle:'um sieben Uhr',meaning:'七点起床'},
  {prefix:'ein',stem:'kaufen',forms:['kaufe','kaufen','kaufst'],middle:'heute',meaning:'今天购物'},
]
const persons=['Ich','Wir','Du']
const can=['kann','können','kannst']
const places=['第二位','中间','句尾']
function Bracket({scene}:{scene:number}){
  const {prefix,stem,forms,middle,meaning}=verbs[scene]
  const [who,person]=useState(0)
  const [form,conjugate]=useState(0)
  const [modal,toggle]=useState(0)
  const [order,arrange]=useState([2,0,1])
  const [picked,pick]=useState<number>()
  const formsNow=modal?can:forms
  const full=prefix+stem
  const pieces=[formsNow[form],middle,modal?full:prefix]
  const goodOrder=order[0]===0&&order[2]===2
  const solved=goodOrder&&who===form
  function swap(i:number){
    if(picked===undefined){pick(i);return}
    const next=order.slice()
    next[i]=order[picked]
    next[picked]=order[i]
    arrange(next)
    pick(undefined)
  }
  const tip=picked!==undefined?
    '已拿起 '+pieces[order[picked]]+'。再点另一个位置互换，点原处放回。':
    order[0]!==0?'主语占第一位。把变位动词 '+formsNow[form]+' 换到第二位，再检查人称。':
    !goodOrder?'第二位有变位动词了。现在把'+(modal?'完整的不定式 '+full:'前缀 '+prefix)+' 移到句尾。':
    who!==form?'位置对了。'+formsNow[form]+' 在这里与 '+persons[form]+' 搭配，请给 '+persons[who]+' 换一个词形。':
    modal?'第二位的 '+formsNow[who]+' 已随主语变化。句尾的 '+full+' 保持完整。切回普通句看它怎样拆开。':
    '把句尾的 '+prefix+' 接回 '+stem+' 前，得到 '+full+'。换成“能做”，观察句尾。'
  return <>
    <div>用主语开头。先点一张词卡，再点另一张互换位置。试着换人称和语气。</div>
    <div className="flab-split">
      <Switches label="主语" items={persons} value={who} lang="de" onSet={n=>{person(n);pick(undefined)}}/>
      <Switches label="情态动词" items={['普通陈述','加上“能”']} value={modal} onSet={n=>{toggle(n);pick(undefined)}}/>
    </div>
    <div className="flab-card">
      <div className="flab-label">要说的话 · {['我','我们','你'][who]}{modal?'能':''}{meaning}。</div>
      <div className="flab-dim">词典形　<span lang="de"><span className="flab-prefix">{prefix}</span>{stem}</span></div>
      <div className="flab-chain">
        {order.map((id,i)=><button type="button" key={i} aria-pressed={picked===i} aria-label={places[i]+'，'+pieces[id]} onClick={()=>swap(i)}>
          <small>{places[i]}{picked===i?' · 拿起':''}</small>
          <strong lang="de">{id===2?<><span className="flab-prefix">{prefix}</span>{modal?stem:''}</>:pieces[id]}</strong>
        </button>)}
      </div>
      <div className="flab-say"><span className="flab-label">{solved?'成句':'草稿'}　</span><span lang="de">{persons[who]} {order.map(id=>pieces[id]).join(' ')}.</span></div>
    </div>
    <div className="flab-label">调整变位动词</div>
    <Switches label="调整变位动词" items={formsNow} lang="de" value={form} onSet={n=>{conjugate(n);pick(undefined)}}/>
    <Note state={solved&&picked===undefined?'good':'info'}>{tip}</Note>
  </>
}
function German(){return <Deck title="把可分动词拆开再合拢" count={verbs.length}>{i=><Bracket scene={i}/>}</Deck>}

const relatives=[
  {noun:'le train',name:'这趟列车',predicate:'arrive',action:'进站',me:'prends',her:'prend',object:'乘坐'},
  {noun:'la visite',name:'这次参观',predicate:'commence',action:'开始',me:'prépare',her:'prépare',object:'筹备'},
  {noun:'le livre',name:'这本书',predicate:'est ouvert',action:'摊开着',me:'lis',her:'lit',object:'读'},
]
function Clause({scene}:{scene:number}){
  const {noun,name,predicate,action,me,her,object}=relatives[scene]
  const [perspective,view]=useState(0)
  const [stage,advance]=useState(0)
  const subject=perspective===0
  const elision=perspective===2
  const lead=elision?'elle '+her:'je '+me
  const tail=subject?predicate:lead
  const link=subject?'qui':elision?'qu’':'que'
  const meaning=subject?name+action:['','我','她'][perspective]+object+name
  const repeat=subject?initial(noun):noun
  const gap=subject?'主语':'直接宾语'
  const proof=subject?'把 '+noun+' 放回 '+predicate+' 前，它作主语。':'小句里已有主语 '+(elision?'elle':'je')+'。'+noun+' 放回动词后作直接宾语。'
  const lifted=stage>0
  return <>
    <div>把两句话合起来。取出重复的名词，看看空位在哪里。换个说法，空位也会跟着动。</div>
    <Switches label="改变第二句" items={[name+action,'我'+object+name,'她'+object+name]} value={perspective} onSet={view}/>
    <div className="flab-split">
      <div className="flab-card">
        <div className="flab-label">第一句 · 指出要说明的事物</div>
        <div lang="fr" className="flab-say">Voici <span className="flab-blue">{noun}</span>.</div>
        <div className="flab-label">第二句 · {meaning}</div>
        <div className="flab-say" lang="fr">
          {!subject&&initial(lead)+' '}
          <button type="button" className="flab-lift" aria-label={lifted?'放回 '+repeat:'取出 '+repeat} onClick={()=>advance(lifted?0:1)}>{lifted?<span className="flab-blank">＋</span>:repeat}</button>
          {subject?' '+predicate:''}.
        </div>
        <div className="flab-dim">{lifted?'点空位可放回 '+repeat+'。':'点虚线框取出 '+repeat+'。'}</div>
      </div>
      <div className="flab-stack">
        <div className="flab-plate flab-stack">
          <div className="flab-label">{!lifted?'把第二句接到名词后面':stage===1?'缺'+gap+' · 等待连接':'合句 · '+link+' 代替'+gap}</div>
          <div className="flab-say" lang="fr">Voici <span className="flab-blue">{noun}</span> {stage===2?
            <><span className="flab-gold">{link}</span>{elision?'':' '}{tail}.</>:
            <><span className="flab-blank">…</span>{lifted?' '+tail+'.':''}</>}</div>
          {lifted&&<div className="flab-dim">{subject?'主语 → qui':elision?'宾语 → que + elle → qu’elle':'宾语 → que + je → que je'}</div>}
        </div>
        <button type="button" className="flab-go" onClick={()=>advance((stage+1)%3)}>{stage===0?'取出重复名词':stage===1?'用 '+link+' 连接':'拆开，还原两句'}</button>
      </div>
    </div>
    <Note state={stage===2?'good':'info'}>{!lifted?'先看第二句。重复的 '+noun+' 在动词前面还是后面？':proof+
        (subject?'所以用 qui。'+(/^[aeiou]/.test(predicate)?'后面虽有元音，qui 仍保留 i。':'换成“我”开头，看看又缺了什么。'):
          elision?'用 que，遇到 elle 的元音开头就合写成 qu’elle。':'用 que，je 以辅音开头，保留 e。')}</Note>
  </>
}
function French(){return <Deck title="移走名词，再接回从句" count={relatives.length}>{i=><Clause scene={i}/>}</Deck>}

const parcels=[
  {verb:'envío',action:'发给',things:['el formulario','la foto'],labels:['表格','照片']},
  {verb:'entrego',action:'交给',things:['el libro','la carta'],labels:['书','信']},
  {verb:'llevo',action:'带给',things:['el regalo','la revista'],labels:['礼物','杂志']},
]
type Part='person'|'object'
function Parcel({scene}:{scene:number}){
  const {verb,action,things,labels}=parcels[scene]
  const [kind,choose]=useState(0)
  const [many,plural]=useState(0)
  const [group,send]=useState(0)
  const [cards,place]=useState<Part[]>([])
  const [detail,spell]=useState(true)
  const single=things[kind]
  const item=many?single.replace(/^el /,'los ').replace(/^la /,'las ')+'s':single
  const target=group?'a mis padres':'a Ana'
  const recipient=group?'les':'le'
  const direct=(kind?'la':'lo')+(many?'s':'')
  const hasRecipient=cards.includes('person')
  const hasObject=cards.includes('object')
  const both=hasRecipient&&hasObject
  const wrong=both&&cards[0]!=='person'
  const paired=both&&!wrong
  const named=!hasRecipient||detail
  const sex=(kind?'阴性':'阳性')+(many?'复数':'单数')
  const objectName=labels[kind]+(many?'（复数）':'（单数）')
  const tag=group?'父母':'安娜'
  const tokens:Record<Part,string>={person:paired?'se':recipient,object:direct}
  function add(id:Part){
    if(cards.includes(id)){
      place(cards.filter(p=>p!==id))
      if(id==='person')spell(true)
    }else place([...cards,id])
  }
  return <>
    <div>把{objectName}{action}{tag}。把两张代词卡依次放到动词前，再试着换收件人。</div>
    <div className="flab-split">
      <div className="flab-stack">
        <div className="flab-label">物品 · {item}</div>
        <div className="flab-pair">
          <Switches label="寄送物品" items={labels} value={kind} onSet={choose}/>
          <Switches label="物品数量" items={['单数','复数']} value={many} onSet={plural}/>
        </div>
        <div className="flab-label">收件人 · {target}</div>
        <Switches label="收件人" items={['安娜','父母']} value={group} onSet={send}/>
        <div className="flab-card">
          <div lang="es" className="flab-say">{initial(verb)} <span className="flab-gold">{item}</span> <span className="flab-blue">{target}</span>.</div>
          <div className="flab-dim">点卡放入，再点撤回</div>
          <div className="flab-slots">
            <button type="button" aria-label="收件人代词" aria-pressed={hasRecipient} onClick={()=>add('person')}><small>给谁</small><span lang="es">{recipient}</span></button>
            <button type="button" aria-label="物品代词" aria-pressed={hasObject} onClick={()=>add('object')}><small>什么</small><span lang="es">{direct}</span></button>
          </div>
        </div>
      </div>
      <div className="flab-stack">
        <div className="flab-card">
          <div className="flab-label">{wrong?'顺序待调整 · 尚未成句':'动词前的位置'}</div>
          <div className="flab-row">
            {[0,1].map(i=>cards[i]?
              <span lang="es" key={i} className={cards[i]==='person'?'flab-blue':'flab-gold'}>{tokens[cards[i]]}</span>:
              <span key={i} className="flab-blank">…</span>)}
            <strong lang="es">{verb}</strong>
          </div>
          {wrong?<div className="flab-dim">收件人代词排在物品代词前，再把它们连起来。</div>:
            <div lang="es" className="flab-say">
              {cards.map((id,i)=><span key={id}><span className={id==='person'?'flab-blue':'flab-gold'}>{i?tokens[id]:initial(tokens[id])}</span>{' '}</span>)}
              {cards.length?verb:initial(verb)}{!hasObject?' '+item:''}{named?' '+target:''}.
            </div>}
          {paired&&<div className="flab-dim">{recipient} 在 {direct} 前变成 se，{direct} 仍指{labels[kind]}。</div>}
        </div>
        <div className="flab-flex">
          <button type="button" disabled={!both} onClick={()=>place([cards[1],cards[0]])}><ArrowLeftRight size={16} aria-hidden/>交换位置</button>
          <button type="button" disabled={!hasRecipient||wrong} onClick={()=>spell(!detail)}>{named?'省去':'补回'} {target}</button>
        </div>
      </div>
    </div>
    <Note state={wrong?'warn':paired?'good':'info'}>{wrong?'先放了物品，顺序颠倒了。试试交换位置。':
      paired?(named?'末尾的 '+target+' 点明了收件人。省去它再切换安娜和父母，句子怎样变？':'单听 se 分不出原来是 le 还是 les。'+direct+' 只告诉我们物品是'+sex+'。'):
      hasObject?item+' 是'+sex+'，用 '+direct+'。接着放入收件人，观察先后次序。':
      hasRecipient?target+' 对应 '+recipient+'。再用 '+direct+' 代替 '+item+'，看相邻的两个代词如何变化。':
      '先分别找代词。收件人的人数决定 le 或 les，物品的性和数决定 lo、la、los 或 las。'}</Note>
  </>
}
function Spanish(){return <Deck title="把收件人和物品排到动词前" count={parcels.length}>{i=><Parcel scene={i}/>}</Deck>}

export const activities={
  'english-past-scene':Past,
  'english-commas':Commas,
  'english-change':Change,
  'japanese-permission':Permission,
  'russian-aspect':Aspect,
  'german-prefix':German,
  'french-relative':French,
  'spanish-pair':Spanish,
}
