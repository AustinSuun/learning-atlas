import {useState, type ReactNode} from 'react'
import {ArrowLeftRight, ArrowRight, Check, Hand, Hourglass, RefreshCw, Ticket} from 'lucide-react'
import './youngCommunity.css'

function Board({title,children,feedback,done=false,action}:{title:string,children:ReactNode,feedback:string,done?:boolean,action?:ReactNode}){
  return <div className="yc-lab">
    <strong className="yc-title">{title}</strong>
    {children}
    <div className="yc-foot">
      <p role="status" aria-atomic="true" className={done?'yc-done':undefined}>{feedback}</p>
      {action}
    </div>
  </div>
}

const bears=['白熊','灰熊']
function Bear({gray=false,happy=false}:{gray?:boolean,happy?:boolean}){
  const fur=gray?'#9baec8':'#fffdf7'
  const edge=gray?'#526686':'#84644b'
  return <svg width="96" height="82" viewBox="0 0 96 82" aria-hidden="true" className="yc-bear">
    <g fill={fur} stroke={edge} strokeWidth="2.5" strokeLinejoin="round">
      <circle cx="20" cy="20" r="15"/><circle cx="76" cy="20" r="15"/>
      <g fill="#ffbdad" stroke="none"><circle cx="20" cy="20" r="8"/><circle cx="76" cy="20" r="8"/></g>
      <path d="M8 48C8 25 25 12 48 12S88 25 88 48C88 68 72 76 48 76S8 68 8 48Z"/>
    </g>
    <ellipse cx="48" cy="55" rx="17" ry="13" fill={gray?'#e5edf9':'#ffecd5'}/>
    <g fill="#26384a">
      {happy?<path d="M25 42q4-7 9 0m28 0q4-7 9 0" stroke="#26384a" strokeWidth="3.4" strokeLinecap="round" fill="none"/>:
        <><ellipse cx="30" cy="40" rx="3.3" ry="4.5"/><ellipse cx="66" cy="40" rx="3.3" ry="4.5"/></>}
      <path d="M42 48Q48 45 54 48Q54 54 48 54Q42 54 42 48"/>
      <path d="M48 53V57M41 57q3 6 7 0q4 6 7 0" stroke="#26384a" fill="none" strokeWidth="2" strokeLinecap="round"/>
    </g>
    <g fill="#fa9887"><ellipse cx="23" cy="51" rx="6" ry="3"/><ellipse cx="73" cy="51" rx="6" ry="3"/></g>
  </svg>
}

function Star({x,y,r=1}:{x:number,y:number,r?:number}){
  return <path transform={'translate('+x+' '+y+') scale('+r+')'} d="M0-12 3.7-4.5 12-3.8 6 2 7 11 0 7-7 11-6 2-12-3.8-3.7-4.5Z" fill="#ffd45c" stroke="#b76c1e" strokeWidth="1.6" strokeLinejoin="round"/>
}

function Hills(){
  return <>
    <rect width="200" height="136" fill="#d3eeff"/>
    <circle cx="157" cy="28" r="16" fill="#ffcd65"/>
    <path d="M5 32Q2 22 14 22Q21 7 35 17Q49 13 52 27H67Q75 33 66 35H6Z" fill="white"/>
    <path d="M0 80Q29 38 77 63T154 60Q181 49 200 56V128H0Z" fill="#bce6c2"/>
    <path d="M0 82Q27 67 60 79T136 78Q175 58 200 74V136H0Z" fill="#85c69c"/>
  </>
}

function Ride({boat,riding}:{boat:boolean,riding:boolean}){
  return <svg viewBox="0 0 200 136" className="yc-ride" aria-hidden="true">
    <Hills/>
    {boat?<><path d="M0 82Q50 79 106 85T200 81V136H0Z" fill="#74cbe5"/>
      <path d="M12 93h25m118 7h30M21 121h31m72 5h45" stroke="#d8f7ff" strokeWidth="4" strokeLinecap="round"/>
      <g className={riding?'yc-set-sail':undefined}>
        <path d="M100 91V13" stroke="#6b4c38" strokeWidth="4" strokeLinecap="round"/>
        <path d="M98 14H74L81 20 74 26H98Z" fill="#e45642"/>
        <path d="M106 27Q144 43 155 78H106Z" fill="#fffdf4" stroke="#7595af" strokeWidth="2" strokeLinejoin="round"/>
        <path d="M106 27Q124 35 136 48H106Z" fill="#ff9677"/>
        <path d="M94 35Q64 62 49 77H94Z" fill="#ffcf66" stroke="#be802c" strokeWidth="2" strokeLinejoin="round"/>
        {riding&&<g transform="translate(44 46) scale(.5)"><Bear happy/></g>}
        <path d="M31 89H168L148 111H64Q43 110 31 89Z" fill="#3461bb" stroke="#234581" strokeWidth="2"/>
        <path d="M29 86H171" stroke="#fd724c" strokeWidth="7" strokeLinecap="round"/>
        {[77,101,125].map(cx=><circle key={cx} cx={cx} cy="99" r="4.5" fill="#f8fcff"/>)}
      </g>
      <path d="M47 113q8 8 16 0q8 8 16 0m2 0q8 8 16 0q8 8 16 0" stroke="white" fill="none" strokeWidth="3" strokeLinecap="round"/></>:
      <><path d="M0 109H200V136H0Z" fill="#e7d4a8"/>
        <path d="M0 114H200M0 128H200" stroke="#94714c" strokeWidth="4"/>
        {[12,37,62,87,112,137,162,187].map(x=><rect key={x} x={x} y="116" width="9" height="10" fill="#b68c61"/>)}
        <g className={riding?'yc-all-aboard':undefined}>
          <rect x="33" y="32" width="70" height="66" rx="9" fill="#ffb451" stroke="#a05c24" strokeWidth="2"/>
          <rect x="43" y="40" width="48" height="38" rx="6" fill="#e9f9ff" stroke="#905b32" strokeWidth="2"/>
          {riding&&<g transform="translate(45 39) scale(.45)"><Bear happy/></g>}
          <rect x="26" y="23" width="84" height="13" rx="6" fill="#e35b46" stroke="#983e35" strokeWidth="2"/>
          <path d="M136 70V43H159V70Z" fill="#264b7f"/>
          <rect x="130" y="34" width="35" height="12" rx="4" fill="#426895"/>
          <rect x="92" y="59" width="79" height="37" rx="12" fill="#4384cf" stroke="#254e86" strokeWidth="2"/>
          <path d="M112 61V91M126 61V91" stroke="#fef1cc" strokeWidth="5"/>
          <rect x="24" y="88" width="159" height="12" rx="5" fill="#e96448"/>
          {[53,88,146].map(cx=><g key={cx}><circle cx={cx} cy="100" r="14" fill="#2c466c"/><circle cx={cx} cy="100" r="7" fill="#d0e7ff"/></g>)}
        </g></>}
  </svg>
}

function Coupon({used=false}:{used?:boolean}){
  return <svg viewBox="0 0 72 40" aria-hidden="true" className="yc-coupon">
    <path d="M5 2H67Q70 2 70 5V14C61 14 61 26 70 26V35Q70 38 67 38H5Q2 38 2 35V26C11 26 11 14 2 14V5Q2 2 5 2Z" fill={used?'#fffdf5':'#ffda73'} stroke="#ae691f" strokeWidth="2.2"/>
    <path d="M50 4V36" stroke="#ae691f" strokeWidth="2" strokeDasharray="4 4"/>
    {used?<path d="M17 19L25 27 39 13" fill="none" stroke="#137459" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>:<Star x={28} y={20} r={1.05}/>}
  </svg>
}

const rides=['小船','火车']
function Choice(){
  const [supply,give]=useState(1)
  const [visits,play]=useState<number[]>([])
  const [tried,tryAgain]=useState(false)
  const left=supply-visits.length
  const used=[0,1].map(i=>visits.filter(v=>v===i).length)
  function useTicket(i:number){
    if(!left){tryAgain(true);return}
    play([...visits,i])
  }
  function deal(){give(supply===1?2:1);play([]);tryAgain(false)}
  const feedback=!visits.length?(supply===1?'点想玩的地方，交一张券。另一处怎么办？':'这回有两张。点一次交一张，你想怎样分？'):
    left?'还拿着一张，可以再玩一次。想换地方吗？':tried?'小手空了，交出去的券不能再用。换一轮才有新券。':
    supply===1?'券交给了'+rides[visits[0]]+'。想再玩'+rides[1-visits[0]]+'，手里还有券吗？':
    used[0]&&used[1]?'小船、火车各玩了一次，正好用完两张。':rides[visits[0]]+'玩了两次，两张券都交在这里了。'
  return <Board title={supply===1?'一张券，玩一次':'两张券，怎么玩？'} feedback={feedback} done={left===0}
    action={<button type="button" className="yc-btn" onClick={deal} disabled={left>0}><Ticket size={18} aria-hidden="true"/>下一轮领{supply===1?'两':'一'}张</button>}>
    <div className="yc-pocket"><Hand size={20} aria-hidden="true"/>手里 {left} 张
      {Array.from({length:supply},(_,i)=><span className={'yc-slot'+(i>=left?' yc-empty':'')} key={i}>{i<left&&<Coupon/>}</span>)}
    </div>
    <div className="yc-pair">{rides.map((name,i)=><button type="button" key={name} className={'yc-stop'+(used[i]?' yc-active':'')}
      aria-label={'交券坐'+name+'，已玩'+used[i]+'次'} onClick={()=>useTicket(i)}>
      <Ride key={used[i]} boat={i===0} riding={used[i]>0}/>
      <span className="yc-stop-name">{name}</span>
      <span className="yc-paid">{used[i]?Array.from({length:used[i]},(_,n)=><Coupon key={n} used/>):'交 1 张'}</span>
    </button>)}</div>
  </Board>
}

function Picture({leaf}:{leaf:boolean}){
  return <svg className="yc-picture" viewBox="0 0 88 72" aria-hidden="true">
    <rect x="2" y="2" width="84" height="68" rx="11" fill="white" stroke={leaf?'#458a73':'#6c96d0'} strokeWidth="3"/>
    <rect x="8" y="8" width="72" height="56" rx="7" fill={leaf?'#e1f5dc':'#dceeff'}/>
    {leaf?<g stroke="#196a58" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M28 50Q15 22 66 15Q65 51 43 53Q32 54 28 50Z" fill="#58bf84"/>
      <path d="M20 57 53 26M35 45 34 33M43 37 55 38" fill="none"/>
    </g>:<>
      <circle cx="55" cy="26" r="12" fill="#ffbf58"/>
      <path d="M28 51C13 51 15 32 27 32C30 16 52 16 54 32C69 27 77 52 60 51Z" fill="white" stroke="#5285bb" strokeWidth="2.5"/>
    </>}
  </svg>
}

type Intention='keep'|'swap'|null
function Exchange(){
  const [choices,choose]=useState<Intention[]>([null,null])
  const [flipped,flip]=useState(false)
  const [closed,close]=useState(false)
  const refusal=choices.indexOf('keep')
  const agree=choices.every(c=>c==='swap')
  const settled=refusal!==-1||agree
  function decide(i:number,c:Intention){
    choose(choices.map((v,j)=>i===j?c:v))
    if(c==='keep')close(true)
  }
  function act(){
    if(closed){choose([null,null]);close(false)}
    else if(agree){flip(!flipped);close(true)}
  }
  const feedback=refusal>=0?bears[refusal]+'想留下。两张画片都留在原来的小熊手里。':
    closed?'两只都点头才交换。指一指，树叶现在归谁？':agree?'两边都愿意！一起点“换画片”，看看谁拿到了哪张。':
    choices.includes('swap')?'先别拿走画片。问问'+bears[choices.indexOf(null)]+'，你也愿意换吗？':'你演一只，我演另一只。各自点出想换还是想留。'
  return <Board title="你愿意换画片吗？" feedback={feedback} done={closed}
    action={<button type="button" className="yc-btn yc-primary" disabled={!settled} onClick={act}>
      {closed?<RefreshCw size={17} aria-hidden="true"/>:<ArrowLeftRight size={18} aria-hidden="true"/>}{closed?'再问一轮':'换画片'}
    </button>}>
    <div className="yc-pair">{bears.map((name,i)=>{
      const leaf=Boolean(i)!==flipped
      const item=leaf?'树叶':'云朵'
      return <div className="yc-person" key={name} role="group" aria-label={name+'拿着'+item+'卡'}>
        <span className="yc-label">{name}</span>
        <Bear gray={i===1} happy={choices[i]==='swap'||closed}/>
        <span key={item} className="yc-held"><Picture leaf={leaf}/></span>
        <div className="yc-votes">{(['swap','keep'] as const).map(c=><button type="button" key={c}
          aria-label={name+(c==='swap'?'愿意换':'想留着')+item+'卡'} aria-pressed={choices[i]===c} disabled={closed}
          onClick={()=>decide(i,c)}>
          {c==='swap'?<ArrowLeftRight aria-hidden="true" size={18}/>:<Hand aria-hidden="true" size={18}/>}
          {c==='swap'?'想换':'想留'}</button>)}</div>
      </div>
    })}</div>
  </Board>
}

function Tree({x=0,y=0}:{x?:number,y?:number}){
  return <g transform={'translate('+x+' '+y+')'}>
    <path d="M-6 0V-42H6V0Z" fill="#ad7147"/>
    <path d="M0-17V-34L10-44M0-24L-11-36" fill="none" stroke="#92522e" strokeWidth="3"/>
    <path d="M-13-28C-40-19-39-57-23-61C-28-95 18-94 20-64C44-63 37-24 18-26Q2-14-13-28Z" fill="#55b78c" stroke="#248764" strokeWidth="3"/>
    <path d="M-22-49Q-19-57-12-55Q-15-70-2-73" fill="none" stroke="#aae39e" strokeWidth="6" strokeLinecap="round"/>
  </g>
}

function Flower({x,y,size=1}:{x:number,y:number,size?:number}){
  return <g transform={'translate('+x+' '+y+') scale('+size+')'}>
    <path d="M0 26V0M0 18Q6 10 14 12Q12 21 0 20M0 15Q-12 15-13 7Q-4 8 0 15" fill="#3b9a67" stroke="#288357" strokeWidth="2"/>
    {[0,60,120,180,240,300].map(a=><ellipse key={a} transform={'rotate('+a+')'} cy="-9" rx="6.1" ry="8" fill="#ff8164"/>)}
    <circle r="7" fill="#ffe685" stroke="#ae601f" strokeWidth="1.7"/>
  </g>
}

function Cabin({x,y}:{x:number,y:number}){
  return <g transform={'translate('+x+' '+y+')'}>
    <rect x="-35" y="-52" width="70" height="51" rx="4" fill="#fff1d0" stroke="#a67b48" strokeWidth="2.6"/>
    <path d="M-42-51L0-86 42-51Z" fill="#ee785b" stroke="#a54637" strokeWidth="3" strokeLinejoin="round"/>
    <path d="M-26-2V-33Q-15-43-4-33V-2" fill="#5086c5" stroke="#315b92" strokeWidth="2"/>
    <rect x="7" y="-37" width="19" height="20" rx="3" fill="#8ddcef" stroke="#526786" strokeWidth="2"/>
    <path d="M16-37V-17M7-27H26" stroke="white" strokeWidth="2"/>
    <circle cx="-10" cy="-17" r="2" fill="#ffdf90"/>
  </g>
}

function Car({blue=false}:{blue?:boolean}){
  const edge=blue?'#244f9d':'#a04430'
  const paint=blue?'#478bdf':'#fa7959'
  return <g>
    <path d="M6 26Q6 20 13 19L21 17 29 5Q31 2 37 2H62Q68 2 72 8L78 17 89 19Q95 20 95 29V37Q95 42 88 42H12Q5 42 5 37Z" fill={paint} stroke={edge} strokeWidth="2.5" strokeLinejoin="round"/>
    <path d="M26 18L34 7H47V18ZM52 7H62Q65 7 72 18H52Z" fill="#e7f8ff" stroke={edge} strokeWidth="1.6"/>
    <rect x="81" y="24" width="12" height="6" rx="3" fill="#ffe18a"/>
    {[26,72].map(cx=><g key={cx}><circle cx={cx} cy="40" r="11" fill="#273e60"/><circle cx={cx} cy="40" r="5.3" fill="#dce8f4"/></g>)}
    {blue?<path d="M8 28H79" stroke="white" strokeWidth="3.5"/>:<Star x={49} y={30} r={.62}/>}
  </g>
}

function Road(){
  const [goal,rule]=useState(3)
  const [step,advance]=useState(0)
  const [round,pass]=useState(0)
  const [reminder,say]=useState('')
  const finish=step===goal
  const done=round===2
  const driver=round%2
  const target=goal===3?'小屋':'花丛'
  const x=[52,150,248,346]
  function drive(){
    if(finish){say('已经到'+target+'了。把小车交给'+bears[1-driver]+'，再从树下出发。');return}
    say('');advance(step+1)
  }
  function handOver(){
    if(!finish){say('还没到约好的'+target+'。看看小旗在哪里，继续开。');return}
    say('');pass(round+1);advance(0)
  }
  const feedback=done?'两只小熊各开了一趟。试着换一个交车地点。':reminder||
    (finish?'到'+target+'了，轮到谁接车？':!step&&!round?'先约好到哪儿换人。点开一步，从树下出发。':
    bears[driver]+'开车，'+bears[1-driver]+'等着。小车到'+target+'再换手。')
  return <Board title="小车开到哪儿换手？" feedback={feedback} done={done}>
    <div className="yc-controls" role="group" aria-label="约好换手地点">
      {[2,3].map(n=><button type="button" key={n} className="yc-btn" aria-pressed={goal===n}
        disabled={!done&&(round>0||step>0)} onClick={()=>{rule(n);say('');pass(0);advance(0)}}>{n===2?'到花丛':'到小屋'}</button>)}
    </div>
    <svg className="yc-land" viewBox="0 0 400 164" role="img" aria-label={done?'两人都开过小车':
      bears[driver]+'开到'+['大树','小路','花丛','小屋'][step]+'，约好到'+target+'换人'}>
      <rect width="400" height="164" fill="#def3ff"/>
      <path fill="#bfe6bd" d="M0 68Q78 14 174 55Q252 75 316 48T400 61V164H0Z"/>
      <Tree x={49} y={92}/><Cabin x={345} y={93}/>
      <Flower x={220} y={71} size={.75}/><Flower x={242} y={63}/><Flower x={268} y={70} size={.8}/>
      <g transform={'translate('+(x[goal]-47)+' 16)'}><path d="M0 75V0" stroke="#2f4b7c" strokeWidth="4" strokeLinecap="round"/>
        <path d="M0 0H39L30 13 39 26H0Z" fill="#355ad3"/><Star x={15} y={13} r={.73}/></g>
      <rect x="0" y="97" width="400" height="56" fill="#f6e1c1"/>
      <path d="M0 125H400" stroke="white" strokeWidth="4" strokeDasharray="12 9"/>
      {x.map((p,i)=><circle key={p} cx={p} cy="125" r="9" fill={i<=goal?'#5275c4':'#aa987e'} stroke="white" strokeWidth="3"/>)}
      <g className="yc-driving" style={{transform:'translateX('+x[step]+'px)'}}><g transform="translate(-48 95) scale(.95)"><Car blue={driver===1}/></g></g>
    </svg>
    <div className="yc-controls">
      {done?<button type="button" className="yc-btn yc-primary" onClick={()=>{pass(0);say('')}}><RefreshCw size={16} aria-hidden="true"/>再开一趟</button>:
        <><button type="button" className={'yc-btn'+(!finish?' yc-primary':'')} onClick={drive}><Bear gray={driver===1}/>开一步</button>
          <button type="button" className={'yc-btn'+(finish?' yc-primary':'')} onClick={handOver}>交给{bears[1-driver]}</button></>}
    </div>
  </Board>
}

const toyNames=['星星车','条纹车','红球','蓝球']
function Toy({id}:{id:number}){
  const blue=id%2===1
  return <svg className="yc-toy" viewBox="0 0 100 72" aria-hidden="true">
    {id<2?<g transform="translate(0 11)"><Car blue={blue}/></g>:
      <g stroke={blue?'#285698':'#a94b39'} strokeWidth="2.5">
        <circle cx="50" cy="36" r="33" fill={blue?'#598fdc':'#ff8868'}/>
        <path d="M21 20Q48 42 79 20Q85 32 82 42Q50 64 18 42Q15 30 21 20Z" fill="#fff2cc"/>
        {blue?<path d="M18 32Q50 55 82 32" fill="none" strokeWidth="5"/>:<Star x={50} y={41} r={.9}/>}
        <path d="M31 18q6-7 15-8" stroke="white" strokeWidth="5" strokeLinecap="round" fill="none"/>
      </g>}
  </svg>
}

function Sort(){
  const [packed,pack]=useState<number[]>([])
  const [holding,pick]=useState<number|null>(null)
  const [swapped,swap]=useState(false)
  const [target,find]=useState(3)
  const [found,take]=useState(false)
  const [message,say]=useState('')
  const full=packed.length===4
  const boxes=swapped?[1,0]:[0,1]
  const labels=['车','球']
  function put(box:number){
    if(found)return
    if(full){
      if(box===Math.floor(target/2)){take(true);say('')}
      else say('这个箱子画着'+labels[box]+'。想找'+toyNames[target]+'，再看看另一张图。')
      return
    }
    if(holding===null){say('先点一件玩具拿起来，再点它的家。');return}
    if(Math.floor(holding/2)!==box){say('先拿好'+toyNames[holding]+'。这张图是'+labels[box]+'，形状一样吗？');return}
    pack([...packed,holding]);pick(null);say('')
  }
  function next(){
    if(found){pack([]);take(false);find((target+3)%4)}
    swap(!swapped);say('')
  }
  const feedback=found?'找到'+toyNames[target]+'了！箱子换了位置，跟着图也能找到。':message||
    (full?'两箱都盖好了。请伙伴看图找出'+toyNames[target]+'。':holding!==null?'手里是'+toyNames[holding]+'。点画着同一种玩具的箱子。':
      packed.length?'收好 '+packed.length+' 件了。箱子换个位置，还认得吗？':'先拿一件玩具，再点箱子。看看箱子上画了什么。')
  return <Board title={found?'找到了！':full?'请找出'+toyNames[target]:'把玩具送回家'} feedback={feedback} done={found}
    action={<button type="button" className="yc-btn" onClick={next}>{found?<RefreshCw size={17} aria-hidden="true"/>:<ArrowLeftRight size={18} aria-hidden="true"/>}{found?'再收一轮':'交换箱子位置'}</button>}>
    <div className="yc-toys">
      {full?<div className="yc-search"><Toy id={target}/>{found?'拿到':'找一找'}{toyNames[target]}</div>:
        [0,3,2,1].map(id=>packed.includes(id)?<span className="yc-gone" key={id}><Check size={18} aria-hidden="true"/></span>:
          <button type="button" key={id} aria-pressed={holding===id} aria-label={'拿起'+toyNames[id]} onClick={()=>{pick(id);say('')}}><Toy id={id}/></button>)}
    </div>
    <div className="yc-pair">{boxes.map(box=>{
      const items=packed.filter(i=>Math.floor(i/2)===box&&(!found||i!==target))
      const open=!full||found
      return <button type="button" key={box} className={'yc-box'+(!open?' yc-shut':'')} onClick={()=>put(box)} disabled={found}
        aria-label={labels[box]+'箱'+(open?'，里面有'+items.length+'件玩具':'，打开找玩具')}>
        <span className="yc-box-inside">{open&&items.map(i=><Toy key={i} id={i}/>)}</span>
        <span className="yc-box-face"><span><Toy id={box*2}/>{labels[box]}</span></span>
      </button>
    })}</div>
  </Board>
}

function Drum({beats}:{beats:number}){
  return <svg className="yc-drum" viewBox="0 0 130 107" aria-hidden="true">
    <path d="M15 42V84Q65 113 115 84V42" fill="#ec7655" stroke="#a14630" strokeWidth="3"/>
    <path d="M16 87 30 57 47 96 65 61 83 96 100 57 114 87" fill="none" stroke="#ffdd72" strokeWidth="6" strokeLinejoin="round"/>
    <path d="M15 85Q65 111 115 85" stroke="#375f9f" strokeWidth="8" strokeLinecap="round" fill="none"/>
    <ellipse cx="65" cy="43" rx="51" ry="20" fill="#fff3d7" stroke="#375f9f" strokeWidth="6"/>
    {[44,86].map((cx,i)=>i<beats?<Star key={cx} x={cx} y={43} r={.93}/>:<circle key={cx} cx={cx} cy="43" r="10" stroke="#9c7d55" fill="none" strokeDasharray="4 3" strokeWidth="2"/>)}
    <g key={beats} className={beats?'yc-hit':undefined}>
      <path d="M121 6 76 29" stroke="#96532e" strokeWidth="7" strokeLinecap="round"/>
      <circle cx="72" cy="31" r="8" fill="#ffb455" stroke="#a45722" strokeWidth="2.5"/>
    </g>
  </svg>
}

function Drummers(){
  const [turn,give]=useState(0)
  const [beats,tap]=useState(0)
  const [message,say]=useState('')
  const player=turn%2
  const wait=1-player
  const ready=beats===2
  const done=turn>0&&turn%2===0&&beats===0
  function act(i:number){
    say('')
    if(i===player){
      if(ready)say('两颗星都亮了，先把鼓递给拿牌的伙伴。')
      else tap(beats+1)
    }else if(ready){give(turn+1);tap(0)}
    else say(bears[i]+'先拿好等候牌。等伙伴再敲'+(2-beats)+'下就交换。')
  }
  const feedback=message||(done?'每只小熊都敲过两下了！现在谁拿着等候牌？还可以接着玩。':
    ready?'两颗星！点'+bears[wait]+'的牌，让鼓和牌换个地方。':beats?'亮了一颗星，再敲一下。':
      bears[player]+'敲两下鼓，'+bears[wait]+'拿着牌等一等。')
  return <Board title="敲两下，把鼓传给谁？" feedback={feedback} done={done&&!message}>
    <div className="yc-pair">{bears.map((name,i)=><button type="button" key={name} onClick={()=>act(i)}
      className={'yc-person yc-player'+((i===player)!==ready?' yc-active':'')}
      aria-label={name+(i===player?'敲鼓，已经敲了'+beats+'下':'拿着等候牌，申请交换')}>
      <span className="yc-label">{name}</span><Bear gray={i===1} happy={i===player||ready}/>
      <span className="yc-prop" key={turn}>{i===player?<Drum beats={beats}/>:<span className="yc-hour"><Hourglass size={32} aria-hidden="true"/>等候牌</span>}</span>
      <span className="yc-verb">{i===player?'敲鼓 '+beats+'/2':ready?'递牌换鼓':'等一等'}</span>
    </button>)}</div>
  </Board>
}

function Station(){
  return <g>
    <rect x="16" y="32" width="8" height="46" rx="3" fill="#5276a3"/>
    <rect x="76" y="32" width="8" height="46" rx="3" fill="#5276a3"/>
    <path d="M12 10H88L97 33H3Z" fill="#ffbd5b" stroke="#ab5d28" strokeWidth="3" strokeLinejoin="round"/>
    <path d="M9 34H91" stroke="#ed794b" strokeWidth="6" strokeLinecap="round"/>
    <rect x="24" y="54" width="52" height="11" rx="4" fill="#5389d7"/>
    <path d="M31 65V77M69 65V77" stroke="#375e90" strokeWidth="5"/>
    <circle cx="50" cy="23" r="16" fill="#fff9e8" stroke="#3d6189" strokeWidth="3"/>
    <path d="M50 13V23L58 28" fill="none" stroke="#3d6189" strokeWidth="3" strokeLinecap="round"/>
  </g>
}

function Can(){
  return <g stroke="#286c88" strokeWidth="3" strokeLinejoin="round">
    <ellipse cx="20" cy="46" rx="15" ry="18" fill="none" strokeWidth="6"/>
    <path d="M51 53L84 30 90 36 60 69Z" fill="#68c9eb"/>
    <path d="M76 29 90 18 98 39 86 39Z" fill="#ffde76"/>
    <rect x="20" y="29" width="44" height="43" rx="8" fill="#68c9eb"/>
    <path d="M21 29Q42-3 62 29" fill="none" strokeWidth="5"/>
    <Star x={42} y={51} r={1}/>
  </g>
}

const wishes=['开车','搭车站','种花','浇水']
function Wish({id}:{id:number}){
  return <svg className="yc-wish" viewBox="0 0 100 82" aria-hidden="true">
    {id===0?<g transform="translate(0 15)"><Car/></g>:id===1?<Station/>:id===2?<Flower x={48} y={33} size={1.75}/>:<Can/>}
  </svg>
}

function Together({garden,played}:{garden:boolean,played:boolean}){
  return <svg className="yc-land" viewBox="0 0 400 164" role="img"
    aria-label={garden?played?'水洒到花苗上，花开了':'一把水壶和小花苗':played?'小车开到了搭好的车站':'小车和伙伴搭好的车站'}>
    <rect width="400" height="164" fill="#def3ff"/>
    <circle cx="351" cy="32" r="20" fill="#ffce65"/>
    <path fill="#bfe6bd" d="M0 89Q79 40 153 75Q227 103 313 67T400 65V164H0Z"/>
    {garden?<><ellipse cx="241" cy="139" rx="68" ry="13" fill="#c69260"/>
      <g className="yc-can" style={{transform:played?'translate(83px, -4px) rotate(32deg)':'translate(55px, 9px) rotate(0deg)'}}><Can/></g>
      {played?<><g stroke="#3685cb" strokeWidth="5" strokeLinecap="round">
        <path d="M192 78L200 85M207 97L217 104M179 87L186 97M195 109L201 117"/>
      </g><g className="yc-bloom"><Flower x={241} y={80} size={2.2}/></g></>:
        <path d="M241 139V111Q225 115 216 96Q236 94 241 111Q246 84 270 84Q267 109 241 111" fill="#3b9a67" stroke="#288357" strokeWidth="4"/>}
      <Tree x={351} y={141}/></>:
      <><Tree x={76} y={102}/><g transform="translate(245 9) scale(1.25)"><Station/></g>
        <rect y="107" width="400" height="53" fill="#f6dfb7"/>
        <path d="M0 137H400" strokeWidth="3" stroke="white" strokeDasharray="15 10"/>
        <g className="yc-driving" style={{transform:'translate('+(played?255:16)+'px, 96px)'}}><Car/></g></>}
  </svg>
}

function Listen(){
  const [garden,plant]=useState(false)
  const [heard,repeat]=useState(0)
  const [played,play]=useState(false)
  const [message,say]=useState('')
  const ids=garden?[3,2]:[0,1]
  const ready=heard===2
  const current=ids[heard]
  function tell(id:number){
    if(id!==current){say('先听'+bears[heard]+'说。指一指，哪张图和它说的一样？');return}
    repeat(heard+1)
    say('“你想'+wishes[id]+'，对吗？”'+bears[heard]+'点点头。'+(heard?'两个愿望怎样一起玩？':'再听听灰熊。'))
  }
  function act(){
    if(played){plant(!garden);repeat(0)}
    play(!played);say('')
  }
  const feedback=played?(garden?'灰熊种下花，白熊来浇水。说说花有什么变化。':'灰熊搭好车站，白熊开车来接人。两个愿望都用上了！'):
    message||'请大人念小熊的话。你选张图，问“你想做这个，对吗？”'
  return <Board title={ready?'一起玩，试试看':'听一听，把愿望说给它听'} feedback={feedback} done={played}
    action={ready?<button type="button" className="yc-btn yc-primary" onClick={act}>
      {played?<RefreshCw size={17} aria-hidden="true"/>:<ArrowRight size={18} aria-hidden="true"/>}
      {played?'再听一轮':garden?'给花苗浇水':'把车开到车站'}
    </button>:null}>
    <div className="yc-pair">{bears.map((name,i)=><div className={'yc-person yc-speaker'+(heard===i?' yc-active':'')} key={name}>
      <span className="yc-label">{name}</span><Bear gray={i===1} happy={i<heard}/>
      <span className="yc-speech">{heard>=i?<><Wish id={ids[i]}/><span>{i<heard?<Check size={17} aria-label="点头同意"/>:'我想'}{wishes[ids[i]]}</span></>:<span>等着说</span>}</span>
    </div>)}</div>
    {ready?<Together garden={garden} played={played}/>:
      <div className="yc-offer" role="group" aria-label={'把愿望说给'+bears[heard]+'听'}>
        {[0,2,1,3].map(id=><button type="button" key={id} onClick={()=>tell(id)} aria-label={'你想'+wishes[id]+'，对吗？'}>
          <Wish id={id}/>{wishes[id]}
        </button>)}
      </div>}
  </Board>
}

function Song(){
  return <svg className="yc-mark" viewBox="0 0 100 96" aria-hidden="true">
    <path d="M32 71V23L81 10V60" stroke="#3a649f" strokeWidth="7" strokeLinejoin="round" fill="none"/>
    <path d="M33 23L81 10V27L33 40Z" fill="#3a649f"/>
    <ellipse cx="21" cy="73" rx="17" ry="13" fill="#4878bd"/>
    <ellipse cx="69" cy="61" rx="17" ry="13" fill="#4878bd"/>
    <Star x={48} y={72} r={.7}/>
  </svg>
}

function Belong(){
  const [gray,change]=useState(false)
  const [marks,stamp]=useState<boolean[]>([false,false])
  const [where,visit]=useState<number|null>(null)
  const [message,say]=useState('')
  const name=bears[Number(gray)]
  const groups=['家人','合唱队']
  const complete=marks.every(Boolean)
  function add(i:number){
    if(!complete){
      if(marks[i]){say('这张已经有'+name+'了。另一张也能盖上它吗？');return}
      stamp(marks.map((marked,j)=>i===j||marked));say('')
    }else {visit(i);say('')}
  }
  function next(){change(!gray);stamp([false,false]);visit(null);say('')}
  const feedback=message||(where!==null?(where?'去唱歌了。家人名单上还有它吗？':'回家收玩具了。合唱队里还有它吗？')+'两张名单都有'+name+'。':
    complete?'两边都有它！点“回家”或“去合唱”，看看印章会不会消失。':
      marks.some(Boolean)?'一张纸有印章了。也给另一张盖上吧。':name+'和家人一起收玩具，也在合唱队唱歌。点名单，盖上它的印章。')
  return <Board title={name+'在哪些名单上？'} feedback={feedback} done={where!==null}
    action={<button type="button" className="yc-btn" disabled={where===null} onClick={next}><Bear gray={!gray}/>换{bears[Number(!gray)]}试试</button>}>
    <div className="yc-walk"><span style={{left:where===null?'50%':where===0?'25%':'75%'}}><Bear gray={gray} happy={complete}/>{name}</span></div>
    <div className="yc-pair">{groups.map((label,i)=><button type="button" key={label} className={'yc-list'+(where===i?' yc-active':'')}
      aria-label={(complete?(i?'去合唱':'回家'):'给'+label+'名单盖章')+'，'+(marks[i]?'已有'+name+'印章':'还没有印章')} onClick={()=>add(i)}>
      <span className="yc-label">{label}</span>
      {i?<Song/>:<svg className="yc-mark" viewBox="0 0 100 96" aria-hidden="true"><Cabin x={50} y={90}/></svg>}
      <span className={'yc-stamp'+(marks[i]?' yc-ink':'')}>{marks[i]?<Bear gray={gray} happy/>:<Hand size={25} aria-hidden="true"/>}</span>
      <span className="yc-verb">{complete?i?'去合唱':'回家':marks[i]?'盖好啦':'盖个章'}</span>
    </button>)}</div>
  </Board>
}

export const activities={
  'economics-choice':Choice,
  'economics-exchange':Exchange,
  'management-turns':Road,
  'management-sort':Sort,
  'society-turns':Drummers,
  'society-listen':Listen,
  'society-belong':Belong,
}
