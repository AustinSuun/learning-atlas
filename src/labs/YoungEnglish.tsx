import {useEffect, useRef, useState, type ReactNode} from 'react'
import {ArrowLeft, ArrowRight, Check, Hand, HandHeart, Plus, Repeat2, Shuffle, Square, Volume2} from 'lucide-react'
import './youngEnglish.css'

function localVoice() {
  try {
    if (typeof window === 'undefined' || !window.SpeechSynthesisUtterance) return
    return window.speechSynthesis?.getVoices().find(v => v.localService === true && /^en-[a-z0-9-]+$/i.test(v.lang))
  } catch { return }
}

// Speech is optional. Keep the same read-aloud line on screen even after a playback error.
function Cue({words, label='大人读'}: {words:string, label?:string}) {
  const [available, setAvailable] = useState(() => Boolean(localVoice()))
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)
  const own = useRef<SpeechSynthesisUtterance | null>(null)
  useEffect(() => {
    const update = () => setAvailable(Boolean(localVoice()))
    update()
    try {
      const engine = window.speechSynthesis
      engine?.addEventListener?.('voiceschanged', update)
      return () => engine?.removeEventListener?.('voiceschanged', update)
    } catch { return }
  }, [])
  function stop() {
    if (!own.current) return
    own.current = null
    try { window.speechSynthesis.cancel() } catch { /* the line stays visible */ }
  }
  useEffect(() => {
    setPlaying(false)
    setFailed(false)
    return stop
  }, [words])
  function play() {
    if (own.current) {
      stop()
      setPlaying(false)
      return
    }
    const voice = localVoice()
    if (!voice) { setAvailable(false); return }
    try {
      const engine = window.speechSynthesis
      if (engine.speaking || engine.pending) { setFailed(true); return }
      const speech = new SpeechSynthesisUtterance(words)
      speech.voice = voice
      speech.lang = voice.lang
      speech.rate = .82
      const finish = (error:boolean) => {
        if (own.current !== speech) return
        own.current = null
        setPlaying(false)
        setFailed(error)
      }
      speech.onend = () => finish(false)
      speech.onerror = () => finish(true)
      own.current = speech
      setFailed(false)
      setPlaying(true)
      engine.speak(speech)
    } catch {
      own.current = null
      setPlaying(false)
      setFailed(true)
    }
  }
  return <div className="ye-cue">
    <span>{failed ? '请照读' : label}</span>
    <b lang="en">{words}</b>
    {available && <button type="button" aria-label={(playing ? '停止朗读 ' : '朗读英文 ')+words} onClick={play}>
      {playing ? <Square size={16} fill="currentColor"/> : <Volume2 size={20}/>}
    </button>}
  </div>
}

type Pet = 'cat' | 'pup' | 'bunny'
const ink = '#483b46'
const fur = {cat:'#ffbc68', pup:'#f9d4a1', bunny:'#fffaf3'}
function Face({pet, back=false}: {pet:Pet, back?:boolean}) {
  const tone = fur[pet]
  return <g stroke={ink} strokeWidth="2.1" strokeLinejoin="round" strokeLinecap="round">
    {pet === 'bunny' && <>
      <path d="M28 53C16 23 22 4 31 4Q44 4 46 44M54 44Q58 4 70 4C81 4 82 29 72 53" fill={tone}/>
      {!back && <path d="M33 40Q27 19 31 15M66 40Q73 18 70 15" stroke="#efb0b3" strokeWidth="6"/>}
    </>}
    {pet === 'cat' && <path d="M16 52Q12 35 18 21Q24 16 38 31H62Q76 16 82 21Q88 35 84 52" fill={tone}/>}
    {pet === 'pup' && <path d="M27 31Q16 23 8 42C-5 72 14 77 24 61M73 31Q84 23 92 42C105 72 86 77 76 61" fill="#bd754c"/>}
    <path d="M50 29C72 29 84 41 84 60C84 78 68 85 50 85C32 85 16 78 16 60C16 41 28 29 50 29Z" fill={tone}/>
    {pet === 'cat' && <>
      <path d="M18 50Q15 32 19 23Q22 19 37 34M63 34Q78 19 81 23Q85 32 82 50" fill={tone} stroke="none"/>
      <path d="M21 38L22 27L31 34M79 38L78 27L69 34" fill="#ef8166" stroke="none"/>
      <path d="M44 31L46 38M55 31L54 38" stroke="#db7633" strokeWidth="4"/>
    </>}
    {!back && <>
      {pet === 'pup' && <ellipse cx="65" cy="51" rx="13.5" ry="15" fill="#c98655" stroke="none"/>}
      <g stroke="none">
        <ellipse cx="29" cy="64" rx="6" ry="3.5" fill="#f49081"/>
        <ellipse cx="71" cy="64" rx="6" ry="3.5" fill="#f49081"/>
        {[35,65].map(x=><g key={x}><ellipse cx={x} cy="54" rx="3.3" ry="4.5" fill={ink}/><circle cx={x+1} cy="52" r="1.2" fill="white"/></g>)}
        <path d="M46 60Q50 58 54 60Q55 63 50 65Q45 63 46 60" fill={ink}/>
      </g>
      <path d="M42 66Q45 71 50 65Q55 71 58 66" fill="none"/>
      {pet === 'cat' && <path d="M10 59L20 61M11 68L21 66M90 59L80 61M89 68L79 66" strokeWidth="1.6"/>}
    </>}
    {back && <path d="M36 52Q41 57 47 51" fill="none" stroke="#e2caba"/>}
  </g>
}

type Pose = 'rest' | 'wave' | 'clap' | 'hold'
function Friend({pet, pose='rest', back=false}: {pet:Pet, pose?:Pose, back?:boolean}) {
  const color = pet === 'bunny' ? '#6da8f6' : pet === 'pup' ? '#6dcbb4' : '#fd8665'
  return <svg className="ye-pet" viewBox="0 0 100 136" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <ellipse cx="50" cy="128" rx="40" ry="6" fill="#346956" opacity=".16"/>
    <g stroke={ink} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
      <g fill={fur[pet]}><ellipse cx="33" cy="121" rx="12" ry="7"/><ellipse cx="67" cy="121" rx="12" ry="7"/></g>
      <path d="M31 76Q22 88 24 112Q49 124 76 112Q78 88 69 76" fill={color}/>
      <path d="M28 96Q50 104 72 96" stroke="#fff" strokeWidth="6" fill="none" opacity=".8"/>
      {back && <><rect x="31" y="78" width="38" height="34" rx="9" fill="#f7b557"/><path d="M31 92Q50 99 69 92" fill="none"/><circle cx="50" cy="94" r="3" fill="#fff4b9"/><circle cx="50" cy="118" r="7" fill="white"/></>}
      <Face pet={pet} back={back}/>
      {[-1,1].map(side => {
        const wave = pose === 'wave' && side === 1
        const x = pose === 'clap' ? 10 : pose === 'hold' ? 20 : wave ? 39 : 29
        const y = pose === 'clap' ? 95 : pose === 'hold' ? 96 : wave ? 74 : 106
        return <g key={side} transform={'translate('+(50+side*x)+' '+y+')'}>
          <g className={wave?'ye-wave':pose==='clap'?'ye-paw':''} transform={'rotate('+(side*(wave?17:pose==='rest'?-15:15))+')'}>
            <rect x="-9" y="-12" width="18" height="25" rx="9" fill={fur[pet]}/>
            <path d="M-4-5V-10M3-5V-10" strokeWidth="1.3"/>
            {wave && <ellipse cx="0" cy="3" rx="5" ry="4" fill="#f39886" stroke="none"/>}
          </g>
        </g>
      })}
      {pose === 'clap' && <path d="M23 86l-5-6M21 94h-7M77 86l5-6M79 94h7" fill="none" stroke="#ba5819" strokeWidth="3"/>}
    </g>
  </svg>
}

function Lawn({children, name=''}:{children:ReactNode,name?:string}) {
  return <div className={'ye-yard '+name}>
    <svg className="ye-land" viewBox="0 0 440 160" preserveAspectRatio="none" aria-hidden="true">
      <path fill="white" d="M18 37Q14 26 32 26Q41 4 60 21Q79 19 80 37ZM295 21Q298 15 307 14Q317 0 332 11Q346 10 348 21Z"/>
      <path fill="#c8ebce" d="M0 112Q80 73 233 112T440 79V160H0Z"/>
      <path fill="#a9e1c4" d="M0 101Q117 156 265 110Q344 88 440 121V160H0Z"/>
      <path d="M31 142l-4-7m7 6 4-6m340-5-4-6m8 6 4-6M116 125l-3-5m6 5 4-6" stroke="#5aaf95" strokeWidth="3" strokeLinecap="round"/>
    </svg>
    {children}
  </div>
}

function Feedback({children, good=false}:{children:ReactNode, good?:boolean}) {
  return <p className={'ye-note'+(good?' ye-good':'')} role="status" aria-atomic="true">{children}</p>
}

function Hello() {
  const [away, turn] = useState(false)
  const [waves, wave] = useState(0)
  const [visited, mark] = useState(0)
  const phrase = away ? 'Bye!' : 'Hello!'
  function move(leaving:boolean) {
    if (leaving !== away) { turn(leaving); wave(0) }
  }
  function greet() {
    mark(visited | (away ? 2 : 1))
    wave(waves + 1)
  }
  return <div className="ye-lab">
    <strong>点小兔挥手，再换个方向</strong>
    <Lawn name={'ye-door'+(away?' ye-out':'')}>
      <svg className="ye-house" viewBox="0 0 124 148" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
        <path d="M8 139V61C8-14 116-14 116 61V139Z" fill="#f9bc77" stroke="#a06541" strokeWidth="3"/>
        <path d="M18 139V62C18 0 106 0 106 62V139Z" fill="#6e83b2" stroke="#9c593e" strokeWidth="2.5"/>
        <path d="M19 139V64Q19 20 60 17L52 129Z" fill="#ffc173" stroke="#a06541" strokeWidth="2"/>
        <path d="M26 62Q27 40 48 35L46 68L26 73ZM26 95L45 90L44 118L26 124Z" fill="#ffda9f" stroke="#d28a46" strokeWidth="2"/>
        <circle cx="48" cy="81" r="5" fill="#ffe878" stroke="#975837" strokeWidth="2"/>
        <rect x="3" y="136" width="118" height="10" rx="5" fill="#fff4db" stroke="#b77b53" strokeWidth="2"/>
      </svg>
      <div className="ye-trail" aria-hidden="true">{away?<ArrowRight/>:<ArrowLeft/>}</div>
      <button type="button" className="ye-visitor" aria-label={away?'小兔转身回家，和它挥手':'小兔刚来，和它挥手'} onClick={greet}>
        <Friend key={waves} pet="bunny" pose={waves?'wave':'rest'} back={away}/>
        <span><Hand size={17}/>挥手</span>
      </button>
    </Lawn>
    <div className="ye-two" role="group" aria-label="小兔要往哪走">
      <button type="button" aria-pressed={!away} onClick={()=>move(false)}><ArrowLeft size={18}/>进门{visited&1?<Check size={16}/>:null}</button>
      <button type="button" aria-pressed={away} onClick={()=>move(true)}>回家<ArrowRight size={18}/>{visited&2?<Check size={16}/>:null}</button>
    </div>
    <Cue words={phrase} label={waves?'一起说':'大人读'}/>
    <Feedback good={visited===3}>{!waves?(away?'小兔要回家了，点它挥手。':'小兔刚进门，点它打招呼。'):
      visited===3?'两次都挥手。见面说 Hello! 告别说 Bye! 你来演小兔吧。':
        away?'转身时说 Bye! 让小兔再进门，挥手欢迎它吧。':'见面说 Hello! 点“回家”让小兔转身，再挥一次手。'}</Feedback>
  </div>
}

function Hands({clap}:{clap:boolean}) {
  return <span className={'ye-hands'+(clap?' ye-clapping':'')} aria-hidden="true">
    <Hand size={25}/><Hand size={25}/>
  </span>
}

const beats = [[true,true,false,true,false],[true,false,true,true,false],[true,true,true,false]]
function Listen() {
  const [round, change] = useState(0)
  const [step, count] = useState(0)
  const [tapped, tap] = useState<boolean | undefined>()
  const [attempt, bump] = useState(0)
  const [miss, retry] = useState(false)
  const pattern = beats[round]
  const done = step === pattern.length
  function act(clap:boolean) {
    if (done) return
    tap(clap)
    bump(attempt+1)
    const ok = clap === pattern[step]
    retry(!ok)
    if (ok) count(step+1)
  }
  function again() {
    count(0); tap(undefined); retry(false)
    change((round+1)%beats.length)
  }
  return <div className="ye-lab">
    <strong>听一次，带小狗做一次</strong>
    <Lawn name="ye-listen">
      <Friend key={attempt} pet="pup" pose={tapped?'clap':'rest'}/>
      <div className="ye-track" role="img" aria-label={'已跟上 '+step+' 个口令，共 '+pattern.length+' 个'}>
        {pattern.map((x,i)=><span key={i} className={i<step?'ye-did':i===step?'ye-now':''}>
          {i<step ? x ? <HandHeart size={18}/> : <Hand size={17}/> : i+1}
        </span>)}
      </div>
    </Lawn>
    <Cue words={done?'Stop!':pattern[step]?'Clap!':'Stop!'} label={done?'最后一句':'大人读'}/>
    {done ? <button type="button" className="ye-wide" onClick={again}><Repeat2 size={18}/>换一串口令</button> :
      <div className="ye-two">
        <button type="button" onClick={()=>act(true)}><Hands clap/>拍一下</button>
        <button type="button" onClick={()=>act(false)}><Hands clap={false}/>停住</button>
      </div>}
    <Feedback good={done}>{done?'最后一声 Stop! 小狗的手放下了。换你发口令，让大人跟着做。':
      miss ? tapped?'小狗又拍了一下。听到 Stop! 让手回到膝盖上。':'手放下了。听到 Clap! 让两只手碰一下。':
        step ? (tapped?'小狗跟着拍了一下。':'两手放好，停住了。')+'请大人读新的口令。':
          '请大人把手藏好，只念上面的词。孩子先跟着做，再点动作带小狗一起玩。'}</Feedback>
  </div>
}

const actors = [{pet:'cat', name:'Mia', who:'小猫'}, {pet:'pup', name:'Max', who:'小狗'}] as const
function Name() {
  const [swapped, swap] = useState(false)
  const [actor, choose] = useState(0)
  const [given, give] = useState<number[]>([])
  const [miss, fail] = useState(false)
  const friend = actors[actor]
  const has = given.includes(actor)
  const done = given.length===2
  const order = swapped ? [1,0] : [0,1]
  function select(i:number) {
    choose(i)
    fail(false)
  }
  function deliver(i:number) {
    fail(i!==actor)
    if (i===actor && !has) give([...given,i])
  }
  function again() {
    swap(!swapped); give([]); select(swapped?0:1)
  }
  return <div className="ye-lab">
    <strong>给举手的伙伴送名牌</strong>
    <Lawn name="ye-name">
      {order.map(i=>{
        const {pet, name, who} = actors[i]
        return <button key={pet} type="button" aria-label={'请'+who+' '+name+' 说话'} aria-pressed={i===actor} onClick={()=>select(i)}>
          <Friend pet={pet} pose={i===actor?'wave':'rest'}/>
          <span>{given.includes(i)?<><Check size={15}/>{name}</>:who}</span>
        </button>
      })}
    </Lawn>
    <Cue words={'I’m '+friend.name+'.'} label={friend.who+'说'}/>
    {done ? <button className="ye-wide" type="button" onClick={again}><Shuffle size={17}/>换个座位再送</button> :
      <div className="ye-two ye-badges">
        {[1,0].map(i=><button type="button" key={i} disabled={given.includes(i)}
          aria-label={'送出'+actors[i].who+'的名牌 '+actors[i].name} onClick={()=>deliver(i)}>
          <svg viewBox="0 15 100 76" aria-hidden="true"><Face pet={actors[i].pet}/></svg>
          <b lang="en">{actors[i].name}</b>
          {given.includes(i) && <Check size={15}/>}
        </button>)}
      </div>}
    <Feedback good={done}>{miss?(has?'它已经有名牌了，点另一位伙伴换它举手。':'看看谁举着手，把画着它的名牌送过去。'):
      done?'名牌都戴好啦。再点任一伙伴，指着自己替它说 I’m 和名字。':
      has?'名牌戴好了。点另一位伙伴，换它举手报名字。':
        '请替'+friend.who+'指着自己报名字。再点下方画着它的名牌。'}</Feedback>
  </div>
}

type Toy = 'ball' | 'car'
function ToyPicture({toy}:{toy:Toy}) {
  return <svg viewBox="0 0 116 84" aria-hidden="true" className="ye-toy">
    {toy==='ball'?<g stroke={ink} strokeWidth="2.2">
      <circle cx="58" cy="42" r="38" fill="#fff4d6"/>
      <path d="M43 7Q49 37 86 67Q57 75 40 57T43 7" fill="#fd795e" stroke="none"/>
      <path d="M43 7Q86 6 86 67Q110 26 66 5Q56 2 43 7M43 7Q9 41 44 77Q23 68 20 43Q20 17 43 7" fill="#4b98e9" stroke="none"/>
      <circle cx="58" cy="42" r="38" fill="none"/>
      <ellipse cx="44" cy="12" rx="7.5" ry="5.6" fill="#ffbf47"/>
      <path d="M29 39Q30 30 36 25" stroke="white" strokeWidth="4.6" strokeLinecap="round" fill="none"/>
    </g>:<g stroke={ink} strokeWidth="2.5" strokeLinejoin="round">
      <path d="M10 44L18 37L26 19Q30 11 41 11H66Q74 11 80 19L94 37L106 41Q111 44 111 52V61Q111 67 104 67H12Q5 67 5 59V53Q5 46 10 44Z" fill="#ed755e"/>
      <path d="M29 36L35 20H51V36ZM59 20H70L83 36H59Z" fill="#daefff"/>
      <path d="M60 45H66M17 44H8" strokeWidth="3.5" strokeLinecap="round"/>
      <rect x="96" y="46" width="13" height="9" rx="4" fill="#ffdb78"/>
      {[28,85].map(x=><g key={x}><circle cx={x} cy="63" r="13" fill="#47527b"/><circle cx={x} cy="63" r="5" fill="white"/></g>)}
    </g>}
  </svg>
}

const toyNames = {ball:'小球',car:'小车'}
const requests:Toy[] = ['ball','ball','car','car']
function Choose() {
  const [stage, change] = useState(0)
  const [reverse, reorder] = useState(false)
  const [held, show] = useState<Toy | null>(null)
  const target = requests[stage]
  const items:Toy[] = (Boolean(stage%2)!==reverse) ? ['car','ball'] : ['ball','car']
  const correct = held===target
  const final = stage===requests.length-1
  function swap() {
    if (final) reorder(!reverse)
    change((stage+1)%requests.length)
    show(null)
  }
  return <div className="ye-lab">
    <strong>听小猫说，点玩具递给它</strong>
    <Lawn name="ye-choose">
      <div className="ye-holder">
        <Friend pet="cat" pose="hold"/>
        {held && <ToyPicture key={held} toy={held}/>}
      </div>
    </Lawn>
    <Cue words={target==='ball'?'Ball, please.':'Car, please.'} label="小猫说"/>
    <div className="ye-two ye-shelf">
      {items.map(item=><button type="button" key={item} disabled={correct||held===item} data-empty={held===item}
        aria-label={(held===item?'已经递出':'递给小猫')+toyNames[item]} onClick={()=>show(item)}>
        <ToyPicture toy={item}/>
      </button>)}
    </div>
    {correct && <button type="button" className="ye-wide" onClick={swap}><Shuffle size={17}/>
      {final?'换个摆法再玩':stage===1?'放回去，换个口令':'两件换位，再听一次'}
    </button>}
    <Feedback good={correct}>{correct?final?'球和车都换过位置啦。现在请大人递，你来开口要玩具。':
      '小猫接到了'+toyNames[target]+'。'+(stage===1?'下一次，听听小猫还想玩什么。':'把玩具换位，听听小猫还要什么。'):
      held?'小猫接到的是'+toyNames[held]+'。请大人慢读第一个词，再试试架上的玩具。':
      stage%2?'刚才的玩具换了边。请大人照读，听完再递。':'请大人念小猫的话。只递一件，看它接到了什么。'}</Feedback>
  </div>
}

const blockPaint = ['#ffbd58','#6ca9f7','#ff9173','#68ceaf','#b798f2']
function Tower({count}:{count:number}) {
  return <svg className="ye-tower" viewBox="0 0 122 160" role="img" aria-label={'小塔有 '+count+' 块积木'}>
    <ellipse cx="61" cy="148" rx="55" ry="8" fill="#649888" opacity=".24"/>
    {blockPaint.slice(0,count).map((fill,i)=>
      <g key={i} transform={'translate('+(11+i*6)+' '+(120-27*i)+')'}>
        <g className="ye-block" stroke={ink} strokeLinejoin="round" strokeWidth="2">
          <rect width={100-12*i} height="27" rx="5" fill={fill}/>
          <path d={'M7 6H'+(91-12*i)} stroke="white" opacity=".57" strokeWidth="3" strokeLinecap="round"/>
          <circle cx={50-6*i} cy="15" r="5.4" fill="#fff5d9" stroke="none"/>
        </g>
      </g>
    )}
  </svg>
}

function More() {
  const [count, stack] = useState(1)
  const [stopped, pause] = useState(false)
  const [more, ask] = useState(false)
  const full = count===blockPaint.length
  function build() {
    if (stopped || full) return
    stack(count+1)
    ask(true)
  }
  function start() {
    pause(false); stack(1); ask(false)
  }
  return <div className="ye-lab">
    <strong>你来决定，小塔搭多高</strong>
    <Lawn name="ye-more">
      <div className="ye-builder">
        <Friend pet="bunny" pose={stopped?'wave':full?'rest':'hold'}/>
        {!stopped && !full && <i style={{backgroundColor:blockPaint[count]}}/>}
      </div>
      <Tower count={count}/>
    </Lawn>
    {stopped?<Cue words="That’s enough." label="够了"/>:more?<Cue words="More, please." label="还要"/>:
      <div className="ye-tip">伸手要一块，摆手就停下</div>}
    {stopped ? <button type="button" className="ye-wide" onClick={start}><Repeat2 size={18}/>和小兔另搭一座</button> :
      <div className="ye-two">
        <button type="button" disabled={full} onClick={build}><Plus size={20}/>{full?'没有了':'再一块'}</button>
        <button type="button" onClick={()=>pause(true)}><Hand size={21}/>够了</button>
      </div>}
    <Feedback good={stopped}>{stopped?'你说够了，小兔就停下。塔有 '+count+' 块。换你给大人递积木，听听什么时候停。':
      full?'五块都搭上去了。小兔两手空空，摆摆手告诉它够了吧。':
      more?'小兔又递了一块。想再搭，就伸手说 More, please. 想停就摆手。':
        '伸手说 More, please. 小兔会递一块。摆手说 That’s enough. 它就停下。'}</Feedback>
  </div>
}

const pictureNames = {cat:'猫',hat:'帽子',cup:'杯子',pup:'小狗',sun:'太阳',bun:'小面包',bee:'蜜蜂',tree:'树'}
const tails = {cat:'æt',hat:'æt',cup:'ʌp',pup:'ʌp',sun:'ʌn',bun:'ʌn',bee:'iː',tree:'iː'}
type Word = keyof typeof tails
const sets:Word[][] = [['cat','cup','pup','hat'],['sun','bee','bun','tree'],['hat','cat','cup','pup'],['bee','bun','sun','tree']]
function Picture({word}:{word:Word}) {
  return <svg viewBox="0 0 100 94" aria-hidden="true" stroke={ink} strokeWidth={2.7} strokeLinejoin="round" strokeLinecap="round">
    {(word==='cat'||word==='pup') && <Face pet={word}/>}
    {word==='hat' && <>
      <path d="M19 58L26 24C28 16 41 13 51 20Q70 10 74 24L82 58" fill="#f7b146"/>
      <path d="M21 44Q50 55 79 44L83 57Q50 69 17 57Z" fill="#ef7663"/>
      <path d="M19 55Q53 67 81 55Q97 53 94 67C92 78 12 80 6 66Q4 52 19 55" fill="#ffcc61"/>
      <path d="M31 36L33 29" stroke="#fff4c7" strokeWidth="5"/>
    </>}
    {word==='cup' && <>
      <path d="M65 35C98 24 98 63 66 64L66 54Q88 52 80 43L67 45Z" fill="#83baf9"/>
      <path d="M12 27H70L65 66Q61 83 43 83Q20 83 17 66Z" fill="#77b5ee"/>
      <ellipse cx="41" cy="27" rx="29" ry="9" fill="#e1efff"/>
      <path d="M42 54C30 39 19 57 42 68C64 57 54 39 42 54" fill="#fff5d4" stroke="none"/>
    </>}
    {word==='sun' && <>
      {Array.from({length:10},(_,i)=><path key={i} transform={'rotate('+i*36+' 50 47)'} d="M50 5V14" stroke="#e79223" strokeWidth="6"/>)}
      <circle cx="50" cy="47" r="26" fill="#ffe175"/>
      <path d="M39 41V44M61 41V44M44 54Q50 61 56 54" fill="none"/>
    </>}
    {word==='bun' && <>
      <path d="M7 58C7 10 88 1 93 55C96 82 4 88 7 58Z" fill="#f0a451"/>
      <path d="M21 46Q30 20 55 28M45 45Q55 25 73 35" fill="none" stroke="#ffe5ad" strokeWidth="7"/>
      <path d="M11 62Q48 72 90 57" fill="none" stroke="#bc6f34"/>
      <path d="M33 53L35 51M55 51L56 49M78 46L76 49" stroke="#fff6ce" strokeWidth="3"/>
    </>}
    {word==='bee' && <>
      <path d="M47 45C71-4 22-3 37 40C7 7 3 51 38 51" fill="#d5f5ff"/>
      <ellipse cx="45" cy="59" rx="32" ry="22" fill="#ffda5d"/>
      <path d="M40 39Q30 56 41 79M57 40Q45 58 58 77" fill="none" strokeWidth="8"/>
      <circle cx="73" cy="51" r="18" fill="#ffdf76"/>
      <path d="M63 35L61 26M75 33L79 24M70 49V51M83 47V49M73 57Q77 60 80 56" fill="none"/>
    </>}
    {word==='tree' && <>
      <path d="M44 42L41 85H59L56 42Z" fill="#d39159"/>
      <path d="M27 26Q30 8 50 8Q71 8 73 25Q94 31 87 53Q83 69 64 63Q50 74 37 63Q12 68 12 45Q11 29 27 26" fill="#69bd89"/>
      <path d="M34 29Q44 17 54 21M23 45L26 41" fill="none" stroke="#bff2a2" strokeWidth="6"/>
    </>}
  </svg>
}

function Rhyme() {
  const [deck, next] = useState(0)
  const [first, start] = useState<Word>()
  const [second, compare] = useState<Word>()
  const [found, match] = useState<Word[][]>([])
  const done = found.length===2
  const last = found.at(-1)
  function choose(w:Word) {
    if (!first || first===w) {
      start(first===w?undefined:w); compare(undefined)
    } else if (tails[first]===tails[w]) {
      match([...found,[first,w]])
      start(undefined); compare(undefined)
    } else compare(w)
  }
  function change() {
    next((deck+1)%sets.length)
    start(undefined); compare(undefined); match([])
  }
  const words = first ? (second ? [first,second] : [first]) : last
  return <div className="ye-lab">
    <strong>碰一碰，找相同的小尾音</strong>
    <div className="ye-cards">
      {sets[deck].map(word=>{
        const pair = found.findIndex(p=>p.includes(word))
        return <button type="button" key={word} data-pair={pair} data-miss={second===word}
          aria-pressed={first===word} aria-label={pictureNames[word]+' '+word+(pair>=0?'，已配成第 '+(pair+1)+' 对':'')}
          disabled={pair>=0} onClick={()=>choose(word)}>
          <Picture word={word}/>
          <b lang="en">{word}</b>
          {pair>=0?<span><Check size={13}/>{pair+1}</span>:first===word?<span>1</span>:null}
        </button>
      })}
    </div>
    {words?<Cue words={words.join('. ')+'.'}/>:<div className="ye-tip">先点一张喜欢的图卡</div>}
    <Feedback good={!!last&&!first}>{first ?
      second ? (first[0]===second[0]?'开头像，后面不同。':'这两个尾音不同。')+'保留'+pictureNames[first]+'，换一张和它碰一碰。':
        '请读 '+first+'。再点一张连着听。想换第一张，再点它一次。' :
      last ? last.join(' 和 ')+' 都以 /'+tails[last[0]]+'/ 收尾，碰一下手！'+(done?'两对都找到了。':'再找另一对。'):
      '请大人陪读。每点一张听一个词，听到两个相同的小尾巴就碰一下手。'}</Feedback>
    {done && <button type="button" className="ye-wide" onClick={change}><Shuffle size={18}/>换四张图卡</button>}
  </div>
}

export const activities = {
  'english-hello': Hello,
  'english-listen': Listen,
  'english-name': Name,
  'english-choose': Choose,
  'english-more': More,
  'english-rhyme': Rhyme,
}
