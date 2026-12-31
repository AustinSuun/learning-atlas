import {useState, type ReactNode} from 'react'
import {
  ArrowLeftRight, Check, Ear, Eye, Footprints, Hand, HandHelping, MessageCircle,
  Palette, Pencil, PhoneCall, RefreshCw, ShieldCheck, Speech, UserRoundPlus,
} from 'lucide-react'
import './youngCivics.css'

type Pet='bear'|'rabbit'|'cat'
const names={bear:'小熊',rabbit:'小兔',cat:'小猫'}
const coats={
  bear:['#eeb173','#99582e','#4b8ee7'],
  rabbit:['#fffdf7','#ad7973','#f78566'],
  cat:['#fccc72','#a96229','#48b59a'],
}

function Play({title,note,done,children}:{title:string;note:string;done?:boolean;children:ReactNode}){
  return <div className="yc-lab">
    <strong className="yc-title">{title}</strong>
    {children}
    <p role="status" className={done?'yc-done':''}>{note}</p>
  </div>
}

function Stage({children,label,inside=false}:{children:ReactNode;label:string;inside?:boolean}){
  return <svg className="yc-stage" viewBox="0 0 340 164" role="img" aria-label={label} strokeLinejoin="round" strokeLinecap="round">
    {inside?<g>
      <rect width="340" height="164" fill="#e4f3ff"/>
      <path d="M0 111H340V164H0Z" fill="#ffedce"/>
      <path d="M0 111H340" stroke="#fff" strokeWidth="6"/>
      <path d="M0 22Q170 67 340 22" fill="none" stroke="#99b9db" strokeWidth="1.4"/>
      {[22,58,94,130,166,202,238,274,310].map((x,i)=><path key={x} d="M-8 0H8L0 13Z"
        fill={['#f9b653','#72c3ae','#fc937a'][i%3]} transform={'translate('+x+' '+(44-(x-170)**2/1290)+') rotate('+(170-x)/11+')'}/>)}
    </g>:<g>
      <rect width="340" height="164" fill="#e3f4ff"/>
      <path d="M-6 30Q-3 20 12 20Q23 0 40 19Q58 16 60 30ZM254 34Q258 23 268 24Q277 10 294 26Q307 23 310 34Z" fill="white"/>
      <path d="M0 95Q85 64 184 101Q298 71 340 94V164H0Z" fill="#c6ecd5"/>
      <path d="M0 111Q108 135 200 108Q306 85 340 107V164H0Z" fill="#ace0c4"/>
      {[14,110,220,312].map((x,i)=><path key={x} d="M0 2L-4 -2M3 2L7 -5" transform={'translate('+x+' '+(119+i%2*28)+')'} fill="none" stroke="#6cbe9b" strokeWidth="2.5"/>)}
    </g>}
    {children}
  </svg>
}

// Every puppet stands on the same baseline. Move the outer group without scaling its travel.
function PetFigure({pet,x,y=132,size=1,wave=false,uneasy=false,grown=false}:{
  pet:Pet;x:number;y?:number;size?:number;wave?:boolean;uneasy?:boolean;grown?:boolean
}){
  const [fur,outline,shirt]=coats[pet]
  return <g className="yc-shift" style={{transform:'translate('+x+'px,'+y+'px)'}}>
    <g transform={'scale('+size+')'} fill={fur} stroke={outline} strokeWidth="1.7">
      <ellipse cy="1" rx="32" ry="5" fill="#3b635a" opacity=".16" stroke="none"/>
      {[-1,1].map(side=><g key={side} transform={'scale('+side+' 1)'}>
        <ellipse cx="11" cy="-5" rx="9" ry="6"/>
        {wave&&side===1?<path d="M15 -28Q28 -27 30 -40Q34 -49 41 -43Q46 -36 35 -24Q27 -16 16 -17Z"/>:
          <ellipse cx="21" cy="-26" rx="6.5" ry="13" transform="rotate(-25 21 -26)"/>}
        {pet==='rabbit'?<>
          <rect x="5" y="-101" width="17" height="40" rx="9" transform="rotate(9 13 -70)"/>
          <path d="M13 -73L16 -92" stroke="#ffbeaf" strokeWidth="6"/>
        </>:pet==='bear'?<>
          <circle cx="22" cy="-72" r="11"/>
          <circle cx="22" cy="-72" r="6" fill="#fed4af" stroke="none"/>
        </>:<path d="M10 -72L26 -86Q30 -85 28 -57Z"/>}
      </g>)}
      <path d="M-16 -36Q-22 -24 -19 -9Q0 -5 19 -9Q22 -24 16 -36Z" fill={grown?'#7764be':shirt} stroke={grown?'#564599':'#465478'} strokeWidth="1.5"/>
      <path d="M-8 -22L0 -15L8 -22" fill="none" stroke="#fff" strokeWidth="3"/>
      <path d="M-31 -51Q-31 -79 0 -78Q31 -79 31 -51Q34 -29 0 -29Q-34 -29 -31 -51Z"/>
      {pet==='cat'&&<path d="M-9 -75L-6 -68M0 -76V-68M9 -75L6 -68" stroke="#d48530" strokeWidth="3.5"/>}
      <g stroke="none">
        <ellipse cy="-44" rx="12" ry="10" fill={pet==='rabbit'?'#fff4ea':'#fff0d5'}/>
        {[-1,1].map(side=><g key={side}>
          <ellipse cx={side*20} cy="-46" rx="5.5" ry="3.3" fill="#fa967e"/>
          <ellipse cx={side*12} cy="-54" rx="2.8" ry="3.5" fill="#413649"/>
          <circle cx={side*12-.7} cy="-55" r=".8" fill="#fff"/>
          {grown&&<circle cx={side*12} cy="-54" r="8.3" fill="none" stroke="#594467" strokeWidth="1.7"/>}
        </g>)}
        {grown&&<path d="M-4 -54H4" stroke="#594467" strokeWidth="1.7"/>}
        <path d="M-4 -48Q0 -51 4 -48Q4 -45 0 -44Q-4 -45 -4 -48Z" fill="#56353b"/>
        <path d={uneasy?'M-5 -39Q0 -44 5 -39':'M-6 -42Q0 -35 6 -42'} fill="none" stroke="#56353b" strokeWidth="2"/>
      </g>
    </g>
  </g>
}

function Car({x,y,left=false,scale=1}:{x:number;y:number;left?:boolean;scale?:number}){
  return <g className="yc-shift" style={{transform:'translate('+x+'px,'+y+'px)'}}>
    <g transform={'scale('+(left?-scale:scale)+' '+scale+')'} stroke="#af492d" strokeWidth="1.7">
      <path d="M-27 -11V-21Q-27 -25 -21 -25L-16 -34Q-14 -38 -8 -38H6Q11 -38 17 -25L24 -23Q28 -22 28 -16V-11Q28 -7 24 -7H-23Q-27 -7 -27 -11Z" fill="#fa7654"/>
      <path d="M-17 -25L-12 -34H-4V-25ZM0 -34H6L12 -25H0Z" fill="#ddf6ff" strokeWidth="1.1"/>
      <rect x="20" y="-19" width="8" height="5" rx="2.2" fill="#ffec8d" stroke="none"/>
      {[-16,16].map(dx=><g key={dx}><circle cx={dx} cy="-8" r="7.5" fill="#344967" stroke="none"/><circle cx={dx} cy="-8" r="3.3" fill="#dae5f2" stroke="none"/></g>)}
    </g>
  </g>
}

function Turns(){
  const [moves,push]=useState(0)
  const [wait,remind]=useState(false)
  const turn=Math.floor(moves/2)%2
  const half=moves%2===1
  const who=turn?'小兔':'小熊'
  function drive(i:number){
    remind(turn!==i)
    if(turn===i)push(moves+1)
  }
  const note=wait?(half?'小车还在半路。等'+who+'推到旗子下再换手。':moves?'已经换手啦，这次请'+who+'推。':'小车停在小熊这边。先让小熊推到对面，好吗？'):
    half?'到半路了，还是'+who+'推。指一指，还差哪一段？':
    moves?'到站换手！轮到'+who+'把车推回去。':'约好到旗子下就换手。先点小熊推车。'
  return <Play title="小车到站就换手" note={note} done={moves>0&&!half&&!wait}>
    <Stage label={(half?'小车在半路':'小车在'+who+'站')+'，轮到'+who+'推车'}>
      <rect x="7" y="126" width="326" height="31" rx="15" fill="#7b95ab"/>
      <path d="M20 142H320" stroke="#f6faff" strokeWidth="3" strokeDasharray="12 10"/>
      {[50,290].map((x,i)=><g key={x}>
        <g transform={'translate('+(i?327:13)+' 0) scale('+(i?-1:1)+' 1)'}>
          <path d="M0 131V59" stroke="#485c82" strokeWidth="3.6"/>
          <path d="M1 59L31 70L1 81Z" fill={i?'#ff8763':'#4679db'} stroke="white" strokeWidth="2"/>
        </g>
        <PetFigure pet={i?'rabbit':'bear'} x={x+(i?-15:15)} y={116} size={.94} wave={turn===i}/>
      </g>)}
      <g transform={'translate(170 67) scale('+(turn?-1:1)+' 1)'} stroke="#3364be" fill="none" strokeWidth="5.8">
        <path d="M-25 0H23M10 -13L23 0L10 13"/>
        <path d="M-39 0H-38" opacity=".5"/>
      </g>
      <Car x={half?170:turn?285:55} y={151} left={turn===1}/>
    </Stage>
    <div className="yc-actions">
      {['小熊','小兔'].map((pet,i)=><button type="button" key={pet} onClick={()=>drive(i)} aria-current={turn===i?'step':undefined}>
        {turn===i?<Hand size={18} aria-hidden/>:null}{pet}推车
      </button>)}
    </div>
  </Play>
}

function Crayon({x,y,color,angle}:{x:number;y:number;color:string;angle:number}){
  return <g className="yc-shift" style={{transform:'translate('+x+'px,'+y+'px) rotate('+angle+'deg)'}}>
    <g stroke="#8b583d" strokeWidth="1.6">
      <rect x="-7" y="-23" width="14" height="43" rx="3.5" fill={color}/>
      <path d="M-7 18H7L0 31Z" fill={color}/>
      <path d="M-7 -15H7V12H-7Z" fill="#fff" fillOpacity=".57" stroke="none"/>
      <path d="M-4 -4L0 0L4 -4" fill="none"/>
    </g>
  </g>
}

function SunPaper({color}:{color?:string}){
  return <g transform="translate(170 100) rotate(-4)">
    <rect x="-51" y="-49" width="102" height="104" rx="5" fill="#ad785c" opacity=".18"/>
    <rect x="-52" y="-53" width="102" height="104" rx="5" fill="#fffefa" stroke="#c4ac92" strokeWidth="1.5"/>
    <path d="M-17 -55H17V-46H-17Z" fill="#85c5b4"/>
    <g stroke={color||'#a7b8c8'} strokeWidth={color?5:2.8}>
      {Array.from({length:10},(_,i)=><path key={i} transform={'rotate('+i*36+')'} d="M0 28V37"/>)}
      <circle r="21" fill={color||'none'} strokeDasharray={color?'none':'5 5'}/>
    </g>
    {color&&<g fill="#603b40">
      <circle cx="-8" cy="-3" r="2.2"/><circle cx="8" cy="-3" r="2.2"/>
      <path d="M-6 5Q0 12 6 5" fill="none" stroke="#603b40" strokeWidth="2.3"/>
    </g>}
  </g>
}

type Loan='ready'|'waiting'|'yes'|'no'|'holding'|'drawn'|'back'|'own'
function Borrow(){
  const [step,act]=useState<Loan>('ready')
  const [early,warn]=useState(false)
  const yellow='#ffc226',red='#fc7359'
  const borrowed=step==='holding'||step==='drawn'
  const done=step==='back'||step==='own'
  const color=step==='own'?red:step==='drawn'||step==='back'?yellow:undefined
  const lines={
    ready:'小兔想用小熊的黄笔。先问一声“能借我画个太阳吗？”',
    waiting:'轮到你扮小熊。可以答应，也可以说“我还要用”。',
    yes:'小熊说“可以呀”。听到答应，小兔可以拿黄笔了。',
    no:'小熊说“我还要用”。把黄笔留给它，小兔还有自己的红笔。',
    holding:'黄笔借到了。帮小兔把太阳涂满吧。',
    drawn:'太阳画好了。用完别忘了把黄笔还给小熊。',
    back:'黄笔回到小熊手里啦！再换张纸，试试小熊不借时怎么办。',
    own:'小兔用自己的红笔画好了。再换张纸，试试小熊答应时怎么做。',
  }
  function go(next:Loan){
    if(next==='holding'&&step!=='yes'){warn(true);return}
    warn(false)
    act(next)
  }
  const note=early?(step==='no'?'小熊还要用，黄笔留在原处。点小兔自己的红笔吧。':'小熊还没答应，黄笔留在原处。点“问小熊”试一试。'):lines[step]
  return <Play title="小兔想画一个太阳" note={note} done={done}>
    <Stage inside label={'左边小熊，右边小兔。黄笔在'+(borrowed?'小兔':'小熊')+'手里。'+(color?'纸上有一个'+(color===red?'红':'黄')+'太阳。':'纸上的太阳还没涂色。')}>
      <PetFigure pet="bear" x={51} y={122} wave={step==='yes'}/>
      <PetFigure pet="rabbit" x={287} y={122} wave={step==='waiting'}/>
      <path d="M0 117H340V164H0Z" fill="#e9b584"/>
      <path d="M0 121H340" stroke="#ffd5a6" strokeWidth="4"/>
      <SunPaper color={color}/>
      <Crayon x={borrowed?247:88} y={104} angle={borrowed?25:-25} color={yellow}/>
      <Crayon x={step==='own'?246:298} y={step==='own'?102:139} angle={step==='own'?25:87} color={red}/>
      {step==='waiting'&&<text x="170" y="36" textAnchor="middle" fontWeight="bold" fontSize="29" fill="#2c57af">?</text>}
    </Stage>
    <div className="yc-actions">
      {step==='waiting'?<>
        <button type="button" onClick={()=>go('yes')}><Check aria-hidden/>可以借</button>
        <button type="button" onClick={()=>go('no')}><Hand aria-hidden/>我还要用</button>
      </>:done?<button type="button" onClick={()=>go('ready')}><RefreshCw aria-hidden/>换张纸</button>:
        step==='holding'?<button type="button" onClick={()=>go('drawn')}><Pencil aria-hidden/>涂黄太阳</button>:
        step==='drawn'?<button type="button" onClick={()=>go('back')}><HandHelping aria-hidden/>还给小熊</button>:<>
          {step==='ready'&&<button type="button" onClick={()=>go('waiting')}><MessageCircle aria-hidden/>问小熊</button>}
          <button type="button" onClick={()=>go('holding')}><i className="yc-dot" style={{background:yellow}} aria-hidden/>拿黄笔</button>
          {step==='no'&&<button type="button" onClick={()=>go('own')}><i className="yc-dot" style={{background:red}} aria-hidden/>用红笔</button>}
        </>}
    </div>
  </Play>
}

function Stop(){
  const [said,say]=useState(false)
  const [away,step]=useState(false)
  const [safe,help]=useState(false)
  const note=safe?'老师来了，陪小兔待在安全的地方。说不出“停”也能求助，保护孩子是大人的责任。':
    away?(said?'小猫停下了，小兔也退开了。还可以找信得过的大人。':'小兔拉开了距离。没说出“停”，也可以直接找老师。'):
    said?'“停，我不想抱了。”小猫停下了。还可以走开，或找信得过的大人。':
    '只演玩偶，不碰孩子。小兔不想抱了，选个动作帮它。可以直接找老师。'
  return <Play title="小兔改变主意了" note={note} done={safe}>
    <Stage label={'小兔'+(said?'说了停，':'')+(away?'退开了，':'')+(safe?'老师来到身边保护它。':'不想抱了。')}>
      <PetFigure pet="cat" x={safe||said?48:62} y={137} wave={!said&&!safe}/>
      <PetFigure pet="rabbit" x={away?199:149} y={137} uneasy={!safe} wave={said}/>
      {said&&<g transform="translate(104 48)">
        <path d="M-12 -25H12L25 -12V12L12 25H-12L-25 12V-12Z" fill="#d94f34" stroke="white" strokeWidth="3"/>
        <text y="9" fontSize="25" fontWeight="bold" textAnchor="middle" fill="#fff">停</text>
      </g>}
      {away&&<path d="M91 124H154L144 115M154 124L144 133" stroke="#2d7169" strokeWidth="4" fill="none" strokeDasharray="6 6"/>}
      {safe?<g>
        <PetFigure pet="bear" x={285} y={135} size={1.32} grown/>
        <g transform="translate(263 119)"><path d="M0 -21L19 -14Q22 11 0 21Q-22 11 -19 -14Z" fill="#16846f" stroke="white" strokeWidth="2.5"/>
          <path d="M-8 0L-2 6L9 -7" fill="none" stroke="white" strokeWidth="4"/></g>
      </g>:<g transform="translate(288 93)">
        <path d="M0 46V-26" stroke="#966138" strokeWidth="11"/>
        <path d="M-22 5Q-43 7 -39 -12Q-44 -27 -21 -34Q-18 -55 -1 -56Q20 -56 23 -34Q47 -27 40 -6Q35 8 21 5Q0 17 -22 5Z" fill="#69bea2"/>
      </g>}
    </Stage>
    <div className="yc-actions yc-trio">
      <button type="button" aria-pressed={said} onClick={()=>say(true)}><Hand aria-hidden/>说停</button>
      <button type="button" aria-pressed={away} onClick={()=>step(true)}><Footprints aria-hidden/>退开</button>
      <button type="button" aria-pressed={safe} onClick={()=>help(true)}><ShieldCheck aria-hidden/>找老师</button>
    </div>
  </Play>
}

function Counter({x}:{x:number}){
  return <g transform={'translate('+x+' 0)'}>
    <rect x="-51" y="13" width="102" height="115" rx="12" fill="#f8fcff" stroke="#94bfe8" strokeWidth="2"/>
    <PetFigure pet="cat" x={0} y={119} size={.96} grown/>
    <rect x="-52" y="94" width="104" height="47" rx="5" fill="#3c6dc8"/>
    <rect x="-56" y="90" width="112" height="9" rx="3" fill="#8eb8f5"/>
    <text textAnchor="middle" y="128" fill="#fff" fontWeight="bold" fontSize="23">服务台</text>
  </g>
}

function Lost(){
  const [mirror,turn]=useState(false)
  const [phase,set]=useState<'lost'|'wait'|'near'|'together'>('lost')
  const near=phase==='near',done=phase==='together'
  const atDesk=near||done
  const desk=mirror?272:68,door=340-desk
  const note=done?'工作人员帮忙联系了家人。小熊留在显眼的服务台旁，等到了家人。':
    near?'请替小熊说“我和家人走散了，请帮我联系他们。”再点“请帮忙”。':
    phase==='wait'?'“不，我在这里等。”小熊不跟陌生人走。找旁边的服务台帮忙吧。':
    '只用玩偶演。有人要带小熊去停车场。留在安全、显眼的地方，找谁帮忙？'
  return <Play title="小熊和家人走散了" note={note} done={done}>
    <Stage inside label={'服务台在'+(mirror?'右':'左')+'边。小熊'+(done?'和家人团聚。':near?'来到服务台旁。':'留在大厅里。')}>
      <g transform={'translate('+door+' 0)'} opacity={done ? .35 : 1}>
        <path d="M-44 121V31H44V121Z" fill="#fbfbf9" stroke="#9aadc2" strokeWidth="5"/>
        <rect x="-42" y="58" width="84" height="61" fill="#dae0e6"/>
        <text textAnchor="middle" y="51" fontWeight="bold" fontSize="19" fill="#475569">停车场</text>
        <Car x={0} y={108} scale={.89}/>
      </g>
      <Counter x={desk}/>
      {done&&<PetFigure pet="bear" x={mirror?105:235} y={151} grown size={1.11}/>}
      <ellipse cx={atDesk?(mirror?187:153):170} cy="148" rx="38" ry="9" fill="#fff9d3" stroke="#dfa33c" strokeWidth="2"/>
      <PetFigure pet="bear" x={atDesk?(mirror?187:153):170} y={146} size={.86} wave={atDesk} uneasy={!done}/>
      {phase==='wait'&&<g transform={'translate('+door+' 87)'}>
        <circle r="31" stroke="#c74a32" strokeWidth="5" fill="white" fillOpacity=".6"/>
        <path d="M-22 -22L22 22" stroke="#c74a32" strokeWidth="5"/>
      </g>}
    </Stage>
    <div className="yc-actions">
      {done?<button type="button" onClick={()=>{turn(!mirror);set('lost')}}><ArrowLeftRight aria-hidden/>换个大厅</button>:
        near?<button type="button" onClick={()=>set('together')}><PhoneCall aria-hidden/>请帮忙</button>:
        (mirror?['door','desk']:['desk','door']).map(option=>option==='desk'?
          <button type="button" key={option} onClick={()=>set('near')}><HandHelping aria-hidden/>找服务台</button>:
          <button type="button" key={option} onClick={()=>set('wait')}><Hand aria-hidden/>不跟着走</button>)}
    </div>
  </Play>
}


type Tile='树下'|'屋旁'|'画画'|'玩球'|'搭积木'
const locations:Tile[]=['树下','屋旁']
const games:Tile[]=['画画','玩球']
const hobbies:Tile[]=['画画','搭积木']

function Picture({item,colorful=true}:{item:Tile;colorful?:boolean}){
  switch(item){
    case '树下':return <g>
      <ellipse cx="36" cy="63" rx="32" ry="5" fill="#bbe2c2"/>
      <path d="M32 62L33 29H41L44 62Z" fill="#bb8146" stroke="#81572d" strokeWidth="2"/>
      <path d="M11 23Q13 16 20 15Q26 1 39 5Q55 5 55 19Q73 22 66 39Q60 51 47 44Q33 55 23 45Q4 48 4 32Q5 26 11 23Z" fill="#62c695" stroke="#258966" strokeWidth="2"/>
      <path d="M21 24Q22 18 27 18M34 14Q37 12 41 14" fill="none" stroke="#bceba7" strokeWidth="4"/>
      <circle cx="48" cy="30" r="5" fill="#fd8464"/>
    </g>
    case '屋旁':return <g>
      <rect x="11" y="27" width="50" height="37" rx="4" fill="#ffdda2" stroke="#af7135" strokeWidth="2"/>
      <path d="M4 33L36 5L68 33Z" fill="#f38065" stroke="#bd4c38" strokeWidth="2"/>
      <path d="M40 64V45Q48 39 54 45V64Z" fill="#bd7c4b"/>
      <rect x="18" y="41" width="14" height="14" rx="2" fill="#9ddcff" stroke="white" strokeWidth="2.5"/>
      <circle cx="36" cy="23" r="4" fill="#fff5d3"/>
    </g>
    case '玩球':return <g>
      <circle cx="36" cy="36" r="30" fill="#fff9df" stroke="#b47331" strokeWidth="2"/>
      <path d="M24 9Q37 18 46 28Q60 28 65 39Q68 22 52 11Q37 2 24 9Z" fill="#44ab8b"/>
      <path d="M43 25Q15 17 6 38Q8 53 20 60Q13 38 43 25Z" fill="#f68164"/>
      <path d="M45 26Q41 49 27 64Q45 69 56 58Q60 44 45 26Z" fill="#fcb73d"/>
      <ellipse cx="44" cy="26" rx="9" ry="6" fill="#fff" stroke="#b47331" strokeWidth="1.6"/>
    </g>
    case '画画':return <g>
      <rect x="6" y="8" width="57" height="57" rx="5" fill="#fffefa" stroke="#7198c6" strokeWidth="2"/>
      <path d="M15 52Q36 31 54 52V57H15Z" fill="#9bdaac"/>
      <path d="M16 42A19 19 0 0 1 54 42" stroke={colorful?'#f57657':'#83accf'} strokeWidth="6" fill="none"/>
      <path d="M22 42A13 13 0 0 1 48 42" stroke={colorful?'#ffcc50':'#a9c5dd'} strokeWidth="6" fill="none"/>
      <path d="M28 42A7 7 0 0 1 42 42" stroke={colorful?'#68b89b':'#c5d8e8'} strokeWidth="6" fill="none"/>
      <g transform="translate(55 31) rotate(29) scale(.76)"><Crayon x={0} y={0} color="#ffb735" angle={0}/></g>
    </g>
    case '搭积木':return <g stroke="#566482" strokeWidth="1.6">
      <rect x="5" y="37" width="25" height="26" rx="3" fill="#66a2e8"/>
      <rect x="42" y="37" width="25" height="26" rx="3" fill={colorful?'#67c2a0':'#8fb5e1'}/>
      <rect x="5" y="25" width="62" height="13" rx="3" fill={colorful?'#ffca5a':'#a8ccee'}/>
      <path d="M16 25L36 5L56 25Z" fill={colorful?'#f48266':'#5889ca'}/>
      <circle cx="17" cy="49" r="5" fill="#fff" stroke="none"/>
    </g>
  }
}

function Card({item}:{item:Tile}){
  return <svg viewBox="0 0 72 72" className="yc-card" strokeLinecap="round" strokeLinejoin="round" aria-hidden><Picture item={item}/></svg>
}

function Tiles({options,selected,pick,label}:{options:Tile[];selected?:Tile;pick:(item:Tile)=>void;label:string}){
  return <div className="yc-actions yc-tiles" role="group" aria-label={label}>
    {options.map(item=><button type="button" key={item} onClick={()=>pick(item)} aria-pressed={selected===item}>
      <Card item={item}/>{item}
    </button>)}
  </div>
}

const stories:[Pet,Tile,Tile][]=[['cat','树下','玩球'],['rabbit','屋旁','画画'],['bear','树下','画画'],['rabbit','屋旁','玩球']]
function Listen(){
  const [round,change]=useState(0)
  const [place,where]=useState<Tile>()
  const [game,what]=useState<Tile>()
  const [show,reveal]=useState(true)
  const [pet,target,action]=stories[round]
  const correct=place===target&&game===action
  const note=correct?names[pet]+'点头了。换你说一句，让大人听完再说回来。':
    show?'请大人读完上面的话。听清后，上下各点一张图，说回给伙伴听。':
    !place?'伙伴想在哪里玩？点上排的一张图。':
    !game?'听完还要记得，伙伴想做什么。点下排的一张图。':
    place!==target?'伙伴摇头了。再听听说的是哪里，换一张地点图。':'地方听对了。再听听想做什么，换一张游戏图。'
  function next(){
    change((round+1)%stories.length)
    where(undefined);what(undefined);reveal(true)
  }
  return <Play title="听完，拼出伙伴的话" note={note} done={correct}>
    <div className="yc-listen">
      <div className="yc-quote">
        <svg aria-hidden viewBox="0 0 80 108"><PetFigure pet={pet} x={40} y={102} wave={correct} uneasy={Boolean(place&&game&&!correct)}/></svg>
        <span>{names[pet]}说<br/>{show?'“我想在'+target+action+'。”':correct?'“对，你听清啦！”':'“你听到了什么？”'}</span>
      </div>
      <div className="yc-reply" role="img" aria-label={'你想在'+(place||'哪里')+(game||'做什么')+'，对吗？'}>
        <span>你想在</span>{[place,game].map((part,i)=><span className="yc-slot" key={i}>{part?<Card item={part}/>:'？'}</span>)}<span>对吗？</span>
      </div>
    </div>
    <Tiles label="在哪里" options={locations} selected={place} pick={item=>{where(item);reveal(false)}}/>
    <Tiles label="做什么" options={games} selected={game} pick={item=>{what(item);reveal(false)}}/>
    <div className="yc-actions">
      {correct?<button type="button" onClick={next}><RefreshCw aria-hidden/>换句新话</button>:
        <button type="button" onClick={()=>reveal(!show)}><Ear aria-hidden/>{show?'听完藏起来':'请再说一遍'}</button>}
    </div>
  </Play>
}

const reasons=['我喜欢颜色','我想和你玩','我自己说']
function Choose(){
  const [thing,choose]=useState<Tile>()
  const [reason,give]=useState<number>()
  const done=thing!==undefined&&reason!==undefined
  const note=!thing?'两个游戏都能玩。点一张图，选你现在最想做的事。':
    reason===undefined?'下面哪一个像你的想法？也可以指一指，或用自己的话来说。':
    '请大人把孩子的想法说回来，问一声“我听对了吗？”改主意也可以，再点一张图。'
  return <Play title="我想玩什么，为什么？" note={note} done={done}>
    <Stage label={'小兔'+(thing?'选择了'+thing:'还在想玩什么')+(reason===1?'，小熊也来一起玩。':reason===0?'，画面多了彩色装饰。':'。')}>
      <ellipse cx="170" cy="131" rx="129" ry="24" fill="#fff1c5" stroke="#f0c470" strokeWidth="2"/>
      <PetFigure pet="rabbit" x={thing?70:121} y={133} wave={reason===2}/>
      {thing?<g transform="translate(116 30) scale(1.5)"><Picture item={thing} colorful={reason===0}/></g>:
        <g fill="white" stroke="#8ab7db" strokeWidth="2">
          <circle cx="167" cy="65" r="6"/><circle cx="177" cy="54" r="8"/><rect x="183" y="16" width="121" height="69" rx="31"/>
          <g transform="translate(192 23) scale(.75)" stroke="none"><Picture item="画画"/></g>
          <g transform="translate(245 23) scale(.75)" stroke="none"><Picture item="搭积木"/></g>
        </g>}
      {reason===1&&<PetFigure pet="bear" x={272} y={132} wave/>}
      {reason===0&&['#fb7554','#ffc445','#75c897','#6899eb'].map((color,i)=>
        <g key={color} transform={'translate('+(240+i*20)+' '+(43+i%2*11)+')'}>
          <path d="M0 7Q-4 33 0 57" stroke="#576576" strokeWidth="1.5" fill="none"/>
          <ellipse rx="12" ry="16" fill={color} stroke="white" strokeWidth="2"/>
          <path d="M-6 -2Q-6 -7 -3 -8" stroke="white" strokeWidth="2" fill="none"/>
        </g>)}
      {reason===2&&<g transform="translate(246 28)">
        <path d="M0 0H63Q70 0 70 9V35Q70 44 63 44H19L4 57L7 44H0Q-9 44 -9 35V9Q-9 0 0 0Z" fill="white" stroke="#5988ce" strokeWidth="2"/>
        {[13,31,49].map(cx=><circle key={cx} cx={cx} cy="22" r="4" fill="#5988ce"/>)}
      </g>}
    </Stage>
    <div className="yc-sentence">我想{thing||'……'}，因为{reason===undefined||reason===2?'……':reasons[reason]+'。'}</div>
    <Tiles label="我想" options={hobbies} selected={thing} pick={choose}/>
    <div className="yc-actions yc-trio" role="group" aria-label="因为">
      {[Palette,UserRoundPlus,Speech].map((Icon,i)=><button type="button" key={i} disabled={!thing} onClick={()=>give(i)} aria-pressed={reason===i}>
        <Icon aria-hidden/>{['爱颜色','一起玩','自己说'][i]}
      </button>)}
    </div>
  </Play>
}

const blocks=['#5396ec','#f9b647']
function Join(){
  const [watch,change]=useState(true)
  const [invited,invite]=useState(false)
  const [moved,move]=useState([false,false])
  const [done,finish]=useState(false)
  const [miss,remind]=useState(false)
  const free=moved.every(Boolean)
  const guest=watch?'cat':'rabbit'
  const reply=names[guest]+(watch?'说“我想先看。”':'说“我想放桥面！”')
  const note=done?(watch?'小猫坐下来看了。可以告诉它“想一起搭时告诉我。”':'小兔放上桥面，小熊搭好桥墩。两人一起把桥搭好了。'):
    !invited?'请替小熊问“你愿意一起搭桥吗？”先听听伙伴怎么说。':
    miss?reply+(watch?' 让它自己选什么时候加入吧。':' 让它来搭最后一块吧。'):
    free?reply+' 谁来放最后一块呢？':reply+' 点下面的积木，挪去做桥墩，给它空个位。'
  function put(forGuest:boolean){
    remind(forGuest===watch)
    if(forGuest!==watch)finish(true)
  }
  function again(){
    change(!watch);invite(false);move([false,false]);finish(false);remind(false)
  }
  return <Play title="给新伙伴留个位" note={note} done={done}>
    <Stage inside label={'小熊'+(invited?'邀请':'想邀请')+names[guest]+'搭桥。'+(done?(watch?'小猫在看。':'小兔放了桥面。'):free?'坐垫空出来了。':'坐垫上有积木。')}>
      <PetFigure pet="bear" x={48} y={115} wave={invited}/>
      <path d="M83 139Q150 117 202 139L216 164H67Z" fill="#86cde8"/>
      <path d="M137 148Q142 143 149 148T161 148" stroke="#edfcff" strokeWidth="3" fill="none"/>
      <rect x="226" y="134" width="96" height="20" rx="10" fill="#8bd2b7" stroke="#30896e" strokeWidth="2"/>
      <path d="M236 141H310" stroke="#d1f2d9" strokeWidth="3"/>
      <PetFigure pet={guest} x={done&&!watch?237:274} y={done?139:98} size={done ? .9 : .85} wave={invited&&!watch}/>
      {blocks.map((fill,i)=><g key={fill}>
        <rect x={97+i*64} y="105" width="32" height="36" rx="3" stroke="#947647" strokeWidth="2" strokeDasharray="4 5" fill="#fff9e8"/>
        <g className="yc-shift" style={{transform:'translate('+(moved[i]?97+i*64:238+i*40)+'px,'+(moved[i]?105:98)+'px)'}}>
          <rect width="32" height="36" fill={fill} rx="4" stroke="#515472" strokeWidth="1.7"/>
          {i?<path d="M16 9L25 24H7Z" fill="#fff9dc"/>:<circle cx="16" cy="18" r="8" fill="#ebf5ff"/>}
        </g>
      </g>)}
      <g className="yc-shift" style={{transform:done?'translate(90px,88px)':'translate(7px,131px)'}}>
        <rect width={done?110:76} height="17" rx="4" fill="#f67f63" stroke="#a34732" strokeWidth="1.8"/>
        <path d="M7 6H65" stroke="#ffc1a1" strokeWidth="3"/>
      </g>
      {invited&&!done&&<g>
        <rect x="98" y="12" width="125" height="51" rx="14" fill="#fff" stroke="#81a7cf" strokeWidth="2"/>
        <path d="M198 60L227 74L216 54" fill="white" stroke="#81a7cf" strokeWidth="2"/>
        <text x="160" y="45" fontSize="21" fill="#2c4873" textAnchor="middle">{watch?'我先看':'我放桥面'}</text>
      </g>}
    </Stage>
    <div className="yc-actions">
      {!invited?<button type="button" onClick={()=>invite(true)}><UserRoundPlus aria-hidden/>邀请{names[guest]}</button>:
        done?<button type="button" onClick={again}><RefreshCw aria-hidden/>换个伙伴</button>:
        free?<>
          <button type="button" onClick={()=>put(false)}><Eye aria-hidden/>我搭它看</button>
          <button type="button" onClick={()=>put(true)}><HandHelping aria-hidden/>请它来搭</button>
        </>:blocks.map((color,i)=><button type="button" key={color} aria-pressed={moved[i]} onClick={()=>move(moved.map((b,j)=>j===i?!b:b))}>
          <i className={'yc-piece yc-piece-'+i} style={{background:color}} aria-hidden/>{moved[i]?'放回':i?'挪三角块':'挪圆点块'}
        </button>)}
    </div>
  </Play>
}

export const activities={
  'law-turns':Turns,
  'law-borrow':Borrow,
  'law-stop':Stop,
  'law-lost':Lost,
  'politics-listen':Listen,
  'politics-choose':Choose,
  'politics-join':Join,
}
