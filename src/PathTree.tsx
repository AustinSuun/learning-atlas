import {useEffect,useLayoutEffect,useMemo,useRef,useState} from 'react'
import type {PointerEvent,MouseEvent,ReactNode} from 'react'
import { ArrowRight, ArrowUpRight, BadgeCheck, ChevronDown, ChevronLeft, ChevronRight, ChevronUp, Check, Clock3, Crosshair, Crown, Flag, FoldHorizontal, GraduationCap, LockKeyhole, Maximize, Minus, Plus, RotateCcw, Scan, SlidersHorizontal, SkipForward, UnfoldHorizontal, X } from 'lucide-react'
import type {RoutePlan} from './graph'
import {endpoints} from './graph'
import {ageHint,ages,gradeLabel,years,ageLabel,includesGrade} from './ages'
import {useStudy} from './progress'
import {lessonLink,planLink} from './route'
import {areas} from './subjects'
import type {Point as Lesson,Stage,Subject} from './model'
import {stages} from './model'
import {school,forSubject} from './core'
import {placeNodes,stepX,stepY,tileHeight,tileWidth} from './layout'
import {useTreeSize,useTreeView} from './useTreeView'
import {rowPitch} from './treeView'
import {TreeOverview} from './TreeOverview'
import {symbol} from './skillIcons'
import {cardTitle} from './labels'
import {stageColors,tint} from './ui'
import './tree.css'
import './badges.css'

type Position={x:number,y:number}
type Options={items:Lesson[],subject?:Subject,stage?:Stage|'',grade?:number,route?:RoutePlan,target?:string,onFull?:()=>void,isFull?:boolean,navigation?:ReactNode,children?:ReactNode}
function Board({items,subject,stage,grade,route,target,onFull,isFull,navigation,children}:Options){
  const {known,mark,data}=useStudy()
  const last=target?endpoints(school.ends.get(target)!):[]
  const drag=useRef<(Position&{id:number,pan:boolean,left:number,top:number})|null>(null)
  const suppress=useRef(false)
  const [maxed,maximize]=useState(false)
  const full=isFull||maxed
  const [filters,showFilters]=useState(false)
  const [selected,choose]=useState('')
  const [hot,highlight]=useState('')
  const [fold,setFold]=useState<Stage[]>([])
  const [destination,go]=useState<{id:string,scale?:number}|'fold'|'restore'|null>(null)
  const ids=items.map(v=>v.id).join(',')
  const screen=useTreeSize()
  const pitch=subject?rowPitch(screen.size.outerH):stepY
  const board=useMemo(()=>placeNodes(items,new Set(fold),!!subject,pitch),[ids,fold,subject,pitch])
  const group=board.groups.find(g=>g.stage===stage)
  const available=(l:Lesson)=>route?route.active.has(l.id):!known.has(l.id)
  const ready=(n:Lesson)=>available(n)&&n.needs.every(pre=>route?!route.active.has(pre):known.has(pre))
  const focusId=route?(route.pending[0]?.id??last[0]):(items.find(v=>v.subject===subject&&ready(v))??items[0]).id
  const chosen=selected&&board.byId.has(selected)?selected:subject?'':focusId
  const lesson=chosen?school.points.get(chosen):undefined
  const atYear=grade&&board.nodes.find(n=>n.l.subject===subject&&includesGrade(n.l,grade))
  // 窄屏能放下两列，定位年级时让起始列和下一列都完整露出。
  const initial=atYear?{x:atYear.x+(screen.size.w<530?stepX/2:0),y:atYear.y}
    :route&&(known.size||route.skipped.length)?board.byId.get(focusId):undefined
  const {viewport,view,size,zoom,side,top,across,natural,minimum,maximum,center,changeZoom,fitAll,snapshot,restore,onScroll,onKeyDown}=useTreeView({
    board,subject:!!subject,reset:ids,start:group&&group.col>1?group.col-1:0,initial,
  },screen)
  const saved=useRef<{view:ReturnType<typeof snapshot>,selected:string}|null>(null)
  const compact=size.w<530
  const overview=zoom<Math.min(.65,natural)
  const tiny=zoom<.42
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
  function locate(id:string,scale?:number){
    const n=board.byId.get(id)
    if(!n)return
    if(n.folded){
      go({id,scale})
      setFold(fold.filter(s=>s!==n.stage))
      return
    }
    center(n.x,n.y,scale)
  }
  useLayoutEffect(()=>{
    if(destination==='fold'||destination==='restore'){
      if(destination==='restore'){
        const before=saved.current
        restore(before?.view)
        choose(before?.view.reset===ids?before.selected:'')
        saved.current=null
      }else fitAll()
      go(null)
    }else if(destination){
      const n=board.byId.get(destination.id)
      if(n)center(n.x,n.y,destination.scale)
      go(null)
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
  function zoomBackground(e:MouseEvent<HTMLDivElement>){
    if(!subject||!overview||suppress.current||(e.target as Element).closest('.skill'))return
    const el=e.currentTarget
    const r=el.getBoundingClientRect()
    const x=(el.scrollLeft+e.clientX-r.left-side)/zoom
    const y=(el.scrollTop+e.clientY-r.top-top)/zoom
    choose('')
    center(x,y<0||y>board.height?board.height/2:y,natural)
  }
  function miniPan(e:PointerEvent<SVGSVGElement>){
    if(e.type==='pointerdown')e.currentTarget.setPointerCapture(e.pointerId)
    if(!e.currentTarget.hasPointerCapture(e.pointerId))return
    const r=e.currentTarget.getBoundingClientRect()
    center((e.clientX-r.left)*board.width/r.width,(e.clientY-r.top)*board.height/r.height)
  }
  function select(e:MouseEvent,id:string){
    if(suppress.current&&e.detail!==0)return
    if(subject&&!overview){location.hash=planLink(id);return}
    choose(id)
    if(overview)locate(id,natural)
  }
  function collapse(stage?:Stage){
    const next=stage?(fold.includes(stage)?fold.filter(s=>s!==stage):[...fold,stage]):fold.length?[]:bars.map(b=>b.stage)
    if(!fold.length)saved.current={view:snapshot(),selected}
    if(!next.length)go('restore')
    else if(!stage){go('fold');choose('')}
    else{
      const found=board.nodes.find(n=>n.stage===stage)
      if(found)go({id:found.l.id})
    }
    highlight('')
    setFold(next)
  }
  function showGoal(){
    const visible=last.filter(id=>board.byId.has(id))
    const id=visible[(visible.indexOf(chosen)+1)%visible.length]
    if(!id)return
    choose(id)
    locate(id,natural)
  }
  const overflowX=board.width*zoom>size.w+3,overflowY=board.height*zoom>size.h+3
  const vertical=overflowY&&(!overflowX||subject&&size.w>760)
  const pageHeight=Math.max(pitch*zoom,size.h-pitch*zoom)
  // 小地图横纵分别缩放，长列也有足够的拖动范围。
  const miniWidth=Math.min(compact?96:subject?190:145,Math.max(96,board.width/stepX*15))
  const miniHeight=subject?24:Math.max(16,Math.min(44,miniWidth*board.height/board.width))
  const bars=board.groups
  const legend=<div className="key">
        <span><i className="green"/>已会</span>
        <span><i className="blue"/>可学习</span>
        <span><LockKeyhole size={13}/>待解锁</span>
        {target&&<span><Crown size={14}/>目标</span>}
      </div>
  // 平移只需要更新阶段条和缩略图视框，卡片、连线、缩略图底图可复用。
  const diagram=useMemo(()=><>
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
        title={subject&&overview?undefined:l.title+' · '+gradeLabel(l)+' · '+desc[kind]+(subject?' · 查看学习路径':'')}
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
  </>,[board,wires,focus,known,route,chosen,target,subject,zoom,size])
  const miniContent=useMemo(()=><>
    {board.lines.map(w=><path key={w.a+w.b} d={w.line} fill="none" stroke="#c9d4e8" strokeWidth=".7" vectorEffect="non-scaling-stroke"/>)}
    {board.nodes.map(n=><rect key={n.l.id} x={n.x-83} y={n.y-28} width={166} height={56} rx="14"
      fill={known.has(n.l.id)?'#1b9b73':n.l.id===chosen?'#305ce5':'#93a5c7'}/>)}
  </>,[board,known,chosen])
  const miniMap=(overflowX||overflowY)&&<div className="mini-position">
        {overflowX&&<button aria-label="查看左侧分支" title="查看左侧分支" disabled={view.x<=1} onClick={()=>viewport.current?.scrollBy({left:-stepX*zoom*Math.max(1,across-1),behavior:'smooth'})}><ChevronLeft size={16}/></button>}
        {vertical&&<button aria-label="查看上方分支" title="查看上方分支" disabled={view.y<=1} onClick={()=>viewport.current?.scrollBy({top:-pageHeight,behavior:'smooth'})}><ChevronUp size={16}/></button>}
        <svg aria-hidden="true" width={miniWidth} height={miniHeight} viewBox={'0 0 '+board.width+' '+board.height} preserveAspectRatio="none" onPointerDown={miniPan} onPointerMove={miniPan}>
          <title>点击或拖动小地图快速定位</title>
          {miniContent}
          <rect x={view.x/zoom} y={view.y/zoom} width={Math.min(board.width,size.w/zoom)} height={Math.min(board.height,size.h/zoom)}
            fill="#345eee18" stroke="#486de8" strokeWidth="1.5" vectorEffect="non-scaling-stroke"/>
        </svg>
        {vertical&&<button aria-label="查看下方分支" title="查看下方分支" disabled={board.height*zoom-size.h-view.y<2} onClick={()=>viewport.current?.scrollBy({top:pageHeight,behavior:'smooth'})}><ChevronDown size={16}/></button>}
        {overflowX&&<button aria-label="查看右侧分支" title="查看右侧分支" disabled={board.width*zoom-size.w-view.x<2} onClick={()=>viewport.current?.scrollBy({left:stepX*zoom*Math.max(1,across-1),behavior:'smooth'})}><ChevronRight size={16}/></button>}
      </div>
  return <div className={'tech'+(maxed?' full-tree':'')+(compact||zoom<.91?' compact-board':'')+(overview?' overview':'')+(tiny?' tiny-graph':'')}>
    <div className="tech-top">
      {navigation??legend}
      {subject&&<button type="button" className="filter-toggle" title="切换学段和年级" aria-label="切换学段和年级" aria-expanded={filters} onClick={()=>showFilters(!filters)}><SlidersHorizontal size={16}/><span>学段与年级</span></button>}
      <div className="tree-tools">
        <button className="fold-all" title={fold.length?'展开所有阶段':'收起所有阶段'} aria-label={fold.length?'展开所有阶段':'收起所有阶段'} onClick={()=>collapse()}>{fold.length?<UnfoldHorizontal size={15}/>:<FoldHorizontal size={15}/>}{fold.length?'全部展开':'收起阶段'}</button>
        <button aria-label="缩小" title="缩小 (−)" disabled={zoom<=minimum+.001} onClick={()=>changeZoom(zoom-.12)}><Minus size={16}/></button>
        <button aria-label="还原大小" title="还原到 100% (0)" className="zoom-value" onClick={()=>changeZoom(1)}>{Math.round(zoom*100)}%</button>
        <button aria-label="放大" title="放大 (+)" disabled={zoom>=maximum-.001} onClick={()=>changeZoom(zoom+.12)}><Plus size={16}/></button>
        <button aria-label="适应全图" title="适应全图 (F)" onClick={fitAll}><Scan size={16}/>{subject&&<span>全图</span>}</button>
        <button aria-label="定位当前知识点" title="定位当前知识点" onClick={()=>{choose('');locate(focusId,natural)}}><Crosshair size={16}/>{subject&&<span>定位</span>}</button>
        {target&&<button aria-label="定位目标知识点" title="定位目标知识点，重复点击切换多个目标" onClick={showGoal}><Crown size={16}/></button>}
        <button className="full-toggle" aria-label={full?'退出全屏':subject?'全屏查看':'全屏查看科技树'} title={full?'退出全屏 (Esc)':'全屏查看科技树'} onClick={onFull??(()=>maximize(!maxed))}>
          {full?<X size={17}/>:<Maximize size={16}/>}{subject&&<span>{full?'退出全屏':'全屏'}</span>}
        </button>
      </div>
    </div>
    {subject&&<div className={'map-filters'+(filters?' open':'')}>{children}</div>}
    <div className="era-clip">
      <div className="eras" style={{width:board.width*zoom,transform:'translateX('+(side-view.x)+'px)'}}>
        {bars.map(g=>{
          const units=g.last-g.col+1
          const width=(units*stepX-4-(g.col===0?18:0)-(g.last===bars.at(-1)!.last?18:0))*zoom
          const left=Math.max(0,g.col*stepX-18)*zoom
          return <div key={g.stage} style={{...tint(stageColors[g.stage]),width,left}} className={'era'+(width<85?' short-era':width<158?' small-era':'')}>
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
        onScroll={onScroll} onKeyDown={onKeyDown} onClick={zoomBackground} aria-keyshortcuts="+ - 0 f"
        onPointerDown={begin} onPointerMove={move} onPointerUp={()=>drag.current=null} onPointerCancel={()=>drag.current=null}>
        <div className="graph-frame" style={{width:board.width*zoom,height:board.height*zoom,marginLeft:side,marginTop:top}}>
          <div className="tech-graph" style={{width:board.width,height:board.height,transform:'scale('+zoom+')'}}>
            {diagram}
          </div>
        </div>
      </div>
      {overview&&subject&&<TreeOverview board={board} stage={stage} x={side-view.x} y={top-view.y} zoom={zoom} size={size} hot={hot}
        jump={(x,y)=>{choose('');center(x,y,natural)}}/>}
      {!subject&&miniMap}
    </div>
    {subject&&<div className="board-help">
      {legend}
      {over?<span className="branch-information">
        <b>{cardTitle(over)}</b>
        <span>{over.needs.length?'直接前置 · '+over.needs.map(key=>cardTitle(school.points.get(key)!)).join('、'):'可以从这里开始'}</span>
      </span>:<span className="board-hints" title={ageHint}>
        <span className="mouse-hint">拖动画布 · 滚轮缩放</span>
        <span className="touch-hint">滑动查看 · 双指缩放</span>
        <span>{overview?'点击知识点放大查看':'点击知识点规划路径'}</span>
      </span>}
      {miniMap}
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

export function SubjectTree({subject,isFull,onFull,requested,grade,change,navigation}:{subject:Subject,navigation:ReactNode,isFull:boolean,onFull:()=>void,requested:string,grade:number,change:(stage:string,grade?:number)=>void}){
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
    <Board key={subject+active+grade} items={items} subject={subject} stage={active} grade={grade} isFull={isFull} onFull={onFull} navigation={navigation}>
    <div className="stage-switch" aria-label="按学段展开">
      <button aria-pressed={!active} onClick={()=>change('all')}>全部学段</button>
      {sets.map(({s,list})=><button key={s} aria-pressed={active===s} title={ages[s]||s} onClick={()=>change(s)}>{s}<small>{list.length}</small></button>)}
    </div>
    {gradesHere.length>0&&<div className="grade-switch" aria-label="展开年级">
      <button aria-pressed={!grade} onClick={()=>change(active)}>全部年级</button>
      {gradesHere.map(n=><button key={n} aria-pressed={grade===n} title={years[n]+' · '+ageLabel(n)} onClick={()=>change(active,n)}>{years[n]}<span>{ageLabel(n).replace('约 ','')}</span></button>)}
    </div>}
    </Board>
  </section>
}
