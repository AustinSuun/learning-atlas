import {useState,type ComponentType,type ReactNode} from 'react'
import './shapeStudio.css'

const seq=(n:number)=>Array.from({length:n},(_,i)=>i)
const fmt=(n:number)=>String(Number(n.toFixed(2)))
const blue='#265fc0',mint='#0b7964',orange='#b65512'
type SetProps={index:number}

function Studio({title,count,Task}:{title:string,count:number,Task:ComponentType<SetProps>}){
  const [index,next]=useState(0)
  return <div className="qss-studio">
    <div className="qss-head">
      <strong>{title}</strong>
      <button type="button" onClick={()=>next((index+1)%count)}>换一组 {index+1}/{count}</button>
    </div>
    <Task key={index} index={index}/>
  </div>
}

function Board({guide,desc,image,stats,controls,answer,tryMore,talk,children}:{
  guide:string,desc:string,image:ReactNode,stats:[[string,string],[string,string]],controls:ReactNode,
  answer:string,tryMore?:boolean,talk:string,children:ReactNode
}){
  return <>
    <p className="qss-guide">{guide}</p>
    <div className="qss-layout">
      <div className="qss-board">
        <svg viewBox="0 0 304 212" role="img" aria-label={desc}>{image}</svg>
        <div className="qss-info">{stats.map(([label,value])=><div key={label}><span>{label}</span><b>{value}</b></div>)}</div>
      </div>
      <div className="qss-controls">{controls}</div>
    </div>
    <div className={'qss-feedback'+(tryMore?' qss-try':'')} role="status" aria-atomic="true">
      <strong>{answer}</strong>{children}
    </div>
    <p className="qss-talk"><b>两人互查　</b>{talk}</p>
  </>
}

function Move({name,value,on,min,max,step=1,read,spoken}:{name:string,value:number,on:(n:number)=>void,min:number,max:number,step?:number,read:string,spoken?:string}){
  return <div className="qss-range">
    <div>{name}<output>{read}</output></div>
    <div className="qss-track">
      <button type="button" aria-label={'减小'+name} disabled={value<=min} onClick={()=>on(value-step)}>−</button>
      <input aria-label={name} aria-valuetext={spoken??read} type="range" value={value} min={min} max={max} step={step} onChange={e=>on(e.target.valueAsNumber)}/>
      <button type="button" aria-label={'增大'+name} disabled={value>=max} onClick={()=>on(value+step)}>＋</button>
    </div>
  </div>
}

function Grid({w,h,u,x=0,y=0}:{w:number,h:number,u:number,x?:number,y?:number}){
  return <g transform={'translate('+x+' '+y+')'} stroke="#95b5d4" strokeWidth=".9" fill="none">
    {seq(w+1).map(i=><path key={'x'+i} d={'M'+i*u+' 0V'+h*u}/>)}
    {seq(h+1).map(i=><path key={'y'+i} d={'M0 '+i*u+'H'+w*u}/>)}
  </g>
}

const gardens=[[6,4],[7,3],[5,5],[8,2]]
const edgeNames=['上边','右边','下边','左边']
function FenceTask({index}:SetProps){
  const [w,h]=gardens[index]
  const [wall,moveWall]=useState([0,3,-1,0][index])
  const [built,build]=useState<number[]>([])
  const sizes=[w,h,w,h]
  const full=2*(w+h),need=full-(sizes[wall]??0)
  const used=built.reduce((n,i)=>n+sizes[i],0)
  const missed=edgeNames.filter((_,i)=>i!==wall&&!built.includes(i))
  const extra=built.includes(wall),done=!extra&&!missed.length
  const u=Math.min(24,186/w,116/h),x=152-w*u/2,y=106-h*u/2
  return <Board
    guide="花坛每格边长 1 米。点一条边装围栏，再点能拆掉。靠墙的边不用装，别的边都要围住。"
    desc={'长 '+w+' 米、宽 '+h+' 米。'+(wall<0?'没有墙。':edgeNames[wall]+'靠墙。')+'围栏已装在'+(built.map(i=>edgeNames[i]).join('、')||'零条边')+'。'}
    image={<>
      <rect x={x} y={y} width={w*u} height={h*u} fill="#d6efcf"/>
      <Grid w={w} h={h} u={u} x={x} y={y}/>
      {seq(w*h).filter(i=>i%2===0).map(i=><g key={i} transform={'translate('+(x+(i%w+.5)*u)+' '+(y+(Math.floor(i/w)+.5)*u)+')'}>
        <path d="M0 4Q-9 2-6-3Q-1-3 0 4Q1-3 6-3Q9 2 0 4" fill="#4f9960"/>
        <circle r="3.5" fill={i%4===0?'#ed8269':'#f1b93e'}/>
      </g>)}
      {sizes.map((n,i)=>{
        const startX=i===0||i===3?x:x+w*u,startY=i<2?y:y+h*u
        return <g key={i} transform={'translate('+startX+' '+startY+') rotate('+i*90+')'}>
          {i===wall&&seq(n).map(k=><rect key={k} x={k*u} y="-16" width={u-1} height="12" rx="1.5" fill="#97a6bd" stroke="#596e8b"/>)}
          <line x2={n*u} stroke={built.includes(i)?orange:mint} strokeWidth={built.includes(i)?5:2} strokeDasharray={built.includes(i)?undefined:'5 4'}/>
          {built.includes(i)&&seq(n+1).map(k=><rect key={k} x={k*u-2.5} y="-6" width="5" height="12" rx="1.5" fill="#ffd27d" stroke={orange}/>)}
        </g>
      })}
      <text x="152" y={y-22}>{w} 米{wall===0?' · 靠墙':''}</text>
      <text x="152" y={y+h*u+32}>{w} 米</text>
      <text x={wall===3?27:x-23} y="111">{h} 米</text>
      <text x={x+w*u+24} y="111">{h} 米</text>
      {wall===3&&<text x="27" y="136">靠墙</text>}
    </>}
    stats={[[ '花坛周长',full+' 米'],['已装围栏',used+' 米']]}
    controls={<>
      <div className="qss-tools qss-pairs" aria-label="逐边装拆围栏" role="group">
        {edgeNames.map((name,i)=><button type="button" key={i} aria-pressed={built.includes(i)} onClick={()=>build(built.includes(i)?built.filter(e=>e!==i):[...built,i])}>{name} {sizes[i]} 米</button>)}
      </div>
      <div className="qss-tools" role="group" aria-label="墙的位置">
        {[-1,0,3].map(i=><button type="button" key={i} aria-pressed={wall===i} onClick={()=>moveWall(i)}>{i<0?'没有墙':edgeNames[i]+'靠墙'}</button>)}
      </div>
    </>}
    tryMore={!done} answer={extra?edgeNames[wall]+'已经有墙，拆掉那里的围栏。':done?'围好了！这次用去 '+need+' 米围栏。':'还没围住的有'+missed.join('、')+'。'}
    talk="一人换墙的位置，另一人先说该拆哪边、补哪边。花坛的周长有没有改变？">
    沿外边走一圈是 {w}＋{h}＋{w}＋{h}＝{full} 米。{wall<0?'没有墙，整圈都需要围栏。':'墙挡住 '+sizes[wall]+' 米，围栏需要 '+full+'−'+sizes[wall]+'＝'+need+' 米。'}
  </Board>
}
function Fence(){return <Studio title="给花坛逐边装围栏" count={gardens.length} Task={FenceTask}/>}

const angles=[[60,0],[35,1],[145,1],[90,0],[120,0]]
function ProtractorTask({index}:SetProps){
  const [tilt,turn]=useState(angles[index][0])
  const [left,flip]=useState(Boolean(angles[index][1]))
  const [show,reveal]=useState(true)
  const [long,extend]=useState(true)
  const a=left?180-tilt:tilt
  const kind=a===90?'直角':a<90?'锐角':'钝角'
  const start=left?'左':'右'
  const pos=(deg:number,r:number)=>[152+Math.cos(deg*Math.PI/180)*r,165-Math.sin(deg*Math.PI/180)*r]
  return <Board
    guide="蓝边从哪边起，就从那端的零开始。先遮住刻度估一估，再转橙边、换起边，用两圈数字核对。"
    desc={'起边朝'+start+'，'+(show?'从这端量得 '+a+' 度，是'+kind+'。':'刻度隐藏中，请先估计。')}
    image={<>
      {show&&<path d="M14 165A138 138 0 0 1 290 165Z" fill="#e1edff" stroke="#8cadd6" strokeWidth="2"/>}
      <path d={'M152 165L'+pos(left?180:0,69).join(' ')+'A69 69 0 0 '+(left?1:0)+' '+pos(tilt,69).join(' ')+'Z'} fill="#ffda93"/>
      {show&&seq(37).map(i=><line key={i} x1={pos(i*5,137)[0]} y1={pos(i*5,137)[1]}
        x2={pos(i*5,i%6===0?119:i%2===0?125:130)[0]} y2={pos(i*5,i%6===0?119:i%2===0?125:130)[1]} stroke="#5f7ea6" strokeWidth={i%6===0?2:1.3}/>)}
      <path d={'M152 165H'+(left?11:293)} stroke={blue} strokeWidth="5" strokeLinecap="round"/>
      <path d={'M152 165L'+pos(tilt,long?150:71).join(' ')} stroke={orange} strokeWidth="4.5" strokeLinecap="round"/>
      {show&&!long&&<path d={'M'+pos(tilt,71).join(' ')+'L'+pos(tilt,138).join(' ')} stroke={orange} strokeWidth="2.4" strokeDasharray="4 4"/>}
      {show&&[0,30,60,90,120,150,180].map(deg=><g key={deg}>
        {[0,1].map(ring=>{
          const [x,y]=pos(deg,ring?109:83)
          return <text key={ring} className={'qss-mark '+(Boolean(ring)===left?'qss-blue':'')} x={x} y={y+(deg%180===0?-5:5)}>{ring?180-deg:deg}</text>
        })}
      </g>)}
      {show&&<circle cx={pos(tilt,138)[0]} cy={pos(tilt,138)[1]} r="4.2" fill={orange}/>}
      <circle cx="152" cy="165" r="6" fill="white" stroke={blue} strokeWidth="2.5"/>
      <text x={left?72:232} y="195" className="qss-blue">从{start}边起</text>
    </>}
    stats={[[ '从右边量',show?tilt+'°':'先估一估'],['从左边量',show?180-tilt+'°':'先估一估']]}
    controls={<>
      <Move name="转橙边" value={tilt} min={15} max={165} step={5} on={turn} read="每格 5°" spoken={show?'从'+start+'端量 '+a+' 度':'橙边在第 '+(tilt/5)+' 格'}/>
      <div className="qss-tools">
        <button type="button" onClick={()=>flip(!left)}>起边换到{left?'右':'左'}边</button>
        <button type="button" onClick={()=>extend(!long)}>{long?'缩短':'加长'}橙边</button>
      </div>
      <button type="button" className="qss-do" onClick={()=>reveal(!show)}>{show?'遮住刻度':'亮出刻度'}</button>
    </>}
    answer={show?'从'+start+'端的 0° 起，量到 '+a+'°，是'+kind+'。':'先用眼睛比一比，和直角相比怎样？'}
    talk="一人遮住刻度摆一个角，另一人先说从哪边的零读起，再亮出刻度检查。">
    {show?'两个读数合成平角，'+tilt+'°＋'+(180-tilt)+'°＝180°。缩短橙边后，沿它的方向延长，读到的度数相同。':'角的大小看两条边张开了多少。只改变边长，张口会不会变？'}
  </Board>
}
function Protractor(){return <Studio title="换个起边读量角器" count={angles.length} Task={ProtractorTask}/>}

const flags=[[6,4,2],[5,3,-1],[4,5,0],[7,2,3]]
function FlagTask({index}:SetProps){
  const [base,h0,s0]=flags[index]
  const [h,raise]=useState(h0)
  const [s,shift]=useState(s0)
  const [joined,copy]=useState(false)
  const u=21,x=75,y=163,cx=x+s*u,cy=y-h*u,bx=x+base*u
  const side=s===0?'正对左端':s<0?'左端外 '+(-s)+' 格':'左端往右 '+s+' 格'
  const area=base*h/2
  return <Board
    guide="每个小格边长 1 厘米。左右移旗尖，找垂直的高。再转来一面相同的旗，看看两面合起来占多少格。"
    desc={'底 '+base+' 厘米，高 '+h+' 厘米。旗尖在'+side+'的上方。'+(joined?'两面旗拼成平行四边形。':'图上有一面三角旗。')}
    image={<>
      <Grid x={12} y={37} w={13} h={6} u={u}/>
      <polygon points={x+','+y+' '+bx+','+y+' '+cx+','+cy} stroke={blue} fill="#538fff" fillOpacity=".46" strokeWidth="2.5"/>
      {joined&&<polygon points={bx+','+y+' '+cx+','+cy+' '+(cx+base*u)+','+cy} stroke={mint} strokeWidth="2.5" fill="#49c6a7" fillOpacity=".46"/>}
      {s<0&&<path d={'M'+cx+' '+y+'H'+x} stroke={orange} strokeWidth="2" strokeDasharray="5 4"/>}
      <path d={'M'+cx+' '+cy+'V'+y+'m0-10h10v10'} stroke={orange} strokeWidth="2.8" strokeDasharray="6 2" fill="none"/>
      <circle cx={cx} cy={cy} r="5" fill={orange}/>
      <text className="qss-hot" x={cx} y={cy-14}>旗尖</text>
      <text x={s<0?cx+31:cx-31} y={(cy+y)/2+4} className="qss-hot">高 {h}</text>
      <text x={(x+bx)/2} y="191" className="qss-blue">底 {base} 厘米</text>
    </>}
    stats={[[ '一面旗',fmt(area)+' 平方厘米'],[joined?'两面拼成':'底 × 高',base*h+' 平方厘米']]}
    controls={<>
      <Move name="旗尖位置" value={s} on={shift} min={-2} max={3} read={side}/>
      <Move name="旗尖离底" value={h} on={raise} min={2} max={5} read={h+' 厘米'}/>
      <button type="button" className="qss-do" onClick={()=>copy(!joined)}>{joined?'拿走绿色旗':'转半圈拼上第二面'}</button>
    </>}
    answer={joined?'两面旗合起来有 '+base*h+' 平方厘米。':s<0?'高落在底边的延长线上。':'向下数 '+h+' 格，才是底对应的高。'}
    talk="一人只左右移动旗尖，另一人盯住底和高。面积变了吗？再单独改变高试试。">
    {s<0?'把底向左延长到高的脚下。':''}底 {base} 厘米，高 {h} 厘米。{joined?'两面旗一样大，平行四边形面积分成两份，一份是 '+base+'×'+h+'÷2＝'+fmt(area)+' 平方厘米。':'斜边变长也可能高度不变。拼上第二面，看看为什么要用底乘高再除以 2。'}
  </Board>
}
function Flag(){return <Studio title="移旗尖，再拼两面三角旗" count={flags.length} Task={FlagTask}/>}

const beds=[[6,4,2],[5,6,3],[7,4,1],[6,6,3]]
function GardenTask({index}:SetProps){
  const [middle,h,initial]=beds[index]
  const [d,reshape]=useState(initial)
  const [moved,rotate]=useState(false)
  const a=middle-d,b=middle+d,u=22,x=152-b*u/2,y=106-h*u/2
  const cut=middle*u,foot=h*u,apex=a*u,end=b*u
  return <Board guide="沿虚线剪下右下角，绕橙点转半圈。再改一改两条底，看剪下的角还能不能补齐右上方。每格边长 1 米。"
    desc={'梯形上底 '+a+' 米，下底 '+b+' 米，高 '+h+' 米。'+(moved?'右下角补进右上方，拼成宽 '+middle+' 米的长方形。':'右下角待移动。')}
    image={<>
      <g transform={'translate('+x+' '+y+')'}>
        <Grid w={b} h={h} u={u}/>
        <path d={'M0 0H'+apex+'L'+cut+' '+foot/2+'V'+foot+'H0Z'} stroke={mint} strokeWidth="2.4" fill="#87ddc1" fillOpacity=".57"/>
        <path d={'M'+apex+' 0H'+cut+'V'+foot/2+'L'+end+' '+foot+'H'+cut+'V'+foot/2+'Z'} stroke={blue} strokeWidth="1.8" strokeDasharray="5 4" fill="none"/>
        <path d={'M'+cut+' '+foot/2+'V'+foot+'H'+end+'Z'} transform={moved?'rotate(180 '+cut+' '+foot/2+')':undefined}
          stroke={orange} fill="#ffc86a" fillOpacity=".79" strokeWidth="2.2"/>
        <path d={'M'+cut+' 0V'+foot} stroke={blue} strokeWidth="2" strokeDasharray="4 4" fill="none"/>
        <circle cx={cut} cy={foot/2} r="5.5" stroke="white" strokeWidth="2" fill={orange}/>
        <text x={(moved?cut:apex)/2} y="-12">{moved?'拼成 '+middle+' 米':'上底 '+a+' 米'}</text>
        <text x={(moved?cut:end)/2} y={foot+25}>{moved?'底 '+middle+' 米':'下底 '+b+' 米'}</text>
        <text x="-19" y={foot/2+5}>高 {h}</text>
      </g>
    </>}
    stats={[[ '两底合计',a+b+' 米'],['面积',middle*h+' 平方米']]}
    controls={<>
      <Move name="两底相差" value={d} min={1} max={3} on={reshape} read={2*d+' 米'}/>
      <button type="button" className="qss-do" onClick={()=>rotate(!moved)}>{moved?'把角转回去':'把右下角转上去'}</button>
    </>}
    answer={moved?'恰好补满，拼出 '+middle+' × '+h+' 的长方形。':'斜边的中点把高分成相等的两段。'}
    talk="一人报出上底和下底，另一人猜拼好后每行有几格。移一块再按行数格子。">
    两底相差 {b-a} 米，右下角移走 {d} 米，右上补进 {d} 米。{moved?'新宽是两底的平均数，（'+a+'＋'+b+'）÷2＝'+middle+' 米。面积是 '+middle+'×'+h+'＝'+middle*h+' 平方米。':'剪下来的一块没有丢，转到上面也不该压住别的格子。'}
  </Board>
}
function Garden(){return <Studio title="剪下梯形的一角补成长方形" count={beds.length} Task={GardenTask}/>}

const crates=[[4,3,3],[3,2,4],[5,2,3],[3,3,3]]
const layerColors=[['#c8e1ff','#8ab7f4','#6090d3'],['#9ee6d1','#61c5a7','#409983'],['#ffe6a3','#f8c462','#d99b41'],['#ebdaff','#ceaff2','#a986d8']]
function CrateTask({index}:SetProps){
  const [l,w,h]=crates[index]
  const area=l*w,capacity=area*h
  const [n,pack]=useState(l-1)
  const [spread,space]=useState(false)
  const layers=Math.floor(n/area),rest=n%area
  const cell=Math.min(23,125/l,69/w)
  const u=Math.min(26,256/((l+w)*.88),174/((l+w)*.44+h))
  const p=(i:number,j:number,z:number)=>[152+(i-j-(l-w)/2)*.88*u,190+((i+j-l-w)*.44-z)*u]
  const floor=(z:number)=>[p(0,0,z),p(l,0,z),p(l,w,z),p(0,w,z)].join(' ')
  const side=(i:number,j:number,z:number)=>p(i,j,z).join(',')
  const last=h
  return <Board
    guide={'盒子里面一排放 '+l+' 块，一层排 '+w+' 行，能叠 '+h+' 层。每个小方块边长 1 厘米。把空位补满，再分层看被挡住的方块。'}
    desc={'盒内已有 '+n+' 块，装满了 '+layers+' 层，还多 '+rest+' 块。'+(spread?'逐层摊开，从第 1 层起数。':'各层紧挨。')}
    image={<>
      {spread?seq(h).map(k=>{
        const count=Math.max(0,Math.min(area,n-k*area))
        const px=h===3&&k===2?152:78+(k%2)*148,py=32+Math.floor(k/2)*102
        return <g key={k} transform={'translate('+(px-l*cell/2)+' '+py+')'}>
          <text x={l*cell/2} y="-9">第 {k+1} 层 · {count} 块</text>
          <rect width={l*cell} height={w*cell} rx="3" fill="#fff" stroke="#91aaca"/>
          <Grid w={l} h={w} u={cell}/>
          {seq(count).map(i=><rect key={i} x={i%l*cell+1} y={Math.floor(i/l)*cell+1} width={cell-2} height={cell-2} rx="3"
            fill={layerColors[k][0]} stroke={layerColors[k][2]} strokeWidth="1.6"/>)}
        </g>
      }):<>
      <polygon points={floor(0)} fill="#e2edff" stroke="#7491b8" strokeWidth="1.8"/>
      {seq(w+1).map(j=><path key={j} d={'M'+side(0,j,0)+'L'+side(l,j,0)} stroke="#99acc7"/>)}
      {seq(l+1).map(i=><path key={i} d={'M'+side(i,0,0)+'L'+side(i,w,0)} stroke="#99acc7"/>)}
      {[[0,0],[l,0],[0,w],[l,w]].map(([i,j])=><path key={i+'-'+j} d={'M'+side(i,j,0)+'L'+side(i,j,last)} stroke="#6889bb" strokeDasharray="4 4" strokeWidth="1.6"/>)}
      {seq(h).map(k=>{
        const z=k
        const [top,front,right]=layerColors[k]
        const count=Math.min(area,Math.max(0,n-k*area))
        return <g key={k}>

          {seq(count).sort((a,b)=>a%l+Math.floor(a/l)-b%l-Math.floor(b/l)).map(piece=>{
            const i=piece%l,j=Math.floor(piece/l)
            const t=side(i,j,z+1),r=side(i+1,j,z+1),c=side(i+1,j+1,z+1),a=side(i,j+1,z+1)
            const br=side(i+1,j,z),bc=side(i+1,j+1,z),ba=side(i,j+1,z)
            return <g key={piece} stroke="#37577c" strokeLinejoin="round" strokeWidth="1.15">
              <polygon points={[ba,bc,c,a].join(' ')} fill={front}/>
              <polygon points={[bc,br,r,c].join(' ')} fill={right}/>
              <polygon points={[t,r,c,a].join(' ')} fill={top}/>
            </g>
          })}
        </g>
      })}
      <polygon points={floor(last)} fill="none" stroke={blue} strokeDasharray="4 4" strokeWidth="1.7"/>
      <text x="49" y="26">每排 {l} 块</text>
      <text x="242" y="201">一层 {w} 排</text>
      </>}
    </>}
    stats={[[ '已经装入',n+' 块'],['还可装',capacity-n+' 块']]}
    controls={<>
      <div className="qss-tools qss-pairs">
        <button type="button" disabled={n===capacity} onClick={()=>pack(n+1)}>加一块</button>
        <button type="button" disabled={n===capacity} onClick={()=>pack(n+l-n%l)}>补齐一排</button>
        <button type="button" disabled={n===capacity} className="qss-do" onClick={()=>pack(n+area-rest)}>铺满一层</button>
        <button type="button" disabled={!n} onClick={()=>pack(n-(rest||area))}>拿走顶层</button>
      </div>
      <button type="button" onClick={()=>space(!spread)}>{spread?'叠回盒子':'逐层摊开看'}</button>
    </>}
    answer={n===capacity?'正好装满，容积是 '+capacity+' 立方厘米。':layers+' 个整层，另有 '+rest+' 块。'}
    talk="一人挡住数字，从最底层说起，每层有几块？另一人逐层拿走，检查有没有漏数里面的方块。">
    每层 {l}×{w}＝{area} 块。{n===capacity?'共 '+h+' 层，'+area+'×'+h+'＝'+capacity+' 块，每块占 1 立方厘米。':'现在是 '+area+'×'+layers+'＋'+rest+'＝'+n+' 块。'}{spread?'最底下是第 1 层，每个有颜色的格子都代表 1 块。':''}
  </Board>
}
function Crate(){return <Studio title="一排排把透明盒装满" count={crates.length} Task={CrateTask}/>}

const cartons=[[5,3,2],[4,4,4],[6,4,3],[4,3,1]]
const parts=['底板','前后两面','左右两面','顶盖']
function CardboardTask({index}:SetProps){
  const [l,w,h]=cartons[index]
  const [pieces,pick]=useState([0])
  const [lid,close]=useState(false)
  const areas=[l*w,2*l*h,2*w*h,l*w]
  const sum=pieces.reduce((s,i)=>s+areas[i],0)
  const missing=parts.filter((_,i)=>(i!==3||lid)&&!pieces.includes(i))
  const extra=!lid&&pieces.includes(3)
  const done=!missing.length&&!extra
  const u=Math.min(23,228/(l+2*h),172/(2*w+2*h))
  const x=152-l*u/2,y=106
  function facet(id:number,a:number,b:number,c:number,d:number,label:string){
    const present=pieces.includes(id)
    const fill=['#b1d5ff','#ffdf9e','#9de3d2','#d8c7ff'][id]
    return <g transform={'translate('+(x+a*u)+' '+(y+b*u)+')'}>
      <rect width={c*u} height={d*u} fill={present?fill:'#fff'} stroke={present?'#32567d':'#7693b3'} strokeWidth="2" strokeDasharray={present?undefined:'4 4'}/>
      {present&&<Grid w={c} h={d} u={u}/>}
      <text x={c*u/2} y={d*u/2+5} className="qss-mark">{label}</text>
    </g>
  }
  return <Board
    guide={'盒底长 '+l+' 厘米、宽 '+w+' 厘米，盒高 '+h+' 厘米。照着虚线铺纸板，每格 1 平方厘米。再换一次有盖、无盖的要求。'}
    desc={'准备做'+(lid?'有盖盒。':'敞口盒。')+'已经铺上'+(pieces.map(i=>parts[i]).join('、')||'零块纸板')+'，共 '+sum+' 平方厘米。'}
    image={<>
      {facet(0,0,0,l,w,'底')}
      {facet(1,0,-h,l,h,'后')}
      {facet(1,0,w,l,h,'前')}
      {facet(2,-h,0,h,w,'左')}
      {facet(2,l,0,h,w,'右')}
      {facet(3,0,-h-w,l,w,'盖')}
      <text x="51" y="26" className="qss-blue">{lid?'有盖盒':'敞口盒'}</text>
      <text x="253" y="196">高 {h} 厘米</text>
    </>}
    stats={[[ '已铺纸板',pieces.reduce((s,i)=>s+(i===1||i===2?2:1),0)+' 面'],['用纸面积',sum+' 平方厘米']]}
    controls={<>
      <div className="qss-tools" role="group" aria-label="要做的盒子">
        <button type="button" onClick={()=>close(false)} aria-pressed={!lid}>做敞口盒</button>
        <button type="button" onClick={()=>close(true)} aria-pressed={lid}>做有盖盒</button>
      </div>
      <div className="qss-tools qss-pairs" role="group" aria-label="铺上或拿走纸板">
        {parts.map((p,i)=><button key={i} type="button" aria-pressed={pieces.includes(i)}
          onClick={()=>pick(pieces.includes(i)?pieces.filter(v=>v!==i):[...pieces,i])}>{pieces.includes(i)?'取':'铺'}{p}</button>)}
      </div>
    </>}
    tryMore={!done} answer={extra?'敞口盒没有盖，取下顶盖再查。':done?'纸板齐了，共需要 '+sum+' 平方厘米。':'还要铺上'+missing.join('、')+'。'}
    talk="一人盖上或取下顶盖，另一人背过身猜用纸量变了多少。回头数数顶盖上的格子，和底板比一比。">
    底和盖各 {l}×{w}＝{l*w}，前后两面共 {l}×{h}×2＝{2*l*h}，左右两面共 {w}×{h}×2＝{2*w*h}，单位都是平方厘米。
    {pieces.length>1?'已铺 '+[0,1,2,3].filter(i=>pieces.includes(i)).map(i=>areas[i]).join('＋')+'＝'+sum+' 平方厘米。':''}这里只算各面，不计接缝和纸板厚度。
  </Board>
}
function Cardboard(){return <Studio title="铺开盒子的六张纸板" count={cartons.length} Task={CardboardTask}/>}

const radii=[2,3,4]
function DiskTask({index}:SetProps){
  const [n,slice]=useState(8)
  const [row,assemble]=useState(false)
  const [twice,double]=useState(false)
  const r=radii[index]*(twice?2:1),half=3.14*r,area=3.14*r*r
  // 半扇形的弦长与高。上面一排的弧接弧，下面一排错开半条弦，斜边恰好相贴。
  const R=twice?78:39,dx=R*Math.sin(Math.PI/n),dy=R*Math.cos(Math.PI/n)
  const wedge='M0 0L'+(-dx)+' '+(-dy)+'A'+R+' '+R+' 0 0 1 '+dx+' '+(-dy)+'Z'
  const start=152-(n+1)*dx/2
  return <Board
    guide="先把圆切成偶数块，交错拼成一排。继续细分，看上下两排弧边怎样慢慢变直。圆周率取 3.14。"
    desc={'半径 '+r+' 厘米。圆被等分为 '+n+' 个扇形，'+(row?'上下交错排好，长接近半个周长。':'围在同一个圆心周围。')}
    image={<>
      {!twice&&!row&&<text x="152" y="38">等分成 {n} 块</text>}
      {seq(n).map(i=>{
        const reverse=Boolean(i%2)
        const t=row?'translate('+(start+(i+1)*dx)+' '+(103+(reverse?-1:1)*dy/2)+') rotate('+(reverse?180:0)+')'
          :'translate(152 103) rotate('+(i+.5)*360/n+')'
        return <path key={i} d={wedge} transform={t} fill={reverse?'#8edfc5':'#a7ccff'} stroke={reverse?mint:blue} strokeWidth={n>32 ? .85 : 1.4}/>
      })}
      {row?<g>
        <path d={'M'+start+' 41v-8h'+n*dx+'v8'} fill="none" stroke={orange} strokeWidth="2.5"/>
        <text x="152" y="23" className="qss-hot">上排弧长约 {fmt(half)} 厘米</text>
        <text x="152" y="186">每排 {n/2} 段弧</text>
      </g>:<g>
        <path d={'M152 103h'+R} stroke={orange} strokeWidth="3.5"/>
        <circle cx="152" cy="103" r="4" fill={orange}/>
        <text x="152" y="199" className="qss-hot">半径 {r} 厘米</text>
      </g>}
    </>}
    stats={[[ '一圈约长',fmt(2*half)+' 厘米'],['圆面积约',fmt(area)+' 平方厘米']]}
    controls={<>
      <div className="qss-tools qss-pairs" role="group" aria-label="切成相同的扇形">
        {[8,16,32,48].map(k=><button key={k} type="button" aria-pressed={k===n} onClick={()=>slice(k)}>{k} 块</button>)}
      </div>
      <button type="button" className="qss-do" onClick={()=>assemble(!row)}>{row?'围回圆面':'一正一反排开'}</button>
      <button type="button" onClick={()=>double(!twice)}>{twice?'半径变回原长':'半径变成两倍'}</button>
    </>}
    answer={twice?'半径加倍，一圈长变成两倍，面积变成四倍。':row?'弧边越分越细，越接近长方形。':'一圈分成 '+n+' 段，蓝色和绿色各占一半。'}
    talk="一人把半径变成两倍，另一人比较两次读数。为什么封边条和桌布增加的倍数不同？">
    一圈约 2×3.14×{r}＝{fmt(2*half)} 厘米。交错排开后，长接近半圈长 {fmt(half)} 厘米，宽接近半径 {r} 厘米。原圆面积约为 {fmt(half)}×{r}＝{fmt(area)} 平方厘米。{row?'拼的时候没有添纸，也没有丢掉一块。':''}
  </Board>
}
function Disk(){return <Studio title="切开圆面，交错拼扇形" count={radii.length} Task={DiskTask}/>}

export const activities={
  'math-perimeter':Fence,
  'math-angle':Protractor,
  'math-triangle-area':Flag,
  'math-trapezoid-area':Garden,
  'math-volume':Crate,
  'math-surface':Cardboard,
  'math-circle':Disk,
}
