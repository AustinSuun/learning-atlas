import {useEffect,useLayoutEffect,useMemo,useRef,useState} from 'react'
import type {PointerEvent,MouseEvent,ReactNode} from 'react'
import { ArrowRight, ArrowUpRight, BadgeCheck, ChevronDown, ChevronLeft, ChevronRight, Check, Clock3, Crosshair, Crown, Flag, FoldHorizontal, GraduationCap, LockKeyhole, Maximize, Minus, Plus, RotateCcw, Scan, SkipForward, UnfoldHorizontal, X } from 'lucide-react'
import type {RoutePlan} from './graph'
import {endpoints} from './graph'
import {ageHint,ages,gradeLabel,years,ageLabel,includesGrade} from './ages'
import {useStudy} from './progress'
import {lessonLink,planLink} from './route'
import {areas} from './subjects'
import type {Point as Lesson,Stage,Subject} from './model'
import {stages} from './model'
import {school,forSubject} from './core'
import {placeNodes,stepX,tileHeight,tileWidth,pad} from './layout'
import {symbol} from './skillIcons'
import {cardTitle} from './labels'
import {stageColors,tint} from './ui'
import './tree.css'
import './badges.css'

type Position={x:number,y:number}
type Options={items:Lesson[],subject?:Subject,stage?:Stage|'',grade?:number,route?:RoutePlan,target?:string,onFull?:()=>void,isFull?:boolean,children?:ReactNode}
function Board({items,subject,stage,grade,route,target,onFull,isFull,children}:Options){
  const {known,mark,data}=useStudy()
  const last=target?endpoints(school.ends.get(target)!):[]
  const viewport=useRef<HTMLDivElement>(null)
  const drag=useRef<(Position&{id:number,pan:boolean,left:number,top:number})|null>(null)
  const suppress=useRef(false)
  const [maxed,maximize]=useState(false)
  const full=isFull||maxed
  const [size,measure]=useState({w:920,h:510})
  const [selected,choose]=useState('')
  const [hot,highlight]=useState('')
  const [zoom,setZoom]=useState(1)
  const [view,setView]=useState({x:0,y:0})
  const [fold,setFold]=useState<Stage[]>([])
  const [destination,go]=useState('')
  const ids=items.map(v=>v.id).join(',')
  const board=useMemo(()=>placeNodes(items,new Set(fold),!!subject),[ids,fold,subject])
  const fit=Math.min(size.w/board.width,size.h/board.height,1.1)
  const compact=size.w<530
  const across=compact?2:Math.max(2,Math.round(size.w/stepX))
  const fitCols=(size.w-3)/(across*stepX-(compact?stepX-tileWidth-2*pad:0))
  const natural=Math.min(1.08,Math.max(compact?.59:.92,Math.min(fitCols,size.h/Math.min(board.height,588))))
  const homeScale=board.width*natural<=size.w*1.05&&fit>=natural*.9?fit:natural
  const group=board.groups.find(g=>g.stage===stage)
  const available=(l:Lesson)=>route?route.active.has(l.id):!known.has(l.id)
  const ready=(n:Lesson)=>available(n)&&n.needs.every(pre=>route?!route.active.has(pre):known.has(pre))
  const focusId=route?(route.pending[0]?.id??last[0]):(items.find(v=>v.subject===subject&&ready(v))??items[0]).id
  const chosen=selected&&board.byId.has(selected)?selected:subject?'':focusId
  const lesson=chosen?school.points.get(chosen):undefined
  const side=Math.max(0,size.w-board.width*zoom)/2
  const top=Math.max(0,size.h-board.height*zoom)/2
  const focus=board.byId.has(hot)?hot:board.byId.has(selected)?selected:''
  const related=useMemo(()=>{
    const path=focus?school.plan(school.points.get(focus)!).all:[]
    const next=school.next.get(focus)??[]
    return new Set([...path,...next].map(v=>board.byId.get(v.id)?.l.id))
  },[focus,board])
  const wires=useMemo(()=>board.lines.map(w=>{
    const track=focus&&related.has(w.a)&&related.has(w.b)?'bright':known.has(w.a)?'pass':'normal'
    return {...w,track}
  }).sort((a,b)=>Number(a.track==='bright')-Number(b.track==='bright')),[board,focus,related,known])
  const over=subject&&hot?school.points.get(hot):undefined
  const ahead=lesson&&route?(route.usage.get(lesson.id)??[]).filter(n=>board.byId.has(n.id)):[]
  const gap=lesson?.needs.filter(k=>route?route.active.has(k):!known.has(k))??[]
  const state=(l:Lesson)=>known.has(l.id)?'learned':!available(l)?'waived':ready(l)?'available':'locked'
  const desc={learned:'已会',waived:'已跳过',available:'可学习',locked:'建议先补基础'}
  function center(x:number,y:number,scale=zoom){
    viewport.current?.scrollTo({left:x*scale-size.w/2,top:y*scale-size.h/2})
  }
  function locate(id:string,scale=zoom){
    const n=board.byId.get(id)
    if(!n)return
    if(n.folded){
      go(id)
      setFold(fold.filter(s=>s!==n.stage))
      return
    }
    if(scale!==zoom)setZoom(scale)
    requestAnimationFrame(()=>center(n.x,n.y,scale))
  }
  function changeZoom(z:number){
    const scale=Math.max(Math.min(fit,.5),Math.min(1.6,z))
    const x=(view.x+size.w/2-side)/zoom,y=(view.y+size.h/2-top)/zoom
    setZoom(scale)
    requestAnimationFrame(()=>center(x,y,scale))
  }
  useLayoutEffect(()=>{
    const el=viewport.current!
    const update=()=>measure(prev=>el.clientWidth===prev.w&&el.clientHeight===prev.h?prev:{w:el.clientWidth,h:el.clientHeight})
    const observer=new ResizeObserver(update)
    observer.observe(el)
    update()
    return ()=>observer.disconnect()
  },[])
  useLayoutEffect(()=>{
    const atYear=grade&&board.nodes.find(n=>n.l.subject===subject&&includesGrade(n.l,grade))
    const initial=atYear||(route&&(known.size||route.skipped.length)?board.byId.get(focusId):undefined)
    const start=group&&group.col>1?group.col-1:0
    const scale=homeScale
    setZoom(scale)
    const frame=requestAnimationFrame(()=>{
      if(initial)center(initial.x,initial.y,scale)
      else viewport.current?.scrollTo({left:start*stepX*scale,top:0})
    })
    return ()=>cancelAnimationFrame(frame)
  },[ids,size.w,size.h,full,grade])
  useLayoutEffect(()=>{
    if(destination){
      const n=board.byId.get(destination)
      if(n)requestAnimationFrame(()=>center(n.x,n.y))
      go('')
    }
  },[board,destination])
  const prevFocus=useRef(focusId)
  useEffect(()=>{
    if(!subject&&!selected&&!fold.length&&prevFocus.current!==focusId)locate(focusId)
    prevFocus.current=focusId
  },[focusId])
  useEffect(()=>{
    if(!maxed)return
    const fn=(e:KeyboardEvent)=>{if(e.key==='Escape')maximize(false)}
    document.body.classList.add('full-open')
    window.addEventListener('keydown',fn)
    return ()=>{window.removeEventListener('keydown',fn);document.body.classList.remove('full-open')}
  },[maxed])
  function begin(e:PointerEvent<HTMLDivElement>){
    suppress.current=false
    if(e.pointerType!=='mouse'||e.button!==0)return
    const el=viewport.current!
    drag.current={x:e.clientX,y:e.clientY,left:el.scrollLeft,top:el.scrollTop,id:e.pointerId,pan:false}
  }
  function move(e:PointerEvent<HTMLDivElement>){
    const d=drag.current
    if(!d||!e.buttons||d.id!==e.pointerId)return
    const el=viewport.current!, dx=e.clientX-d.x,dy=e.clientY-d.y
    if(!d.pan&&Math.abs(dx)+Math.abs(dy)>4){
      d.pan=true
      suppress.current=true
      el.setPointerCapture(e.pointerId)
      highlight('')
    }
    if(d.pan)el.scrollTo(d.left-dx,d.top-dy)
  }
  function select(e:MouseEvent,id:string){
    if(suppress.current&&e.detail!==0)return
    if(subject&&zoom>=Math.min(.65,natural)){location.hash=planLink(id);return}
    choose(id)
    if(zoom<Math.min(.65,natural))locate(id,natural)
  }
  function collapse(stage:Stage){
    const found=items.find(l=>l.stage===stage)
    if(found)go(found.id)
    setFold(fold.includes(stage)?fold.filter(s=>s!==stage):[...fold,stage])
  }
  function showGoal(){
    const visible=last.filter(id=>board.byId.has(id))
    const id=visible[(visible.indexOf(chosen)+1)%visible.length]
    if(!id)return
    choose(id)
    locate(id,natural)
  }
  const mapScale=Math.min((compact?106:145)/board.width,44/board.height)
  const overflow=board.width*zoom>size.w+3||board.height*zoom>size.h+3
  const bars=board.groups
  return <div className={'tech'+(maxed?' full-tree':'')+(compact?' compact-board':'')}>
    <div className="tech-top">
      <div className="key">
        <span><i className="green"/>已会</span>
        <span><i className="blue"/>可学习</span>
        <span><LockKeyhole size={13}/>待解锁</span>
        {target&&<span><Crown size={14}/>目标</span>}
      </div>
      <div className="tree-tools">
        <button className="fold-all" aria-label={fold.length?'展开所有阶段':'收起所有阶段'} onClick={()=>{setFold(fold.length?[]:bars.map(b=>b.stage));setZoom(natural);choose('');highlight('');viewport.current?.scrollTo(0,0)}}>{fold.length?<UnfoldHorizontal size={15}/>:<FoldHorizontal size={15}/>}{fold.length?'全部展开':'收起阶段'}</button>
        <button aria-label="缩小" title="缩小" onClick={()=>changeZoom(zoom-.13)}><Minus size={16}/></button>
        <button aria-label="还原大小" title="还原大小" onClick={()=>changeZoom(1)}>{Math.round(zoom*100)}%</button>
        <button aria-label="放大" title="放大" onClick={()=>changeZoom(zoom+.13)}><Plus size={16}/></button>
        <button aria-label="适应全图" title="适应全图" onClick={()=>changeZoom(fit)}><Scan size={16}/></button>
        <button aria-label="定位当前知识点" title="定位当前知识点" onClick={()=>{choose('');locate(focusId,natural)}}><Crosshair size={16}/></button>
        {target&&<button aria-label="定位目标知识点" title="定位目标知识点，重复点击切换多个目标" onClick={showGoal}><Crown size={16}/></button>}
        <button aria-label={full?'退出全屏':'全屏查看科技树'} title="切换全屏" onClick={onFull??(()=>maximize(!maxed))}>{full?<X size={17}/>:<Maximize size={15}/>}</button>
      </div>
    </div>
    {children}
    <div className="era-clip">
      <div className="eras" style={{width:board.width*zoom,transform:'translateX('+(side-view.x)+'px)'}}>
        {bars.map(g=>{
          const units=g.last-g.col+1
          const width=(units*stepX-4-(g.col===0?18:0)-(g.last===bars.at(-1)!.last?18:0))*zoom
          const left=Math.max(0,g.col*stepX-18)*zoom
          return <div key={g.stage} style={{...tint(stageColors[g.stage]),width,left}} className={'era'+(width<140?' small-era':'')}>
            <button title={(g.folded?'展开':'收起')+g.stage+'阶段'} aria-expanded={!g.folded} aria-label={(g.folded?'展开':'收起')+g.stage+'阶段'}
              style={{marginLeft: Math.max(0,Math.min(width-165,view.x-side-left))}} onClick={()=>collapse(g.stage)}>
              {g.folded?<ChevronRight size={16}/>:<ChevronDown size={16}/>}<b>{g.stage}</b><span>{ages[g.stage]||g.count+' 个知识点'}</span>
              {width>315&&!compact&&!ages[g.stage]&&<em>{units} 列</em>}
            </button>
          </div>
        })}
      </div>
    </div>
    <div className="board">
      <div className="board-window" ref={viewport} role="region" aria-label="可拖动的学习科技树" tabIndex={0}
        onScroll={e=>setView({x:e.currentTarget.scrollLeft,y:e.currentTarget.scrollTop})}
        onPointerDown={begin} onPointerMove={move} onPointerUp={()=>drag.current=null} onPointerCancel={()=>drag.current=null}>
        <div className="graph-frame" style={{width:board.width*zoom,height:board.height*zoom,marginLeft:side,marginTop:top}}>
          <div className="tech-graph" style={{width:board.width,height:board.height,transform:'scale('+zoom+')'}}>
            {bars.map(g=><div key={g.stage} className="era-shade" style={{...tint(stageColors[g.stage]),left:g.col*stepX-18,width:(g.last-g.col+1)*stepX}}/>)}
            <svg className="wires" width={board.width} height={board.height} aria-hidden="true">
              <defs>{['normal','bright','pass'].map((s,i)=><marker key={s} id={'head-'+s} viewBox="0 0 12 12" markerWidth="3.7" markerHeight="3.7" refX="11" refY="6" orient="auto">
                <path d="M0 0 L12 6 L0 12 L2.7 6 Z" fill={['#667fa5','#335ef3','#15936b'][i]}/></marker>)}</defs>
              {wires.map(({a,b,line,track,weight})=><g key={a+':'+b} data-from={a} data-to={b} className={focus&&track==='normal'?'arc-fade':weight>3?'arc-long':''}>
                <path d={line} fill="none" className="arc-edge"/>
                <path d={line} fill="none" className={'arc '+track} markerEnd={'url(#head-'+track+')'}/>
              </g>)}
            </svg>
            {board.nodes.map(({l,x,y,folded,span,stage:era})=>{
              const {Icon,color}=symbol(l),finish=last.includes(l.id),kind=state(l)
              const pos={left:x-tileWidth/2,top:y-tileHeight/2,width:tileWidth,height:tileHeight}
              if(folded)return <button type="button" className="skill folded" key={l.id} onClick={()=>collapse(era)} style={{...tint(stageColors[era]),...pos}}>
                <GraduationCap size={26}/><span><strong>{era}</strong><small>{span} 个知识点</small></span><Plus size={16}/>
              </button>
              return <button type="button" key={l.id} data-skill={l.id}
                className={['skill',kind,chosen===l.id?'chosen':'',finish?'final-skill':'',focus&&related.has(l.id)?'connected':''].join(' ')}
                style={{...tint(color),...pos}}
                title={l.title+' · '+gradeLabel(l)+' · '+desc[kind]+(subject?' · 查看学习路径':'')}
                aria-label={l.title+'，'+gradeLabel(l)+'，'+desc[kind]}
                aria-description={l.needs.length?'直接前置有'+l.needs.map(k=>cardTitle(school.points.get(k)!)).join('、'):'可以从这里开始'}
                aria-pressed={subject?undefined:chosen===l.id}
                onClick={e=>select(e,l.id)}
                onMouseEnter={()=>highlight(l.id)} onMouseLeave={()=>highlight('')} onFocus={()=>highlight(l.id)} onBlur={()=>highlight('')}>
                <span className="skill-emblem"><Icon size={23} strokeWidth={2.1}/>
                  <i className="status-chip">{kind==='learned'?<Check size={11}/>:kind==='available'?<ArrowRight size={10}/>:kind==='waived'?<SkipForward size={10}/>:<LockKeyhole size={10}/>}</i>
                </span>
                <span className="skill-copy"><strong>{cardTitle(l)}</strong>
                  <small className={Array.isArray(l.grade)?'range-grade':''}>{ages[l.stage]?gradeLabel(l):<>{areas[l.subject].name.length<5&&<Clock3 size={12}/>}{l.minutes} 分钟 · {areas[l.subject].name}</>}</small></span>
                {finish&&<span className="crown"><Crown size={13} fill="#ffe29c"/></span>}
              </button>
            })}
          </div>
        </div>
      </div>
      {overflow&&<div className="mini-position">
        <button aria-label="查看左侧分支" title="查看左侧分支" disabled={view.x<=1} onClick={()=>viewport.current?.scrollBy({left:-stepX*zoom*Math.max(1,across-1),behavior:'smooth'})}><ChevronLeft size={16}/></button>
        <svg aria-hidden="true" width={board.width*mapScale} height={Math.max(13,board.height*mapScale)} viewBox={'0 0 '+board.width+' '+board.height} preserveAspectRatio="none" onClick={e=>{
          const r=e.currentTarget.getBoundingClientRect();center((e.clientX-r.left)*board.width/r.width,(e.clientY-r.top)*board.height/r.height)
        }}>
          {board.lines.map(w=><path key={w.a+w.b} d={w.line} fill="none" stroke="#bcc9de" strokeWidth={1/mapScale}/>)}
          {board.nodes.map(n=><rect key={n.l.id} x={n.x-83} y={n.y-28} width={166} height={56} rx="14"
            fill={known.has(n.l.id)?'#1b9b73':n.l.id===chosen?'#305ce5':'#93a5c7'}/>)}
          <rect x={view.x/zoom} y={view.y/zoom} width={Math.min(board.width,size.w/zoom)} height={Math.min(board.height,size.h/zoom)}
            fill="#345eee18" stroke="#486de8" strokeWidth={1.5/mapScale}/>
        </svg>
        <button aria-label="查看右侧分支" title="查看右侧分支" disabled={board.width*zoom-size.w-view.x<2} onClick={()=>viewport.current?.scrollBy({left:stepX*zoom*Math.max(1,across-1),behavior:'smooth'})}><ChevronRight size={16}/></button>
      </div>}
    </div>
    {subject&&<div className="board-help">
      {over?<span className="branch-information">
        <b>{cardTitle(over)}</b>
        <span>{over.needs.length?'直接前置 · '+over.needs.map(key=>cardTitle(school.points.get(key)!)).join('、'):'可以从这里开始'}</span>
      </span>:<>
        <span>{overflow?'拖动查看分支，':''}点击知识点规划路径</span>
        {lesson&&<a className="plain-link" href={planLink(lesson.id)}>{lesson.title} <ArrowRight size={15}/></a>}
        {!lesson&&<span title={ageHint}>箭头由基础指向进阶</span>}
      </>}
    </div>}
    {target&&lesson&&<div className="node-readout">
      <div>
        <small className="inline">{last.includes(lesson.id)&&<Flag size={13}/>}{areas[lesson.subject].name} · {gradeLabel(lesson,true)} · {lesson.minutes} 分钟</small>
        <h3>{lesson.title}{state(lesson)==='learned'&&<BadgeCheck size={18} color="#149568"/>}</h3>
        {gap.length&&available(lesson)?<p>先修还差 {gap.length} 项 {gap.map(n=><button type="button" key={n} onClick={()=>{choose(n);locate(n,1)}}>{school.points.get(n)!.title}</button>)}</p>:
          <p>{known.has(lesson.id)?data.learnt[lesson.id].how==='quiz'?'已通过自测':'已标记为会':ready(lesson)?'前置条件已满足，可以开始。':'当前路径已略过，可随时复习。'}</p>}
        {ahead.length>0&&<p className="uses">下一步用在 {ahead.map(l=><button type="button" key={l.id} title={l.title} onClick={()=>{choose(l.id);locate(l.id,natural)}}>{cardTitle(l)}<ArrowRight size={12}/></button>)}</p>}
      </div>
      <div className="tree-node-actions">
        <a className="btn primary" href={lessonLink(lesson.id,target)}>{ready(lesson)?'进入课堂':available(lesson)?'直接试学':'复习'}<ArrowRight size={15}/></a>
        <button className="plain-link" onClick={()=>{mark(lesson.id,known.has(lesson.id)?undefined:'self');choose('')}}>{known.has(lesson.id)?<><RotateCcw size={14}/>撤销已会</>:<><Check size={14}/>我会了</>}</button>
        {lesson.id!==target&&<a className="plain-link" href={planLink(lesson.id)}>单独规划<ArrowUpRight size={13}/></a>}
      </div>
    </div>}
  </div>
}

export function PathTree({route,target,whole,display}:{route:RoutePlan,target:string,whole:boolean,display:(all:boolean)=>void}) {
  const pruned=!!route.pending.length&&route.pending.length<route.all.length
  const skipped=route.all.length-route.pending.length
  return <>
    {pruned&&<div className="tree-filter">
      <span>{whole?'完整路径 · '+route.all.length+' 个知识点':'待学 '+route.pending.length+' 步 · 已隐藏 '+skipped+' 步'}</span>
      <button className="plain-link" onClick={()=>display(!whole)}>{whole?'只看待学':'查看完整路径'}</button>
    </div>}
    <Board route={route} items={pruned&&!whole?route.pending:route.all} target={target}/>
  </>
}

export function SubjectTree({subject,isFull,onFull,requested,grade,change}:{subject:Subject,isFull:boolean,onFull:()=>void,requested:string,grade:number,change:(stage:string,grade?:number)=>void}){
  const all=forSubject(subject).lessons
  const sets=stages.map(s=>({s,list:all.filter(l=>l.stage===s)})).filter(t=>t.list.length)
  const fallback=sets.find(t=>t.s==='小学'&&t.list.length>4)?.s??sets.find(t=>t.list.length>=6)?.s??sets[0].s
  const active=requested==='all'?'':sets.find(t=>t.s===requested)?.s??(grade?all.find(l=>includesGrade(l,grade))?.stage:undefined)??fallback
  const items=useMemo(()=>{
    const scope=active?all.filter(l=>l.stage===active&&(!grade||includesGrade(l,grade))):all
    const direct=scope.flatMap(l=>l.needs.map(id=>school.points.get(id)!))
    return Array.from(new Set([...scope,...direct]))
  },[active,subject,grade])
  const choices=active==='小学'?[1,2,3,4,5,6]:active==='初中'?[7,8,9]:[]
  const gradesHere=choices.filter(n=>all.some(l=>l.stage===active&&includesGrade(l,n)))
  return <section className="subject-tree">
    <div className="stage-switch" aria-label="按学段展开">
      <button aria-pressed={!active} onClick={()=>change('all')}>全部学段</button>
      {sets.map(({s,list})=><button key={s} aria-pressed={active===s} title={ages[s]||s} onClick={()=>change(s)}>{s}<small>{list.length}</small></button>)}
    </div>
    <Board key={subject+active+grade} items={items} subject={subject} stage={active} grade={grade} isFull={isFull} onFull={onFull}>
    {gradesHere.length>0&&<div className="grade-switch" aria-label="展开年级">
      <button aria-pressed={!grade} onClick={()=>change(active)}>全部年级</button>
      {gradesHere.map(n=><button key={n} aria-pressed={grade===n} title={years[n]+' · '+ageLabel(n)} onClick={()=>change(active,n)}>{years[n]}<span>{ageLabel(n).replace('约 ','')}</span></button>)}
    </div>}
    </Board>
  </section>
}
