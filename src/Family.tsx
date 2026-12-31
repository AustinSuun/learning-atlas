import {Activity,useState} from 'react'
import {ArrowLeft,ArrowRight,BookOpenCheck,ChevronDown,ChevronRight,HeartHandshake,LockKeyhole,MessagesSquare,MessageCircleHeart,History,NotebookPen,Trash2,Search} from 'lucide-react'
import {school} from './core'
import {gradeLabel} from './ages'
import {areas} from './subjects'
import {type Reading} from './model'
import {memoryLength,reviewQueue,useStudy} from './progress'
import {lessonLink,link} from './route'
import {WithLesson} from './WithLesson'
import {CopyButton,Paragraphs,Quiz,Text} from './Practice'
import {Speak} from './Speak'
import {FamilyFinder} from './FamilyFinder'
import {ReadingTogether} from './ReadingTogether'
import {Lab} from './Labs'
import {labIndex} from './labIndex'
import {Mark,Popup} from './ui'
import {familyRows,parentMessage} from './companionship'
import './family.css'

export const familyLink=link('me','family')

function Memory({id}:{id:string}){
  const {data,keepMemory,failed}=useStudy()
  const saved=data.memories[id]
  const [editor,open]=useState<'write'|'remove'>()
  const [text,input]=useState('')
  const [notice,notify]=useState('')
  function save(value:string){
    keepMemory(id,value)
    open(undefined)
    notify(value?'这句话已记下。':'已删除这条小记。')
  }
  return <div className="family-memory">
    {saved&&<div className="my-note"><h3><NotebookPen size={17}/>我们的陪学小记</h3><p>{saved.text}</p></div>}
    <button type="button" className="plain-link" onClick={()=>{input(saved?.text??'');open('write')}}>
      {!saved&&<NotebookPen size={16}/>}{saved?'修改小记':'记下一句话'}</button>
    {saved&&<button type="button" className="plain-link remove-note" onClick={()=>open('remove')}><Trash2 size={14}/>删除小记</button>}
    {!!notice&&<p className="tiny" role="status">{failed?'本次更改仅在当前页面有效，请导出备份。':notice}</p>}
    {editor==='write'&&<Popup title="记下一句话" onClose={()=>open(undefined)}>
      <form className="write-memory" onSubmit={e=>{e.preventDefault();if(text.trim())save(text)}}>
        <label>「{school.points.get(id)!.title}」有什么值得留住的小瞬间？
          <textarea rows={4} value={text} maxLength={memoryLength} onChange={e=>input(e.target.value)}
            aria-label="陪学小记" placeholder="写下孩子的原话，或是你今天做得好的一件小事。" autoFocus/>
        </label>
        <p>手动保存后会留在这个浏览器里，导出备份时也会带上。共用设备的人可以看到，请别写真实姓名等隐私信息。</p>
        <div className="flex"><span className="tiny">{text.length} / {memoryLength}</span>
          <button className="btn primary" disabled={!text.trim()}>保存小记</button></div>
      </form>
    </Popup>}
    {editor==='remove'&&<Popup title="删除这条陪学小记？" onClose={()=>open(undefined)}>
      <p className="muted">只删除这一课的小记，做题和学习记录会保留。</p>
      <div className="buttons"><button type="button" className="btn outline" onClick={()=>open(undefined)}>保留小记</button>
        <button type="button" className="btn primary" onClick={()=>save('')}>确认删除</button></div>
    </Popup>}
  </div>
}

export function Conversation({lesson,compact=false}:{lesson:Reading,compact?:boolean}){
  const senior=lesson.stage==='大学'
  const [, , , ,ask,listen]=lesson.guide
  return <div className={'conversation'+(compact?' small-talk':'')}>
    <div className="talk-intro">
      <h3><MessageCircleHeart size={19}/>{senior?'讲给同伴听':compact?'家长陪学':'可以这样问'}</h3>
      {compact&&<ReadingTogether/>}
    </div>
    <p className="talk-line">“<Text value={ask}/>”</p>
    <details>
      <summary>{senior?'核对讲解要点':'听听孩子怎么说'}<ChevronDown size={15}/></summary>
      <p><Text value={listen}/></p>
    </details>
    {compact&&!senior&&<a href={familyLink} className="talk-more">查看陪学记录<ChevronRight size={14}/></a>}
  </div>
}

const together=[
  ['education-mistake','陪角色找出走岔的第一步'],
  ['psychology-help','一起贴画，先问要不要帮忙'],
  ['education-help','把卡住的地方说给对方听'],
  ['psychology-signal','换一句心里话，听听两种想法'],
  ['education-question-map','少看一个提示，轮流讲故事'],
  ['education-check','合上通知，轮流回想细节'],
  ['psychology-chunk','把八个字分组，盖住再摆'],
]

const previewLink=(id:string)=>link('me','family',{try:id})
const chooseLink=link('me','family',{choose:'1'})

function PreviewContent({id,pair}:{id:string,pair:boolean}){
  const point=school.points.get(id)!
  const lab=labIndex.has(id)
  const [view,setView]=useState<'lab'|'guide'|'quiz'>(lab?'lab':'guide')
  const [opened,prepare]=useState(!lab)
  return <>
    <div className="preview-options" role="group" aria-label="陪学试做内容" data-preview={id}>
      {lab&&<button type="button" aria-pressed={view==='lab'} onClick={()=>setView('lab')}>动手试试</button>}
      <button type="button" aria-pressed={view==='guide'} onClick={()=>{prepare(true);setView('guide')}}>讲解与提问</button>
      <button type="button" aria-pressed={view==='quiz'} onClick={()=>{prepare(true);setView('quiz')}}>试做两题</button>
    </div>
    {lab&&<Activity mode={view==='lab'?'visible':'hidden'}>
      <Lab id={id} heading={pair?'一起试一试':point.title}/>
    </Activity>}
    {opened&&<WithLesson point={point}>{lesson=><>
      <Activity mode={view==='guide'?'visible':'hidden'}>
        <div className="preview-reading">
          <div className="flex"><h3>{lesson.title}</h3>
            <Speak text={[lesson.hook,lesson.body,lesson.example].join(' ')} label="听讲解"/>
          </div>
          <Conversation lesson={lesson}/>
          <div className="lesson-text">
            {lesson.hook&&<p className="preview-hook"><Text value={lesson.hook}/></p>}
            <Paragraphs value={lesson.body}/>
          </div>
          <div className="example"><h2>看个例子</h2><Paragraphs value={lesson.example}/></div>
        </div>
      </Activity>
      <Activity mode={view==='quiz'?'visible':'hidden'}>
        <div className="preview-quiz">
          <h3>{lesson.title}</h3>
          <p className="activity-caption">{point.stage==='大学'?'试试不同的答案，和同伴聊聊为什么。':'试试不同的答案，看看哪句提示适合孩子。'}答错也不会进入待复习。</p>
          <Quiz lesson={lesson} target={point} preview/>
        </div>
      </Activity>
    </>}</WithLesson>}
  </>
}

function FamilyActivity({lesson,show,close,choosing=false}:{lesson:string,show:(id:string)=>void,close:()=>void,choosing?:boolean}){
  const pair=together.some(([key])=>key===lesson)
  const lab=labIndex.has(lesson)
  const url=location.origin+location.pathname+previewLink(lesson)
  return <Popup title={pair?'小学亲子活动':'陪学试做'} extra="family-activity" onClose={close}>
    {pair&&<select className="activity-switch" value={lesson} aria-label="切换亲子活动" onChange={e=>show(e.target.value)}>
        {together.map(([key,title])=><option key={key} value={key}>{title}</option>)}
    </select>}
    <p className="activity-caption">不计分，不改变学习记录。关闭{pair?'或换活动':''}会清空这次操作。</p>
    <PreviewContent key={lesson} id={lesson} pair={pair}/>
    <div className="buttons">
      <button type="button" className="btn primary" onClick={close}>{choosing?'回到选课':'回到陪学页'}</button>
      <CopyButton key={lesson} value={url} label={lab?'复制活动链接':'复制陪学链接'} share/>
    </div>
    <p className="activity-caption">链接只带课号，不带学习记录或陪学小记。</p>
  </Popup>
}

const situations=[
  ['怕答错','“咱们先猜一猜吧。你选一个，把拿不准的地方指给我看，我先不说答案。”','把选择权交给孩子。愿意指出一个疑问，今天就有了可以一起想的地方。','education-mistake'],
  ['不想继续','“我们先停在这里。你想让我记住哪一处，下次从这里接着来？”','让孩子自己挑个停下来的位置。今天能好好收尾，明天就少一点重新开始的压力。'],
  ['我也不会','“这一步我也拿不准。咱俩一人找一条线索，再拼起来看看？”','可以一起读一遍例子。课里如果有「补一补前置知识」，也可以挑一条看看。不必当场把所有问题讲清楚。','education-help'],
  ['我有点急','“我刚才说得有点快。让我缓一缓，我想听你把刚才那句说完。”','给彼此一点时间，听完再问一个小问题。有时放下这道题，陪孩子散个步也很好。','psychology-help'],
  ['很快就答对','“要是你来当小老师，想给我出一道什么题？我来试试看。”','孩子改一个条件，你把自己的思路说出来。一起想清楚哪里变了，就可以收工了。','education-question-map'],
]
function ParentHelp({open}:{open:(id:string)=>void}){
  const [chosen,choose]=useState(0)
  const [situation,words,why,task]=situations[chosen]
  const suggested=together.find(([id])=>id===task)
  return <section className="surface parent-help">
    <h2><MessagesSquare size={19}/>有时，不知道怎么接话</h2>
    <div className="situations" role="group" aria-label="陪学时遇到的事">{situations.map(([name],i)=>
      <button type="button" key={name} aria-pressed={chosen===i} onClick={()=>choose(i)}>{name}</button>)}</div>
    <div aria-live="polite"><p>{words}</p><p className="muted">{why}</p></div>
    {suggested&&<button type="button" className="pair-rehearse" aria-haspopup="dialog" onClick={()=>open(suggested[0])}>
      <span><small>{situation==='我有点急'?'等都想继续了，再一起试试':'小学亲子活动 · 可以交换角色'}</small>
        {suggested[1]}</span><ChevronRight size={16}/>
    </button>}
  </section>
}
export function Family({shared,choosing}:{shared:string,choosing:boolean}){
  const {data}=useStudy()
  const rows=familyRows(data)
  const [selected,choose]=useState('')
  const [view,filter]=useState<'all'|'notes'|'review'>('all')
  const [limit,more]=useState(6)
  const [sample,pick]=useState('math-classify')
  const [local,preview]=useState('')
  const fromLink=school.points.has(shared)
  const activity=fromLink?shared:local
  const chosen=rows.find(r=>r.id===selected)??rows[0]
  const point=school.points.get(chosen?.id??sample)!
  const review=new Set(reviewQueue(data))
  const filtered=rows.filter(r=>view==='notes'?!!data.memories[r.id]:view==='review'?review.has(r.id):true)
  const shortDate=new Intl.DateTimeFormat('zh-CN',{month:'short',day:'numeric'})
  if(choosing)return <><main className="wrap page family">
    <a className="plain-link" href={familyLink}><ArrowLeft size={15}/>家长陪学</a>
    <div className="family-banner">
      <div><h1>找课试做</h1><p>想提前看一眼，或陪孩子一起试试？这里的操作都不会改变学习记录。</p></div>
      <ReadingTogether/>
    </div>
    <FamilyFinder preview={preview}/>
  </main>
    {local&&<FamilyActivity lesson={local} show={preview} close={()=>preview('')} choosing/>}
  </>
  return <><main className="wrap page family">
    <div className="family-toolbar">
      <a className="plain-link" href={link('me')}><ArrowLeft size={15}/>我的学习</a>
      <a className="btn outline" href={chooseLink}><Search size={16}/>找课试做</a>
    </div>
    <div className="family-banner">
      <div><h1>家长陪学</h1><p>{!chosen?'第一次陪学，选一件孩子愿意聊的事。':point.stage==='大学'?'一起聊聊今天的新发现。':parentMessage(data.practice[point.id],!!data.memories[point.id])}</p></div>
      <ReadingTogether/>
    </div>
    <div className="columns">
      <div className="content-col">
        <section className="surface family-focus" tabIndex={-1} aria-label={chosen?'一起回看':'选一节短课'}>
          {!chosen&&<>
            <h2>先一起试一节</h2>
            <div className="situations" role="group" aria-label="选择陪学阶段">
              {['math-classify','math-add','history-century','math-derivative'].map(id=>
                <button type="button" key={id} onClick={()=>pick(id)} aria-pressed={sample===id}>{school.points.get(id)!.stage}</button>)}
            </div>
          </>}
          <div className="family-topic"><Mark id={point.subject}/><span>{areas[point.subject].name} · {gradeLabel(point,true)}</span>
            {chosen?.at>0&&<time>{shortDate.format(chosen.at)}</time>}</div>
          <h2>{point.title}</h2>
          {chosen&&<div className="observed">
            <h3><BookOpenCheck size={18}/>{chosen.fact}</h3>
            {chosen.notes.length>0&&<div className="evidence">{chosen.notes.map(n=><span key={n}>{n}</span>)}</div>}
            <p>{chosen.words}</p>
          </div>}
          <WithLesson key={point.id} point={point}>{lesson=><Conversation lesson={lesson}/>}</WithLesson>
          {chosen&&<Memory key={point.id} id={point.id}/>}
          <div className="family-actions">
            <a href={chosen?.href??lessonLink(point.id)} className="btn primary">{chosen?'一起回到这节课':'打开这节课'}<ArrowRight size={16}/></a>
            <button type="button" className="btn outline" aria-haspopup="dialog" onClick={()=>preview(point.id)}>
              <HeartHandshake size={17}/>{labIndex.has(point.id)?'一起动手':'陪学试做'}</button>
          </div>
        </section>
        {rows.length>0&&<section className="surface family-history" aria-label="最近的课">
          <h2><History size={19}/>最近的课</h2>
          <div className="situations" role="group" aria-label="筛选陪学记录">
            {([['all','全部'],['notes','有小记'],['review','待复习']] as const).map(([key,name])=>
              <button type="button" key={key} aria-pressed={view===key} onClick={()=>{filter(key);more(6)}}>{name}</button>)}
          </div>
          {!filtered.length&&<p className="muted" role="status">{view==='notes'?'在上方点「记下一句话」，就能在这里找到你们的小记。':'没有待复习的题。想歇一会儿的话，今天就到这儿吧。'}</p>}
          {filtered.slice(0,limit).map(row=>{
            const p=school.points.get(row.id)!
            return <button className="family-row" key={row.id} type="button" aria-pressed={row.id===point.id} onClick={()=>{
              choose(row.id)
              const focus=document.querySelector<HTMLElement>('.family-focus')
              focus?.focus({preventScroll:true})
              focus?.scrollIntoView({block:'start'})
            }}>
              <Mark id={p.subject}/><span><b>{p.title}</b><small>{view==='notes'?data.memories[row.id].text:row.fact+(data.memories[row.id]?' · 有小记':'')}</small></span>
              {row.at>0&&<time>{shortDate.format(row.at)}</time>}<ChevronRight size={16}/>
            </button>
          })}
          {limit<filtered.length&&<button type="button" className="plain-link" onClick={()=>more(limit+10)}>再看一些<ChevronDown size={15}/></button>}
        </section>}
      </div>
      <aside className="side-col">
        <ParentHelp open={preview}/>
        <div className="privacy"><h3><LockKeyhole size={15}/>这台设备上的记录</h3>
          <p>每道练习只显示最近一次结果。标记已会、做对题和打开课程会分别说明。多人共用浏览器时，记录会放在一起。</p>
          <p>陪学页不会发给别人。今天没做完，留到下次也可以。</p>
        </div>
      </aside>
    </div>
  </main>
    {activity&&<FamilyActivity lesson={activity}
      show={id=>fromLink?location.replace(previewLink(id)):preview(id)}
      close={()=>{preview('');if(fromLink)location.replace(familyLink)}}/>}
  </>
}

export function FamilyButton(){
  return <a className="btn family-link" href={familyLink}><HeartHandshake size={18}/>家长陪学<ChevronRight size={15}/></a>
}
