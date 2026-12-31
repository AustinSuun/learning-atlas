import {useEffect,useRef,useState} from 'react'
import {ArrowLeftRight,Check,Eye,Pause,Play,Plus,RotateCcw,Volume2} from 'lucide-react'
import './observe.css'

const seq=(n:number)=>Array.from({length:n},(_,i)=>i)
const pct=(part:number,total:number)=>Math.round(part/total*1000)/10+'%'

function Options({label,items,selected,onPick}:{label:string,items:string[],selected:number,onPick:(n:number)=>void}){
  return <div className="ob-pick" role="group" aria-label={label}>
    {items.map((v,i)=><button key={v} type="button" aria-pressed={selected===i} onClick={()=>onPick(i)}>{v}</button>)}
  </div>
}

function Drop(){
  const [left,setLeft]=useState(true)
  const [delay,hand]=useState(1)
  const [time,move]=useState(0)
  const [play,start]=useState(false)
  const [logs,record]=useState<{left:boolean,delay:number,ball:boolean}[]>([])
  const [recorded,remember]=useState(false)
  const arrival=(ball:boolean)=>((ball?left:!left)?delay===2:delay===0)?34:0
  const fall=(ball:boolean)=>ball?52:74
  const progress=(ball:boolean)=>Math.max(0,Math.min(1,(time-arrival(ball))/fall(ball)))
  const ballFirst=arrival(true)+fall(true)<arrival(false)+fall(false)
  const landed=time>=Math.max(arrival(true)+fall(true),arrival(false)+fall(false))
  const keep=logs.filter(row=>row.delay===1)
  const both=keep.some(row=>row.left)&&keep.some(row=>!row.left)
  const actions=['左手先松','同时松手','右手先松']
  useEffect(()=>{
    if(!play)return
    let frame=0
    const zero=performance.now()-time*24
    function tick(now:number){
      const t=Math.min(108,Math.max(0,Math.round((now-zero)/24)))
      move(t)
      if(t<Math.max(arrival(true)+fall(true),arrival(false)+fall(false)))frame=requestAnimationFrame(tick)
      else start(false)
    }
    frame=requestAnimationFrame(tick)
    return ()=>cancelAnimationFrame(frame)
    // 计时基准仅在播放开始时读取。拖动进度会先暂停。
  },[play])
  function reset(){
    start(false)
    move(0)
    remember(false)
  }
  function object(ball:boolean){
    const x=ball===left?88:252
    const t=progress(ball)
    const y=51+112*(ball?t*t:t*(.32+.68*t))
    return <g transform={'translate('+x+' '+y+')'} strokeLinecap="round" strokeLinejoin="round">
      {ball?<g stroke="#4265ab" strokeWidth="1.7">
        <path d="M-13 -8 -17 -18 -9 -28 2 -30 12 -24 15 -10 7 -2 -4 0Z" fill="#fff"/>
        <path d="M-13 -8 -3 -15 -9 -28 M-3 -15 6 -18 12 -24 M4 -5 -3 -15" fill="none"/>
        <path d="M12 -24 6 -18 10 -9" fill="#dfe8ff"/>
      </g>:<g transform={'rotate('+Math.sin(t*Math.PI*3)*6+')'}>
        <path d="M-39 0 -23 -16 39 -16 25 0Z" fill="white" stroke="#4265ab" strokeWidth="1.7"/>
        <path d="M-17 -10H22M-22 -6H6" stroke="#acc2f6" strokeWidth="2"/>
      </g>}
    </g>
  }
  function save(){
    if(!landed||recorded)return
    record(prev=>[...prev.slice(-3),{left,delay,ball:ballFirst}])
    remember(true)
    start(false)
  }
  return <div className="ob-lab">
    <h3>哪张纸先到桌面？</h3>
    <p>换手拿纸，或让一只手早一点松。播放慢镜头，看哪种比较更公平。</p>
    <Options label="松手时机" items={actions} selected={delay} onPick={n=>{reset();hand(n)}}/>
    <svg className="ob-scene" viewBox="0 0 340 192" role="img" aria-label={(left?'左手拿纸团':'右手拿纸团')+'，'+actions[delay]+(landed?(ballFirst?'，纸团先到':'，平纸先到'):'')}>
      <rect width="340" height="192" fill="#e8f4ff"/>
      <path d="M170 17V164M21 51H319" stroke="#a8c6e8" strokeDasharray="4 5" strokeWidth="1.4"/>
      <rect y="164" width="340" height="28" fill="#fae2bd"/>
      <path d="M0 164H340" stroke="#d7a367" strokeWidth="3"/>
      <g fill="#39517b" textAnchor="middle" fontSize="13" fontWeight="600"><text x="88" y="184">左手 · {left?'纸团':'平纸'}</text><text x="252" y="184">右手 · {left?'平纸':'纸团'}</text></g>
      {object(true)}{object(false)}
    </svg>
    <div className="ob-row">
      <button className="ob-primary" type="button" onClick={()=>{
        if(landed){move(0);remember(false);start(true)}
        else start(!play)
      }}>{landed?<RotateCcw/>:play?<Pause/>:<Play/>}{landed?'重放':play?'暂停':'播放'}</button>
      <input type="range" aria-label="落纸慢镜头" min={0} max={108} value={time} onChange={e=>{start(false);move(+e.target.value)}}/>
      <button type="button" onClick={()=>{reset();setLeft(!left)}}><ArrowLeftRight/>换手</button>
    </div>
    <div className="ob-note" role="status">
      {landed?(ballFirst?'纸团先到。':'平纸先到。')+(delay!==1?'有一张先出发了。这次能单独看出形状的作用吗？':'起点一样高，松手时间也相同。记下来，再换手试试。'):'把进度条往回拉，能看到两张纸刚开始下落的那一刻。'}
    </div>
    <div className="ob-row">
      <button type="button" disabled={!landed||recorded} onClick={save}><Plus/>记下这次</button>
      <small>模拟记录 · 保留最近四次</small>
    </div>
    {logs.length>0&&<div className="ob-log">
      {logs.map((r,i)=><div key={i}><span>{r.left?'左':'右'}手拿纸团</span><span>{actions[r.delay]}</span><b>{r.ball?'纸团':'平纸'}先到</b></div>)}
    </div>}
    {both&&<p>两手都拿过纸团，同时松手时都是纸团先到。按这组模拟，换手后结果没变。真正落纸时，风和纸片朝向也会有影响。</p>}
  </div>
}

// 仅用一次振动的频率、响度做听觉对比。默认无声，用户手动触发。
function Ruler(){
  const [length,size]=useState(12)
  const [strength,pull]=useState(2)
  const [sample,save]=useState({length:12,strength:2})
  const [warn,error]=useState(false)
  const ctx=useRef<AudioContext|null>(null)
  const pending=useRef<OscillatorNode|null>(null)
  const hz=(cm:number)=>Math.round(96*(12/cm)**2)
  useEffect(()=>()=>{void ctx.current?.close()},[])
  async function tap(cm:number,amp:number){
    try{
      const audio=ctx.current??=new AudioContext()
      if(audio.state==='suspended')await audio.resume()
      if(audio.state!=='running')throw Error()
      pending.current?.stop()
      const tone=audio.createOscillator(),volume=audio.createGain()
      pending.current=tone
      tone.frequency.value=hz(cm)
      tone.connect(volume).connect(audio.destination)
      const t=audio.currentTime
      volume.gain.setValueAtTime(0,t)
      volume.gain.linearRampToValueAtTime(.018*amp,t+.02)
      volume.gain.exponentialRampToValueAtTime(.0001,t+.8)
      tone.onended=()=>{if(pending.current===tone)pending.current=null;tone.disconnect();volume.disconnect()}
      tone.start(t)
      tone.stop(t+.81)
      error(false)
    }catch{error(true)}
  }
  const cmp=length===sample.length
  const same=strength===sample.strength
  function trace(cm:number,amp:number){
    return seq(300).map(i=>(i?'L':'M')+(20+i)+' '+(amp*6*Math.sin(Math.PI*2*hz(cm)*.03*i/299)).toFixed(2)).join(' ')
  }
  const end=122+length*13
  return <div className="ob-lab">
    <h3>一把尺子，两种声音</h3>
    <p>调节桌沿外的长度。波纹画出同样短的一段时间，数数哪条波纹更密。</p>
    <svg viewBox="0 0 340 212" className="ob-scene ob-ruler" role="img" aria-label={'参照每秒振动约 '+hz(sample.length)+' 次，现在约 '+hz(length)+' 次'}>
      <rect width="340" height="212" fill="#eef5ff"/>
      <path d="M0 40H122V51H0Z" fill="#ebc184"/><rect x="101" y="50" width="12" height="27" fill="#d5a05e"/>
      {[-1,1].map(dir=><path key={dir} d={'M122 35 Q'+(end-30)+' 35 '+end+' '+(35+dir*strength*8)} fill="none" stroke="#80a0dd" strokeWidth="4" strokeDasharray="4 4"/>)}
      <rect x={end-290} y="29" width="290" height="10" fill="#6889e8" rx="2"/>
      {seq(22).map(i=><path key={i} d={'M'+(end-i*13-2)+' 30v'+(i%5===0?8:4)} stroke="#fff"/>)}
      <rect x="87" y="14" width="29" height="16" fill="#f4ab50" rx="6"/>
      <path d={'M122 65v9m0 -5H'+end+'m0 5v-9'} stroke="#4261a8" strokeWidth="1.5" fill="none"/>
      <text x={(122+end)/2} y="85" fontSize="13" textAnchor="middle" fill="#264781">{length} 厘米</text>
      {[sample,{length,strength}].map((r,i)=><g key={i} transform={'translate(0 '+(122+i*57)+')'}>
        <path d="M20 0H319" stroke="#b8cce6"/>
        <text x="20" y="-19" fontSize="13" fill="#345078">{i?'现在':'参照'} · {r.length} 厘米</text>
        <text x="319" y="-19" fontSize="13" textAnchor="end" fill="#345078">每秒约 {hz(r.length)} 次</text>
        <path d={trace(r.length,r.strength)} stroke={i?'#2a5ad1':'#008377'} strokeWidth="2.2" fill="none"/>
      </g>)}
    </svg>
    <label className="ob-row">伸出<input type="range" min="7" max="14" value={length} onChange={e=>size(+e.target.value)}/><b>{length} 厘米</b></label>
    <Options label="拨动幅度" items={['轻一点','适中','稍重些']} selected={strength-1} onPick={i=>pull(i+1)}/>
    <div className="ob-row">
      <button onClick={()=>save({length,strength})}><Plus/>存作参照</button>
      {typeof AudioContext!=='undefined'&&<><button onClick={()=>tap(sample.length,sample.strength)}><Volume2/>听参照</button>
        <button onClick={()=>tap(length,strength)}><Volume2/>听现在</button></>}
    </div>
    <div role="status" className="ob-note">
      {cmp?same?'把尺子缩短一些，保持拨动幅度不变。看看蓝色波纹怎样变。':
        '波纹的高度变了，疏密没变。响度变了，音调仍然一样。':same?
        '伸出的部分'+(length<sample.length?'变短，振动变快了。蓝色波纹更密，音调更高。':'变长，振动变慢了。蓝色波纹更疏，音调更低。'):
        '长度和拨动幅度都变了。把拨动幅度调回“'+['轻一点','适中','稍重些'][sample.strength-1]+'”，单独比较长度。'}
    </div>
    <small>{warn?'当前设备无法播放，可直接比较两行波纹。':''}这是同一根均匀弹性尺小幅振动的简化示意。声音为模拟单音，实际尺子的数值会不同。</small>
  </div>
}
function Sugar(){
  const [at,seek]=useState(60)
  const [stir,change]=useState(0)
  const [peek,view]=useState(false)
  const [remember,hold]=useState<number>()
  const amounts=(t:number)=>[0,1].map(i=>Math.max(0,Math.round(10*(1-t/(i===stir?20:50))))/2)
  const names=['甲','乙']
  const amountsNow=amounts(at)
  function setting(n:number){change(n);view(false);seek(60);hold(undefined)}
  const reading=(t:number)=>amounts(t).map((weight,i)=>names[i]+(weight===0?'溶完':'剩 '+weight+' 克')).join('，')
  return <div className="ob-lab">
    <h3>倒回去看，哪杯先溶完？</h3>
    <p>每杯都是同温、等量的水和 5 克糖。这里只给你最后一帧，往回拖动时间找证据。</p>
    <Options label="搅拌哪杯" items={['搅拌甲杯','搅拌乙杯','两杯静放']} selected={stir} onPick={setting}/>
    <svg className="ob-scene" viewBox="0 0 340 148" role="img" aria-label={at+' 秒，'+reading(at)}>
      <rect width="340" height="188" fill="#f0f6ff"/>
      <path d="M0 134H340V188H0Z" fill="#e2ecfc"/>
      {amountsNow.map((amount,i)=><g key={i} transform={'translate('+(87+i*166)+' 0)'}>
        <path d="M-53 42 H53L47 135Q46 141 39 141H-39Q-46 141 -47 135Z" fill="#fff"/>
        {i===stir&&<g transform={'rotate('+(13+Math.sin(at*.25)*6)+' 0 100)'}>
          <rect x="-4" y="5" width="8" height="105" rx="4" fill="#e9a24f"/>
          <ellipse cy="110" rx="11" ry="16" fill="#dfa052"/>
        </g>}
        <path d="M-50 69Q-22 64 -1 69T50 69L45 133Q44 138 40 138H-40Q-44 138 -45 133Z" fill="#79caec" fillOpacity=".51"/>
        <path d="M-53 42L-47 135Q-46 141 -39 141H39Q46 141 47 135L53 42" fill="none" stroke="#4a719a" strokeWidth="2.2"/>
        {seq(amount*2).map(n=><rect key={n} x={-33+n%5*14} y={124-Math.floor(n/5)*13} width="10" height="10" rx="2" fill="#fff" stroke="#568aba" transform={'rotate('+(n%2?7:-7)+' '+(-28+n%5*14)+' 128)'}/>)}
        {i===stir&&<path d="M-27 79q26 9 53 0m-49 12q20 7 40 2" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round"/>}
      </g>)}
    </svg>
    <div className="ob-cups">{amountsNow.map((amount,i)=><span key={i}><b>{names[i]} · {i===stir?'轻轻搅拌':'静放'}</b>{amount?'还剩 '+amount+' 克糖粒':'已溶完'}</span>)}</div>
    <label className="ob-row">回放<input type="range" min="0" max="60" step="5" value={at} onChange={e=>{seek(+e.target.value);view(true)}}/><b>{at} 秒</b></label>
    <div className="ob-row">
      <button type="button" onClick={()=>hold(at)}><Plus/>留下这帧</button>
      <button type="button" disabled={at===60} onClick={()=>{seek(60);view(true)}}>看终点</button>
    </div>
    <div className="ob-log" aria-label="记录对照">
      {remember!==undefined&&<div><b>{remember} 秒</b><span>{reading(remember)}</span></div>}
      <div><b>{at} 秒</b><span>{reading(at)}</span></div>
    </div>
    <div className="ob-note" role="status">
      {stir===2?'现在两杯都静放。除了看时间，试试让其中一杯重新搅动，再对比相同时刻的糖粒。':
       !peek?'两杯都看不到糖粒。只看最后这一帧，能知道它们是不是同时溶完的吗？':
       at===0?'开始时两杯糖一样多。向前一步，看看哪杯的糖粒少了。':
       at<20?'两杯都有糖粒，'+names[stir]+'杯剩得更少。继续往前看，什么时候只剩一杯有糖粒？':
       at<50?names[stir]+'杯已溶完，另一杯还有糖粒。这一帧能分出先后。把它留下，再看终点。':
       remember!==undefined&&remember>=20&&remember<50?'对照早先的一帧，两杯溶完的时刻不同。终点都溶了原有的 5 克，最多能溶多少还没有测。':
       '两杯现在都溶了 5 克。回到 20 秒到 45 秒之间，留下一帧能分出先后的记录。'}
    </div>
    <small>模拟回放，每个白块表示约半克未溶的糖。真实溶解速度会变化，实验用水不喝。</small>
  </div>
}

const border=(x:number,patch:number)=>patch===0 ? .75+.22*Math.sin(2*Math.PI*x+4.2) : .50+.17*Math.sin(2*Math.PI*x+1.0)
function Lawn(){
  const [patch,change]=useState(0)
  const [size,resize]=useState(4)
  const [chosen,pick]=useState<number[]>([])
  const [checked,check]=useState(false)
  const [known,learn]=useState<number[]>([])
  const cells=seq(size*size)
  const hit=(n:number,i:number)=>(Math.floor(i/n)+.5)/n<border((i%n+.5)/n,patch)
  const grass=cells.filter(i=>hit(size,i))
  const grid=seq(101).map(x=>x+' '+border(x/100,patch)*100).join(' L')
  const wrong=chosen.filter(i=>!grass.includes(i))
  const missed=grass.filter(i=>!chosen.includes(i))
  const complete=checked&&!wrong.length&&!missed.length
  function start(n:number){resize(n);pick([]);check(false)}
  function test(){
    check(true)
    if(!wrong.length&&!missed.length&&!known.includes(size))learn([...known,size])
  }
  return <div className="ob-lab">
    <h3>用格子量一量草地</h3>
    <p>只看每格的圆点。圆点在草地上，就点一下打勾。格子里有草、圆点在小路上，该怎么记？</p>
    <div className="ob-row">
      <Options label="网格" items={['4 × 4','6 × 6']} selected={size===4?0:1} onPick={i=>{if(size!==4+i*2)start(4+i*2)}}/>
      <button type="button" onClick={()=>{change(1-patch);learn([]);start(4)}}><ArrowLeftRight/>换块草地</button>
    </div>
    <div className="ob-lawn-pair">
      <div className="ob-lawn" style={{gridTemplateColumns:'repeat('+size+',1fr)'}}>
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <rect width="100" height="100" fill="#f9deb0"/>
          <path d={'M0 0L'+grid+'L100 0Z'} fill="#89d5a2" stroke="#4fac79" strokeWidth=".9"/>
          {seq(55).map(i=>{
            const x=(i*71)%95+1,y=(i*41)%91+6
            return <path key={i} transform={'translate('+x+' '+y+')'} d={y/100<border(x/100,patch)?'M0 -1.7L1 0 2 -2.3':'M0 0h1.2'} stroke={y/100<border(x/100,patch)?'#60b989':'#deb67d'} strokeWidth=".6" fill="none" strokeLinecap="round"/>
          })}
        </svg>
        {cells.map(i=>{
          const on=chosen.includes(i)
          return <button type="button" key={i} aria-label={'第'+(Math.floor(i/size)+1)+'行第'+(i%size+1)+'列，中心在'+(hit(size,i)?'草地上':'小路上')}
            aria-pressed={on} className={checked&&(wrong.includes(i)||missed.includes(i))?'ob-miss':''} onClick={()=>{
              pick(on?chosen.filter(n=>n!==i):[...chosen,i]);check(false)
            }}><span>{on?<Check/>:checked&&missed.includes(i)?'?':''}</span></button>
        })}
      </div>
      <div className="ob-counter">
        <div>勾选的点 <b>{chosen.length} / {cells.length}</b></div>
        <div className="ob-row">
          <button type="button" className="ob-primary" onClick={test}>核对</button>
          <button type="button" onClick={()=>start(size)}>清除勾选</button>
          <button type="button" onClick={()=>{pick(grass);check(false)}}><Eye/>示范标点</button>
        </div>
        {known.length>0&&<div className="ob-log">{[4,6].filter(n=>known.includes(n)).map(n=>{
          const count=seq(n*n).filter(i=>hit(n,i)).length
          return <div key={n}><b>{n} × {n}</b><span>{count}/{n*n}</span><b>{pct(count,n*n)}</b></div>
        })}</div>}
      </div>
    </div>
    <div role="status" className="ob-note">
      {!checked?'一个中心点只算一次。可以试着一行一行检查。':complete?
        known.length===2?'这块地的两种估计恰好相同。加密后落在草上的点增加了，总点数也增加了。换张照片时，两次估计可能略有差别。':
        '按中心点估计，草地约占 '+pct(grass.length,cells.length)+'。保持这块草地不变，换成 '+(size===4?'6 × 6':'4 × 4')+' 再估一次。':
        (wrong.length?'有 '+wrong.length+' 个打勾的点在小路上。':'')+(missed.length?'还有 '+missed.length+' 个草点没有选到。':'')+'看橙框里的中心点。'}
    </div>
  </div>
}
const directions=['北','东北','东','东南','南','西南','西','西北']
const stories=[[2,8,4],[7,1,6],[8,0,3]]
const times=['9 时','12 时','15 时']
function Wind(){
  const [day,turn]=useState(0)
  const [time,choose]=useState(0)
  const [log,keep]=useState<(number|undefined)[]>([])
  const [wrong,err]=useState<number>()
  const tail=stories[day][time]
  const from=(i:number)=>i===8?8:(i+4)%8
  const answer=(i:number)=>i===8?'方向不清':directions[i]+'风'
  const seen=log.filter(v=>v!==undefined).length
  function guess(n:number){
    if(n!==from(tail)){err(n);return}
    err(undefined)
    const next=log.slice()
    next[time]=n
    keep(next)
  }
  function reset(n:number){choose(n);err(undefined)}
  return <div className="ob-lab">
    <h3>站在旗杆边，风从哪儿来？</h3>
    <p>这是从正上方看到的操场。先看红旗指向哪里，再点罗盘上风吹来的方向。</p>
    <Options label="观察时刻" items={times} selected={time} onPick={reset}/>
    <div className="ob-wind-pair">
      <div className="ob-compass" role="group" aria-label="在罗盘上点出风的来向">
        <svg viewBox="0 0 280 280" role="img" aria-label={tail===8?'旗子垂下':'旗尾朝'+directions[tail]}>
          <circle cx="140" cy="140" r="137" fill="#e4f3e8"/>
          <circle cx="140" cy="140" r="80" stroke="#fff" strokeWidth="3" fill="#b6e4ca"/>
          {directions.map((d,i)=><path key={d} d="M140 140V51" strokeWidth="1.6" strokeDasharray="4 3" stroke="#6ea48f" transform={'rotate('+i*45+' 140 140)'}/>)}
          {tail!==8?<g transform={'rotate('+tail*45+' 140 140)'}>
            <path d="M140 140L126 79 140 62 155 80Z" fill="#e76249" stroke="#b14137" strokeWidth="2" strokeLinejoin="round"/>
            <path d="M140 123L137 82 141 70" stroke="#ffc8ae" strokeWidth="2" fill="none"/>
            {log[time]!==undefined&&<path d="M140 215V158m-8 9 8 -10 8 10" stroke="#2172d2" strokeWidth="4" fill="none" strokeLinecap="round"/>}
          </g>:<circle cx="140" cy="140" r="16" fill="#e65a47"/>}
          <circle cx="140" cy="140" r="8" fill="#4a5774" stroke="white" strokeWidth="3"/>
        </svg>
        {directions.map((d,i)=><button key={d} type="button" aria-label={'从'+d+'边吹来'} aria-pressed={i===log[time]}
          style={{left:50+38*Math.sin(i*Math.PI/4)+'%',top:50-38*Math.cos(i*Math.PI/4)+'%'}} onClick={()=>guess(i)}>{d}</button>)}
      </div>
      <div className="ob-counter">
        <b>{tail===8?'这时旗子垂下来。':'旗尾朝'+directions[tail]+'。'}</b>
        <button type="button" aria-pressed={log[time]===8} onClick={()=>guess(8)}>方向不清</button>
        <div className="ob-log">{times.map((t,i)=><div key={t}><span>{t}</span><b>{log[i]===undefined?'待观察':answer(log[i]!)}</b></div>)}</div>
      </div>
    </div>
    <div className="ob-note" role="status">
      {wrong!==undefined?tail===8?'旗尾没有稳定指向，不能根据前一次记录猜出现在的方向。':
        wrong===tail?'你找到了风吹去的方向。从旗尾穿过旗杆，继续沿直线找另一端。':'把旗杆和旗尾连成直线，往旗尾的反方向再走一步。':
        log[time]!==undefined?tail===8?'没有足够的方向线索，记下“方向不清”。':directions[from(tail)]+'边的风经过旗杆，把旗尾吹向'+directions[tail]+'。蓝箭头表示来风，记为'+answer(from(tail))+'。':
        '旗杆在正中间。看得清方向时，来风会把旗尾吹向另一边。'}
    </div>
    {seen===3?<div className="ob-row"><span>三条记录都留下了，可以说说一天里有什么变化。</span>
      <button type="button" onClick={()=>{reset(0);turn((day+1)%stories.length);keep([])}}>换一天</button></div>:
      log[time]!==undefined&&<button type="button" className="ob-primary" onClick={()=>reset(times.findIndex((_,i)=>log[i]===undefined))}>再看一个时刻</button>}
  </div>
}

const labels=['9:00','10:00','11:00','11:30','12:00','12:30','13:00','14:00','15:00']
const lengths=[92,66,50,45,43,42,44,57,76]
const unavailable=[-1,4,5]
function Shadow(){
  const [day,pick]=useState(0)
  const [clock,point]=useState(5)
  const [logged,record]=useState([0,4,8])
  const blocked=unavailable[day]
  const rows=logged.filter(i=>i!==blocked)
  const min=rows.reduce((a,b)=>lengths[a]<lengths[b]?a:b)
  const x=(i:number)=>48+([0,1,2,2.5,3,3.5,4,5,6][i])*45
  const y=(i:number)=>149-lengths[i]*1.32
  const missing=logged.includes(blocked)
  return <div className="ob-lab">
    <h3>最短的影子出现在几点？</h3>
    <p>同一根竖杆，已经记录了三个时刻。选一个新时刻量一量，最短纪录会改变吗？</p>
    <Options label="云层" items={['晴天','12:00 云','12:30 云']} selected={day} onPick={n=>{pick(n);record([0,4,8]);point(5)}}/>
    <svg className="ob-scene ob-shadow" role="img" aria-label={'已测影长，单位厘米。'+logged.map(i=>labels[i]+' '+(blocked===i?'看不清':lengths[i])).join('，')} viewBox="0 0 340 180">
      <rect width="340" height="180" fill="#f2f6ff"/>
      {[0,25,50,75,100].map(v=><g key={v} transform={'translate(0 '+(149-v*1.32)+')'}>
        <text x="27" y="4" fill="#5a6984" fontSize="12" textAnchor="end">{v}</text>
        <path d="M33 0H322" stroke="#cedaef" strokeDasharray={v?'4 3':''}/>
      </g>)}
      {[0,1,2,4,6,7,8].map(i=><text key={i} y="169" textAnchor="middle" fill="#365787" x={x(i)} fontSize="13">{labels[i].split(':')[0]}时</text>)}
      {rows.map(i=><g key={i}>
        <path d={'M'+x(i)+' 149V'+y(i)} strokeWidth="14" stroke={i===min?'#009779':'#6594e9'} strokeLinecap="butt"/>
        <text x={x(i)} y={y(i)-(i===3||i===5?24:7)} fontSize="13" fontWeight={i===min?700:500} fill={i===min?'#006444':'#174483'} textAnchor="middle">{lengths[i]}</text>
      </g>)}
      {missing&&<text x={x(blocked)} y="28" textAnchor="middle" fill="#94551d" fontSize="13" fontWeight="600">缺测</text>}
      <path d={'M'+x(clock)+' 8V149'} stroke="#c47528" strokeDasharray="3 3" strokeWidth="2"/>
    </svg>
    <div className="ob-row"><small>影长（厘米）</small><b>已测最短 {labels[min]} · {lengths[min]} 厘米</b></div>
    <label className="ob-row">时刻<input type="range" aria-label="选择补测时刻" min="0" max="8" value={clock} aria-valuetext={labels[clock]} onChange={e=>point(+e.target.value)}/><b>{labels[clock]}</b></label>
    <div className="ob-row">
      <button type="button" className="ob-primary" disabled={logged.includes(clock)} onClick={()=>record([...logged,clock].sort((a,b)=>a-b))}><Plus/>{logged.includes(clock)?'已记录':'补测这次'}</button>
      {logged.includes(clock)&&<span>{clock===blocked?'云遮住了影尖，记作缺测。':labels[clock]+' 影长 '+lengths[clock]+' 厘米'}</span>}
    </div>
    <div className="ob-note" role="status">
      {missing&&clock===blocked?'看不清影尖，就不能量出长度。这里保留空位，画成 0 厘米会让它看起来比所有实测值都短。':
      min===5?'12 时半比 12 时'+(blocked===4?'前后测到的影子都短。':'又短了 1 厘米。')+'可以说它在这些记录里最短。没有量过的时刻，比如 12 时 20 分，还不能下结论。':
      blocked===5&&missing?'12 时半缺测。这些记录里是 12 时最短，缺测和没有量过的时刻留作未知。':
      '现在只能比较已有的读数。试着把橙色竖线移到中午前后，给短影附近补一个点。'}
    </div>
    <small>这是一组模拟读数。实际观察请跟随老师，只看地上的影子，不直视太阳。</small>
  </div>
}

export const activities={
  'physics-paper-flight':Drop,'physics-pitch':Ruler,'chemistry-wash':Sugar,
  'biology-patch':Lawn,'earth-window-wind':Wind,'earth-shadow-log':Shadow,
}
