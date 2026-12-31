import {createRoot} from 'react-dom/client'
import {lazy, Suspense, useEffect, useRef, useState} from 'react'
import { HelpCircle, Route as Way, Map as MapIcon, NotebookText, Search, ExternalLink, LibraryBig, MousePointerClick } from 'lucide-react'
import {Study, useProgress} from './progress'
import {github} from './subjects'
import { link, useRoute } from './route'
import {Atlas} from './Map'
import {Popup,SearchBox} from './ui'
import { school } from './core'
import {ageHint} from './ages'
import './style.css'

const Pages=lazy(()=>import('./Pages'))
const Campus=lazy(()=>import('./Campus'))
const LabDirectory=lazy(()=>import('./LabDirectory'))
const pages = [['map','知识地图',MapIcon],['campus','学科目录',LibraryBig],['goals','学习路径',Way],['labs','动手课',MousePointerClick],['me','我的学习',NotebookText]] as const

function Header({active,guide,search}:{active:string,guide:()=>void,search:()=>void}){
  return <header className={active==='map'?'top map-header':'top'}><div className="wrap top-in">
    <a className="brand" href="#/" aria-label="超省学习通首页"><img src="./mark.svg" width="37" height="37" alt=""/>超省学习通</a>
    <nav aria-label="主导航">{pages.map(([id,label,Icon])=><a key={id} href={id==='map'?'#/':link(id)} aria-current={active===id?'page':undefined}><Icon size={18}/>{label}</a>)}</nav>
    <div className="tools">
      {active==='map'?<button className="home-search" title="搜索学习目标或知识点 (Ctrl / ⌘ + K)" aria-label="搜索学习目标或知识点" onClick={search}>
        <Search size={17}/><span>今天想学会什么？</span><kbd>Ctrl K</kbd>
      </button>:<button className="icon" title="搜索 (Ctrl K)" aria-label="搜索" onClick={search}><Search size={19}/></button>}
      <button className="guide" onClick={guide} aria-label="使用指南"><HelpCircle size={18}/><span>使用指南</span></button>
      <i/>
      <a href={github} className="repo" target="_blank" rel="noopener noreferrer" aria-label="GitHub 项目仓库"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M12 .5a11.8 11.8 0 0 0-3.73 23c.59.11.81-.25.81-.57v-2.2c-3.3.72-4-1.39-4-1.39-.54-1.36-1.32-1.73-1.32-1.73-1.08-.75.08-.73.08-.73 1.2.09 1.82 1.23 1.82 1.23 1.06 1.81 2.78 1.29 3.46.99.1-.78.42-1.3.76-1.6-2.63-.3-5.4-1.31-5.4-5.85 0-1.3.47-2.35 1.23-3.18-.12-.3-.53-1.51.12-3.15 0 0 1-.32 3.26 1.21 1.9-.53 4.03-.53 5.93 0 2.26-1.53 3.25-1.21 3.25-1.21.66 1.64.25 2.85.12 3.15a4.57 4.57 0 0 1 1.23 3.18c0 4.55-2.77 5.55-5.41 5.84.43.37.81 1.1.81 2.21v3.22c0 .32.22.7.82.58A11.8 11.8 0 0 0 12 .5Z"/></svg><span>GitHub</span><ExternalLink size={13}/></a>
    </div>
  </div></header>
}

function App(){
  const progress=useProgress()
  const route=useRoute()
  const [query,search]=useState<string|null>(null)
  const [guide,showGuide]=useState(false)
  const {hash,id,page}=route
  const previous=useRef('')
  const active=['me','map','campus','labs'].includes(page)?page:page==='learn'&&route.params.get('lab')==='1'?'labs':'goals'
  useEffect(()=>{
    const title=page==='me'&&id==='family'?'家长陪学':page==='me'&&id==='practice'?'短练习':school.ends.get(id)?.title ?? pages.find(([p])=>p===active)?.[1]
    document.title=title+' · 超省学习通'
    if(!(page==='campus'&&previous.current==='campus'&&id==='university'))window.scrollTo(0,0)
    previous.current=page
    search(null)
    showGuide(false)
  },[hash,page,id,active])
  useEffect(()=>{
    function shortcut(e:KeyboardEvent){
      if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){
        e.preventDefault()
        if(!document.querySelector('dialog[open]'))search('')
      }
    }
    window.addEventListener('keydown',shortcut)
    return ()=>window.removeEventListener('keydown',shortcut)
  },[])
  return <Study.Provider value={progress}>
    <Header active={active} guide={()=>showGuide(true)} search={()=>search('')}/>
    {progress.failed&&<div className="warning" role="status">当前浏览器无法保存进度，关闭页面前请在「我的学习」导出记录。</div>}
    {page==='map'?<Atlas route={route}/>:<Suspense fallback={<p className="wrap loading">正在打开课程…</p>}>{page==='campus'?<Campus route={route}/>:page==='labs'?<LabDirectory route={route}/>:<Pages route={route}/>}</Suspense>}
    {page!=='map'&&<footer className="wrap"><span>超省学习通 · 开放在线学校</span><a href={github+'/issues'} target="_blank" rel="noreferrer">反馈与纠错 <ExternalLink size={13}/></a></footer>}
    {query!==null&&<SearchBox value={query} onClose={()=>search(null)}/>}
    {guide&&<Popup title="怎样用超省学习通" onClose={()=>showGuide(false)}>
      <div className="prose">
        <h3>从你想做到的事开始</h3>
        <p>按 Ctrl / ⌘ + K，输入「梯度下降」「用电量」或专业名。输入「四年级数学」「初二物理」可以直接跳到对应的科技树。切换到学科脉络，看看这些知识是怎么发展来的。</p>
        <p>{ageHint}</p>
        <h3>移动和缩放科技树</h3>
        <p>点左上角的学科名换课。拖动画布或右下角的小地图平移，用滚轮或双指缩放。点「全图」查看分支，再点想看的位置放大。点百分比回到 100%。全屏时按 Esc 可以退出。</p>
        <h3>查看路径，跳过已会的内容</h3>
        <p>科技树按学习顺序展开学段，箭头从前置知识指向进阶内容。选择顶部的学段可以聚焦，点击树上的阶段标题可以收起或展开分支。未解锁的知识点也能直接试学。点开任意一课，路径会从目标往前找出需要的基础，跨学科合并重复步骤。</p>
        <h3>边学边试</h3>
        <p>在「设定起点」里可以从熟悉的学段开始，或者只学目标。去<a className="guide-link" href={link('labs')} onClick={()=>showGuide(false)}>动手课</a>按年级选活动，学前请大人陪同。设备有本机普通话语音时，部分课文和题目可以点按朗读。</p>
        <p>先做基础自测，再换个情境试试。可以自己填数、画图或写下思路。系统只核对数字或选项，思路和笔迹留在本页。卡住时可以要提示、补前置知识，或复制问题去问常用的 AI。</p>
        <h3>和孩子聊一句</h3>
        <p>打开<a className="guide-link" href={link('me','family')} onClick={()=>showGuide(false)}>家长陪学</a>，看看这一课能问什么、听孩子怎么讲。也可以<a className="guide-link" href={link('me','family',{choose:'1'})} onClick={()=>showGuide(false)}>找课试做</a>，先读例子、试试不同答案，看看怎样提示。这里不改变学习记录。</p>
        <p>在<a className="guide-link" href={link('me','family',{try:'psychology-help'})} onClick={()=>showGuide(false)}>亲子活动</a>里可以一起贴画、讲故事，随时暂停或交换角色。</p>
        <h3>带走学习记录</h3>
        <p>进度、最近的练习结果、主动保存的挑战草稿和陪学小记都留在当前浏览器里。共用浏览器的人能看到这些内容。换设备或清除数据前，可到「我的学习」导出备份。分享路径链接不会带上个人记录。</p>
        <a className="btn primary" href={link('goals')} onClick={()=>showGuide(false)}>浏览学习路径</a>
        <a className="btn ghost" href={github+'/issues'} target="_blank" rel="noreferrer">反馈与纠错 <ExternalLink size={13}/></a>
      </div>
    </Popup>}
  </Study.Provider>
}
const root=import.meta.hot?.data.root??createRoot(document.getElementById('root')!)
if(import.meta.hot)import.meta.hot.data.root=root
root.render(<App/>)
