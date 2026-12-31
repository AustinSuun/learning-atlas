import {useState, type ReactNode} from 'react'
import './placeLab.css'

const seq=(n:number)=>Array.from({length:n},(_,i)=>i)
const sum=(items:number[])=>items.reduce((a,b)=>a+b,0)
const sign=(v:number)=>v>0?'+'+v:v<0?'−'+Math.abs(v):'0'
const pct=(n:number,d:number)=>d?Number((100*n/d).toFixed(1))+'%':'无样本'
const names=['甲','乙','丙','丁']
const blue='#2453bb',teal='#087968',rust='#b04a24',ink='#274467'

function Page({title,task,children}:{title:string,task:string,children:ReactNode}){
  return <div className="plx-lab"><strong className="plx-heading">{title}</strong>
    <div className="plx-intro">{task}</div>{children}</div>
}
function Note({children,limit}:{children:ReactNode,limit:string}){
  return <><div role="status" aria-atomic="true" className="plx-status">{children}</div>
    <small className="plx-small">{limit}</small></>
}
function Graphic({label,children,h=222,w=340}:{label:string,children:ReactNode,h?:number,w?:number}){
  return <svg className="plx-graphic" role="img" aria-label={label} viewBox={'0 0 '+w+' '+h}
    fill={ink} textAnchor="middle" fontSize="15">{children}</svg>
}
function Options({name,items,index,pick}:{name:string,items:string[],index:number,pick:(v:number)=>void}){
  return <div className="plx-choice" role="group" aria-label={name}>{items.map((item,i)=>
    <button key={item} type="button" aria-pressed={index===i} onClick={()=>pick(i)}>{item}</button>)}</div>
}
function Adjust({name,value,change,min=0,max,step=1,unit='',read}:{name:string,value:number,change:(v:number)=>void,min?:number,max:number,step?:number,unit?:string,read?:string}){
  const text=read??value+unit
  return <label className="plx-control"><span>{name}</span><b>{text}</b>
    <input type="range" aria-label={name} aria-valuetext={text} value={value} min={min} max={max}
      step={step} onChange={ev=>change(ev.target.valueAsNumber)}/></label>
}
function Pair({a,b}:{a:[string,ReactNode],b:[string,ReactNode]}){
  return <div className="plx-stats">{[a,b].map(([title,value])=>
    <div key={title} className="plx-stat">{title}<b>{value}</b></div>)}</div>
}

// Each cell sends its water to the lowest of its four side neighbours.
// Only cells 16 and 19 have no downhill step, for either saddle height.
function drainage(saddle:number){
  const heights=[80,94,96,79, 61,75,84,63, 46,58,saddle,44, 28,61,24,21, 8,39,30,6]
  const flow=heights.map((_,i)=>{
    const around=[i-4,i+4]
    if(i%4!==0)around.push(i-1)
    if(i%4!==3)around.push(i+1)
    return around.reduce((lowest,k)=>heights[k]<heights[lowest]?k:lowest,i)
  })
  const trails=heights.map((_,i)=>{
    const path=[i]
    while(flow[i]!==i){i=flow[i];path.push(i)}
    return path
  })
  return {heights,flow,trails,exits:trails.map(t=>t[t.length-1])}
}
const land=[drainage(72),drainage(36)]
const arrow:Record<number,string>={1:'→','-1':'←',4:'↓','-4':'↑'}
const port=(k:number)=>k===16?'西口':'东口'
function Watershed(){
  const [pass,alter]=useState(0)
  const [drop,place]=useState(9)
  const [outlet,select]=useState(0)
  const {heights,flow,trails,exits}=land[pass]
  const goal=[16,19][outlet]
  const areas=land.map(m=>m.exits.filter(n=>n===goal).length)
  const trail=trails[drop],end=exits[drop]
  const changed=land[0].exits[drop]!==land[1].exits[drop]
  return <Page title="山脊开了缺口，哪些水会改道？" task="点一格落雨，沿箭头找出口。再降低右上角有三角记号的山口，看看 58 米处的雨水往哪儿去。">
    <Options name="山口高度" items={['山口 72 米','山口 36 米']} index={pass} pick={alter}/>
    <div className="plx-map" role="group" aria-label="等面积高程格，数字表示海拔米数">
      {heights.map((h,i)=>{
        const area=exits[i]===goal
        const route=trail.includes(i)
        const label='第'+(Math.floor(i/4)+1)+'行第'+(i%4+1)+'列，'+(i===10?'山口，':'')+h+' 米，'+
          (flow[i]===i?port(i):'下一格 '+heights[flow[i]]+' 米')+(area?'，属于所选汇水区':'，在所选汇水区外')
        return <button type="button" key={i} className="plx-cell" aria-label={label} aria-pressed={i===drop}
          data-area={area} data-route={route} onClick={()=>place(i)}>
          {i===10&&<i className="plx-saddle"/>}
          {i%4<3&&exits[i+1]!==exits[i]&&<i className="plx-watershed-v"/>}
          {i<16&&exits[i+4]!==exits[i]&&<i className="plx-watershed-h"/>}
          {h}
          {i===flow[i]?<span className="plx-flag">{port(i)}</span>:<span>{arrow[flow[i]-i]}</span>}
        </button>
      })}
    </div>
    <div className="plx-legend"><span className="plx-cold">浅蓝为所选汇水区</span><span className="plx-hot">金色标出水路</span><span>虚线是分水岭</span></div>
    <div className="plx-route">{trail.map(i=>heights[i]).join(' → ')} 米 · {port(end)}</div>
    <Options name="要圈出的汇水区" items={['圈西口上游','圈东口上游']} index={outlet} pick={select}/>
    <Pair a={['降前 · '+port(goal),areas[0]+' 格']} b={['降后 · '+port(goal),areas[1]+' 格']}/>
    <Note limit="假设每格等大，水只流向上下左右邻格中最低的一格，出口格也计入。真实坡面还要考虑斜向水路和下渗。">
      {drop===end?'雨落在出口本身。':'从 '+heights[drop]+' 米出发，雨水流向'+port(end)+'。'}
      <b>{end===goal?'这一格在':'这一格不在'}{port(goal)}的汇水区。</b>
      {changed?'山口降低后，58 米处旁边的最低格从 46 米变成了 36 米，这条水路随之改道。':
        '这里在两种地形下仍从同一个出口排出。换到 58 米、75 米或 94 米试试。'}
    </Note>
  </Page>
}

const weather=[
  {name:'北岸甲',temp:[1,4,9,15,20,24,27,26,22,16,9,3],wet:[18,25,40,63,92,145,180,155,78,51,35,18]},
  {name:'北岸乙',temp:[8,10,13,17,21,25,28,27,23,19,13,9],wet:[115,100,70,50,28,12,5,9,35,70,105,121]},
  {name:'南岸丙',temp:[26,25,22,18,14,11,10,12,15,18,21,24],wet:[174,151,115,70,45,32,23,34,60,90,113,148]},
]
function Climate(){
  const [station,choose]=useState(0)
  const [shift,moveRain]=useState(0)
  const [month,read]=useState(7)
  const {temp,wet}=weather[station]
  const rain=seq(12).map(i=>wet[(i-3*shift+12)%12])
  const hottest=temp.indexOf(Math.max(...temp)),coldest=temp.indexOf(Math.min(...temp))
  const wettest=rain.indexOf(Math.max(...rain))
  const quarter=[(month+10)%12,month-1,month%12]
  const millimetres=quarter.map(i=>rain[i])
  const tempGap=temp[hottest]-temp[coldest]
  const apart=Math.abs(hottest-wettest)
  const x=(i:number)=>38+i*22.7,yp=(p:number)=>184-.8*p,yt=(t:number)=>yp((t+10)*5)
  return <Page title="气温最高时，雨也下得最多吗？" task="移动读图线，对照同一个月的柱和点。把雨季推迟，再看年雨量和最湿月分别怎样变。">
    <Options name="模拟气象站" items={weather.map(w=>w.name)} index={station} pick={i=>{choose(i);moveRain(0);read(i===2?1:7)}}/>
    <div className="plx-legend"><span className="plx-hot">折线 · 左轴 ℃</span><span className="plx-cold">柱子 · 右轴 毫米</span></div>
    <Graphic label={weather[station].name+'的月平均气温和降水量。'+month+' 月为 '+temp[month-1]+' ℃，降水 '+rain[month-1]+' 毫米。'}>
      {quarter.map(i=><rect key={i} x={x(i)-11} y="24" width="22" height="160" fill="#fff4d6"/>)}
      {seq(5).map(i=><g key={i}>
        <path d={'M26 '+yp(50*i)+'H300'} stroke="#d2dfef" strokeDasharray={i===0?'none':'3 3'}/>
        <text x="23" textAnchor="end" y={yp(50*i)+5} fill={rust}>{i*10-10}</text>
        <text x="304" textAnchor="start" y={yp(50*i)+5} fill={blue}>{i*50}</text>
      </g>)}
      {rain.map((r,i)=><g key={i}>
        <rect x={x(i)-7} y={yp(r)} width="14" height={.8*r} rx="2" fill={i===month-1?blue:'#92b8ef'}/>
        <text x={x(i)} y="206" fontWeight={i===month-1?800:500} fill={i===month-1?blue:ink}>{i+1}</text>
      </g>)}
      <path d={'M'+x(month-1)+' 15V188'} stroke="#6a4e23" strokeDasharray="4 3" strokeWidth="1.7"/>
      <polyline fill="none" stroke={rust} strokeWidth="2.5" points={temp.map((t,i)=>x(i)+','+yt(t)).join(' ')}/>
      {temp.map((t,i)=><circle key={i} cx={x(i)} cy={yt(t)} r={i===month-1?5:3.1}
        fill={i===month-1?rust:'white'} stroke={rust} strokeWidth="2"/>)}
    </Graphic>
    <Adjust name="读图月份" value={month} min={1} max={12} unit=" 月" change={read}/>
    <div className="plx-math">
      <div><b>{month} 月</b>　<span className="plx-hot">{temp[month-1]} ℃</span>　<span className="plx-cold">{rain[month-1]} 毫米</span></div>
      <div>浅黄三个月（{quarter.map(i=>i+1).join('、')} 月）共 {millimetres.join('＋')}＝{sum(millimetres)} 毫米。</div>
    </div>
    <Options name="循环移动降水柱" items={['原雨季','后移 3 个月','后移 6 个月']} index={shift} pick={moveRain}/>
    <Pair a={['气温年较差',temp[hottest]+'−'+temp[coldest]+'＝'+tempGap+' ℃']} b={['全年降水合计',sum(rain)+' 毫米']}/>
    <Note limit="假想月平均气温与月降水量。只把降水柱循环平移，跨年回到 1 月。季节特点需看一段时间，不能由此预报某天。">
      气温最高在 {hottest+1} 月，降水最多在 {wettest+1} 月，
      <b>{apart===0?'两者重合。':'两个峰相隔 '+Math.min(apart,12-apart)+' 个月。'}</b>
      {shift?'月份换了，十二根柱子加起来仍是原来的总量。':'沿同一条水平线读，左边的 10 ℃ 对着右边的 100 毫米。'}
    </Note>
  </Page>
}

type Point=[number,number]
function Vector({a,b,color,width=2.5}:{a:Point,b:Point,color:string,width?:number}){
  const dx=b[0]-a[0],dy=b[1]-a[1]
  const length=Math.hypot(dx,dy),head=Math.min(8,length*.42)
  return <g transform={'translate('+a.join(' ')+') rotate('+Math.atan2(dy,dx)*180/Math.PI+')'}>
    <path d={'M0 0H'+(length-head*.7)} stroke={color} strokeWidth={width} strokeLinecap="round"/>
    <path d={'M'+length+' 0l-'+head+' '+head*.64+'v-'+head*1.28+'Z'} fill={color}/>
  </g>
}
function Cyclone(){
  const [hemi,flip]=useState(0)
  const [high,reverse]=useState(0)
  const [site,visit]=useState(1)
  const [cross,lean]=useState(25)
  const toward=high?1:-1,spin=hemi?-toward:toward
  const angle=cross*Math.PI/180
  const tangential=Math.cos(angle)*spin,radial=Math.sin(angle)*toward
  const dirs=['北','东','南','西']
  const sideways=dirs[(site+spin+4)%4],along=dirs[(site+(high?0:2))%4]
  const turn=spin===1?'顺时针':'逆时针'
  const flow=cross===0?'沿圈运动':high?'向外辐散':'向内辐合'
  const pressure=seq(4).map(i=>1008+(1.5-i)*4*toward)
  const field=seq(8).map(i=>{
    const theta=i*Math.PI/4-Math.PI/2,u=Math.cos(theta),v=Math.sin(theta)
    const cx=170+u*76,cy=122+v*76
    const dx=23*(radial*u-tangential*v),dy=23*(radial*v+tangential*u)
    const a:Point=[cx-dx,cy-dy],b:Point=[cx+dx,cy+dy]
    const elbow:Point=[a[0]-46*tangential*v,a[1]+46*tangential*u]
    return {a,b,elbow,cx,cy}
  })
  return <Page title="站在等压圈旁，风往哪儿吹？" task="先选观测点，沿橙色箭头看风吹往哪里。只换半球，再只换气压中心，比较绕转和进出两个方向。">
    <div className="plx-pair">
      <Options name="所在半球" items={['北半球','南半球']} index={hemi} pick={flip}/>
      <Options name="气压中心" items={['低压','高压']} index={high} pick={reverse}/>
    </div>
    <Graphic h={244} label={(hemi?'南':'北')+'半球'+(high?'高':'低')+'压近地面示意。'+turn+'，'+flow+'，观测点在中心以'+dirs[site]+'。'}>
      {[106,76,46].map((r,i)=><circle key={r} cx="170" cy="122" r={r}
        fill={high?['#fff5ee','#ffe9d4','#ffdfbd'][i]:['#f0f8ff','#e1f2fc','#cbe7fa'][i]}
        stroke={high?'#d89865':'#8cb6ce'} strokeWidth="1.6"/>)}
      {dirs.map((d,i)=><text key={d} x={[170,293,170,47][i]} y={[15,128,240,128][i]}
        fill={site===i?rust:ink} fontWeight={site===i?800:500}>{d}</text>)}
      <text x="170" y="119" fontWeight="700" fontSize="20">{high?'高压':'低压'}</text>
      <text x="170" y="140" fontSize="16">{pressure[0]}</text>
      {field.map(({a,b,elbow,cx,cy},i)=><g key={i}>
        {i===site*2&&<>
          <circle cx={cx} cy={cy} r="29" fill="white" stroke={rust} strokeWidth="1.5"/>
          <polyline points={[a,elbow,b].map(p=>p.join(',')).join(' ')} stroke={teal} strokeWidth="2" fill="none" strokeDasharray="4 2"/>
        </>}
        <Vector a={a} b={b} color={i===site*2?rust:blue} width={i===site*2?3.6:2.6}/>
      </g>)}
      <text x="34" y="35" fontSize="13">吹往</text>
      <Vector a={[16,48]} b={[51,48]} color={blue}/>
    </Graphic>
    <div className="plx-small">从中心向外，气压依次为 {pressure.join('、')} 百帕。</div>
    <Options name="观测点位置" items={dirs.map(d=>d+'侧')} index={site} pick={visit}/>
    <Adjust name="风与等压线夹角" value={cross} change={lean} max={35} step={5} unit="°"/>
    <Note limit="示意图用夹角表示斜穿等压线的程度，0° 是沿圈的对照。实际风速和夹角还受摩擦等因素影响。箭头指去向，风名按来向定。">
      <b>{turn}，{flow}。</b>{dirs[site]}侧沿圈的分量朝{sideways}，
      {cross===0?'此时没有进出圈的分量。调大夹角再看。':
        '另有朝'+along+'的分量。虚线把这两步接起来，橙色箭头就是合成方向。'}
    </Note>
  </Page>
}

type WaveRecord={start:number,distance:number,fast:number,p:number,s:number}
function WaveTimes(){
  const [model,choose]=useState(0)
  const [distance,move]=useState(48)
  const [start,delay]=useState(4)
  const [before,keep]=useState<WaveRecord|null>(null)
  const fast=model?8:6,slow=fast/2
  const p=start+distance/fast,s=start+distance/slow
  const gap=s-p
  const x=(t:number)=>28+6.72*t
  const trace=(t:number,origin:number,amp:number)=>seq(397).map(i=>{
    const time=i/9,after=time-t
    const y=origin+(after<0?0:amp*Math.exp(-after*.21)*Math.sin(after*6.6))
    return x(time)+','+y
  }).join(' ')
  return <Page title="把发震时刻平移，距离会变吗？" task="先保存一次到时，再拖动发震时刻。看 P、S 两个标记怎样移动，接着只改震源距离。">
    <Options name="P 波与 S 波速度，单位为千米每秒" items={['P 6 · S 3','P 8 · S 4']} index={model} pick={choose}/>
    <div className="plx-small">P 是纵波，S 是横波。波速单位是千米/秒。</div>
    <Graphic label={'发震在第 '+start+' 秒。P 波第 '+p+' 秒到，S 波第 '+s+' 秒到，差 '+gap+' 秒。'} h={208}>
      {seq(6).map(i=><g key={i}>
        <path d={'M'+x(8*i)+' 36V172'} stroke="#dce6f0" strokeDasharray="4 3"/>
        <text x={x(8*i)} y="190">{i*8}</text>
      </g>)}
      <text x="170" y="21" fontSize="14">同一台站的两列记录 · 秒</text>
      <path d={'M'+x(start)+' 34V167'} stroke={ink} strokeWidth="1.5" strokeDasharray="4 3"/>
      <text x={x(start)} y="43" dy="2" fill={ink} fontSize="13">始</text>
      {([p,s]).map((t,i)=>{
        const y=74+62*i,col=i?rust:blue
        return <g key={i}>
          <text x="13" y={y+4} fill={col} fontWeight="bold">{i?'S':'P'}</text>
          <polyline points={trace(t,y,i?22:15)} fill="none" stroke={col} strokeWidth="2" strokeLinejoin="round"/>
          <path d={'M'+x(t)+' '+(y-23)+'V'+(y+23)} stroke={col} strokeWidth="1.6"/>
          <circle cx={x(t)} cy={y} r="4.2" fill={col}/>
          <text x={x(t)} y={y-27} fill={col} fontWeight="bold">{t}</text>
        </g>
      })}
      <path d={'M'+x(p)+' 98V166h'+(x(s)-x(p))+'V159'} fill="none" stroke={teal} strokeWidth="2" strokeDasharray="4 2"/>
      {before&&[before.p,before.s].map((t,i)=>
        <path key={i} d={'M'+x(t)+' '+(54+i*62)+'v40'} stroke="#756386" opacity=".8" strokeDasharray="2 3" strokeWidth="3"/>)}
    </Graphic>
    <div className="plx-pair">
      <Adjust name="发震时刻" min={0} max={8} value={start} change={delay} read={'第 '+start+' 秒'}/>
      <Adjust name="震源距离" min={24} max={96} step={24} value={distance} change={move} unit=" 千米"/>
    </div>
    <div className="plx-math">
      <div className="plx-cold">P 到时　{start}＋{distance}÷{fast}＝{p} 秒</div>
      <div className="plx-hot">S 到时　{start}＋{distance}÷{slow}＝{s} 秒</div>
      <div className="plx-sea">到时差　{s}−{p}＝{gap} 秒</div>
    </div>
    <div className="plx-row">
      <button type="button" onClick={()=>keep({start,distance,fast,p,s})}>{before?'改存本次':'保存这次到时'}</button>
      {before&&<span className="plx-small">虚线对照　P {before.p} 秒，S {before.s} 秒，差 {before.s-before.p} 秒</span>}
    </div>
    <Note limit="模拟同路、匀速直线传播，波形只标到时。单站只能估距，真实定位还需要多站记录和分层波速。">
      {before&&before.fast===fast&&before.distance===distance&&before.start!==start&&'两列记录一起平移了 '+Math.abs(start-before.start)+' 秒，到时差不变。'}
      {before&&before.fast!==fast&&'这次换了波速，同一个到时差未必对应同一距离。'}
      两次到时相减，发震时刻抵消。距离记为 d，d/{slow}−d/{fast}＝d/{fast}，所以
      <b> d＝{gap}×{fast}＝{distance} 千米。</b>
    </Note>
  </Page>
}

const nodes:Point[]=[[170,31],[276,115],[170,199],[64,115]]
type Contact=[number,number]
const histories:Contact[][]=[
  [[0,1],[0,1],[2,1],[1,0]],
  [[1,2],[3,2],[0,2],[0,3],[2,0]],
]
function Requests(){
  const [sample,pick]=useState(0)
  const [focus,look]=useState(1)
  const [log,record]=useState<Contact[]>(histories[0])
  const count=names.map((_,i)=>names.map((__,j)=>log.filter(([a,b])=>a===i&&b===j).length))
  const incoming=count.map(row=>row[focus])
  const outgoing=count[focus]
  const degree=(n:number[])=>n.filter(x=>x>0).length
  const edges=sum(count.map(degree))
  const who=(n:number[])=>names.filter((_,i)=>n[i]).join('、')||'暂无'
  const last=log[log.length-1]
  const times=last?count[last[0]][last[1]]:0
  return <Page title="再问一次，要添箭头吗？" task="选一个人，再让他向同伴提问。连续问同一位两次，再换个人反向提问。观察箭头尖和箭尾。">
    <Options name="一周的初始求助记录" items={['互相请教','多人问丙']} index={sample} pick={i=>{
      if(sample!==i){pick(i);record(histories[i]);look(i===0?1:2)}
    }}/>
    <Graphic label={'发问者指向被问者。'+names[focus]+'的入度 '+degree(incoming)+'，出度 '+degree(outgoing)+'。'} h={230}>
      {count.map((row,i)=>row.map((total,j)=>{
        if(!total)return null
        const [x,y]=nodes[i],[x2,y2]=nodes[j]
        const d=Math.hypot(x2-x,y2-y),u=(x2-x)/d,v=(y2-y)/d
        const offset=count[j][i]?7:0
        const a:Point=[x+u*23-v*offset,y+v*23+u*offset]
        const b:Point=[x2-u*25-v*offset,y2-v*25+u*offset]
        return <Vector key={j} a={a} b={b} color={j===focus?teal:i===focus?rust:'#92a6be'} width={i===focus||j===focus?3.5:2}/>
      }))}
      {nodes.map(([x,y],i)=><g key={i}>
        <circle cx={x} cy={y} r="21" fill={i===focus?blue:'#e6f0ff'} stroke={i===focus?blue:'#829dc4'} strokeWidth="1.5"/>
        <text x={x} y={y+6} fill={i===focus?'white':ink} fontWeight="bold" fontSize="19">{names[i]}</text>
      </g>)}
      <text x="294" y="28" fontSize="14">{log.length} 次提问</text>
      <text x="294" y="49" fontSize="14">{edges} 条边</text>
    </Graphic>
    <div className="plx-legend"><span className="plx-sea">绿色指向{names[focus]}</span><span className="plx-hot">橙色从{names[focus]}出发</span></div>
    <Options name="观察这位同伴并代他提问" items={names.map(v=>'看'+v)} index={focus} pick={look}/>
    <div className="plx-row">
      {names.map((n,j)=>j!==focus&&<button type="button" key={j} onClick={()=>record([...log,[focus,j]])}>
        {names[focus]}问{n}（{outgoing[j]}）</button>)}
      <button type="button" disabled={!log.length} onClick={()=>record(log.slice(0,-1))}>撤销末次</button>
    </div>
    <Pair a={['入度 '+degree(incoming),who(incoming)]}
      b={['出度 '+degree(outgoing),who(outgoing)]}/>
    <Note limit="括号里是这周该方向的提问次数。同向重复只画一条边，反向另算。入度描述被几位同伴请教，不能据此评判能力。">
      {last?<>{names[last[0]]}→{names[last[1]]} 已有 {times} 次。
        {times>1?'同一个方向已有连线，再问只增加次数。':count[last[1]][last[0]]?'两人互相请教，两条边的方向相反。':'这个方向上的第一次请教产生一条边。'}</>:'还没有求助记录，可以从任意两人开始。'}
      <b>{names[focus]}共发问 {sum(outgoing)} 次，涉及 {degree(outgoing)} 位同伴。</b>
    </Note>
  </Page>
}

const visits=[0,1,3,4]
const plans=[[0,1,3,4],[4,3,1,0],[1,3,0,4]]
function Units(){
  const [books,rearrange]=useState(plans[0])
  const [slot,select]=useState<number|null>(null)
  const low=(books[0]+books[1])/2,high=(books[2]+books[3])/2
  const combo=plans.findIndex(p=>p.every((x,i)=>x===books[i]))
  function exchange(i:number){
    if(slot===null){select(i);return}
    const next=[...books]
    next[i]=books[slot]
    next[slot]=books[i]
    rearrange(next)
    select(null)
  }
  const px=(n:number)=>55+60*n,py=(n:number)=>174-34*n
  return <Page title="班级均值不动，个人关系能反过来吗？" task="每人的参会次数固定。依次点两位同学的借书数，让两笔记录交换主人。观察图上的点和两组均值。">
    <Options name="安排一组借书记录" items={['同序配对','反序配对','交叉配对']} index={combo} pick={i=>{rearrange(plans[i]);select(null)}}/>
    <Graphic label={names.map((n,i)=>n+'参会 '+visits[i]+' 次，借书 '+books[i]+' 册').join('。')} h={234}>
      <text x="19" y="20" textAnchor="start" fontSize="14">借书（册）</text>
      {seq(5).map(n=><g key={n}>
        <path d={'M55 '+py(n)+'H295M'+px(n)+' 38V174'} stroke={n===2?'#a6bad8':'#e1eaf5'} strokeDasharray={n===2?'4 3':'none'}/>
        <text x="29" y={py(n)+5}>{n}</text>
        <text x={px(n)} y="201">{n}</text>
      </g>)}
      <path d="M168 106H182M175 99V113" stroke={teal} strokeWidth="3"/>
      <text x="175" y="224">参会（次）</text>
      {visits.map((n,i)=><g key={i}>
        <circle cx={px(n)} cy={py(books[i])} r="13" fill={slot===i?rust:blue}/>
        <text x={px(n)} y={py(books[i])+5} fontWeight="700" fill="#fff">{names[i]}</text>
      </g>)}
      <text x="327" y="20" textAnchor="end" fill={teal} fontSize="14">＋ 全班均值</text>
    </Graphic>
    <div className="plx-small">{slot===null?'点两个册数互换，或用上方三种配对比较。':'选中'+names[slot]+'的 '+books[slot]+' 册。再选一人交换，点原数取消。'}</div>
    <table className="plx-grid plx-books" aria-label="四人的参会与借书配对">
      <thead><tr><th scope="col">同学</th>{names.map(v=><th scope="col" key={v}>{v}</th>)}</tr></thead>
      <tbody>
        <tr><th scope="row">参会</th>{visits.map(n=><td key={n}>{n} 次</td>)}</tr>
        <tr><th scope="row">借书</th>{books.map((b,i)=><td key={i}>
          <button className="plx-slot" type="button" aria-label={'交换'+names[i]+'的 '+b+' 册记录'}
            aria-pressed={slot===i} onClick={()=>exchange(i)}>{b} 册</button>
        </td>)}</tr>
      </tbody>
    </table>
    <Pair a={['甲乙人均借书',low+' 册']} b={['丙丁人均借书',high+' 册']}/>
    <Note limit="四人是用来展示可能性的模拟记录。只有班级均值时，无法判断真实个人之间的关系，也不能从这些配对推断因果。">
      全班参会 {sum(visits)} 次、借 {sum(books)} 册，除以 4，均值仍是 2 次和 2 册。
      <b>{high===low?'两组人均借书一样多。':'参会多的一组人均'+(high>low?'多':'反而少')+'借 '+Math.abs(high-low)+' 册。'}</b>
      交换只动了配对，两列总数都没有变。
    </Note>
  </Page>
}

const pilots=[
  {name:'到馆率',a:40,b:30,endA:52,endB:35},
  {name:'迟交率',a:30,b:20,endA:18,endB:15},
]
function Difference(){
  const [sample,select]=useState(0)
  const [endA,trial]=useState(pilots[0].endA)
  const [endB,compare]=useState(pilots[0].endB)
  const [extra,setExtra]=useState(0)
  const {name,a,b}=pilots[sample]
  const observed=endA-a,other=endB-b
  const shared=other-5*extra
  const estimate=a+shared
  const effect=endA-estimate
  const y=(v:number)=>181-2.16*v
  return <Page title="试点的变化，哪一段本来就会发生？" task="固定两组起点，只移动末次比例。让试点终点落在虚线尽头，再试着让两组最终比例相同。">
    <Options name="试点内容" items={['公交与到馆','提醒与迟交']} index={sample} pick={i=>{
      if(i!==sample){select(i);trial(pilots[i].endA);compare(pilots[i].endB);setExtra(0)}
    }}/>
    <div className="plx-legend"><span className="plx-cold">○ 试点</span><span className="plx-hot">■ 对照</span>
      <span className="plx-sea">虚线 · 试点未实施时</span></div>
    <Graphic label={name+'，试点由 '+a+'% 到 '+endA+'%，对照由 '+b+'% 到 '+endB+'%。试点若未实施，预计为 '+estimate+'%。'} h={220}>
      {[0,20,40,60].map(r=><g key={r}>
        <path d={'M45 '+y(r)+'H307'} stroke="#dce6f3" strokeDasharray="4 4"/>
        <text x="40" y={y(r)+5} textAnchor="end" fontSize="14">{r}%</text>
      </g>)}
      <text x="75" y="207">实施前</text>
      <text x="270" y="207">实施后</text>
      <path d={'M75 '+y(a)+'L270 '+y(endA)} stroke={blue} strokeWidth="3.5"/>
      <path d={'M75 '+y(b)+'L270 '+y(endB)} stroke={rust} strokeWidth="3.5"/>
      <path d={'M75 '+y(a)+'L270 '+y(estimate)} stroke={teal} strokeDasharray="7 5" strokeWidth="3.5"/>
      <path d={'M282 '+y(endA)+'H297V'+y(estimate)+'H282'} fill="none" stroke={ink} strokeWidth="2"/>
      {[75,270].map((x,i)=><g key={x}>
        <rect x={x-5} y={y(i?endB:b)-5} width="10" height="10" fill={rust}/>
        <circle cx={x} cy={y(i?endA:a)} r="7" fill="none" stroke={blue} strokeWidth="3"/>
      </g>)}
      <circle cx="270" cy={y(estimate)} r="4" fill={teal}/>
      <text x="167" y="20" fontSize="14">{name} · 右侧括号为估计差值</text>
    </Graphic>
    <div className="plx-pair">
      <Adjust name="试点末次" max={70} value={endA} change={trial} unit="%"/>
      <Adjust name="对照末次" min={5} max={55} value={endB} change={compare} unit="%"/>
    </div>
    <table className="plx-grid" aria-label="两组实施前后的比例和变化">
      <thead><tr><th scope="col">{name}</th><th scope="col">之前</th><th scope="col">之后</th><th scope="col">百分点</th></tr></thead>
      <tbody>
        <tr><th scope="row" className="plx-cold">试点</th><td>{a}%</td><td>{endA}%</td><td>{sign(observed)}</td></tr>
        <tr><th scope="row" className="plx-hot">对照</th><td>{b}%</td><td>{endB}%</td><td>{sign(other)}</td></tr>
      </tbody>
    </table>
    <Options name="对照组是否另受影响" items={['仅共同变化','对照另升 5 个点']} index={extra} pick={setExtra}/>
    <div className="plx-math">
      {extra===1&&<div>假设另有因素只让对照多升 5 个百分点。推算共同变化为 {sign(other)}−5＝{sign(shared)} 个百分点。</div>}
      <div className="plx-sea">试点若未实施　{a}% 加上 {sign(shared)} 个百分点，预计为 {estimate}%。</div>
      <div>实际减预计　{endA}%−{estimate}%＝<b>{sign(effect)} 个百分点</b></div>
    </div>
    <Note limit="只有未实施时两组本会平行变化，且对照未受试点等额外影响，原始双重差分才有相应因果解释。额外的 5 个点是模拟假设。">
      两次作差，{sign(observed)}−（{sign(other)}）＝{sign(observed-other)} 个百分点。
      {extra?'扣去只作用于对照的额外变化后，估计变为 '+sign(effect)+' 个百分点。':
       effect===0?'试点的实际终点与虚线重合。两组起点不同，变化却相同。':
       endA===endB?'两组最后一样，试点的起点却高了 '+(a-b)+' 个百分点。':
       '只看实施后，试点与对照相差 '+sign(endA-endB)+' 个百分点，里面还带着起点原有的差距。'}
    </Note>
  </Page>
}

function Selection(){
  const [art,draw]=useState(3)
  const [story,tell]=useState(2)
  const [rule,apply]=useState(1)
  const raw=[[art*story,art*(5-story)],[(5-art)*story,(5-art)*(5-story)]]
  const kept=(r:number,c:number)=>rule===0||(rule===1?r===0||c===0:r===0&&c===0)
  const actual=raw.map((row,r)=>row.map((n,c)=>kept(r,c)?n:0))
  const left=sum(actual[0]),right=sum(actual[1])
  const storyRate=(r:number)=>pct(actual[r][0],sum(actual[r]))
  return <Page title="作品一件没改，筛过后怎么变了？" task="用 5 张画面卡和 5 张故事卡两两搭配，得到 25 件作品。换展示规则，再调两类好卡的张数，比较两行中故事好的比例。">
    <Options name="保留哪些作品" items={['全体','至少一项好','两项都好']} index={rule} pick={apply}/>
    <div className="plx-pair">
      <Adjust name="好画面卡" min={1} max={4} value={art} change={draw} unit=" / 5"/>
      <Adjust name="好故事卡" min={1} max={4} value={story} change={tell} unit=" / 5"/>
    </div>
    <div className="plx-route">{rule===0?'展示全部组合':'画面 → 入选 ← 故事'}</div>
    <table className="plx-grid" aria-label="按画面和故事好坏分组，每个点是一件作品">
      <thead><tr><th scope="col">作品</th><th scope="col">故事好</th><th scope="col">故事一般</th></tr></thead>
      <tbody>{raw.map((row,r)=><tr key={r}>
        <th scope="row">{r===0?'画面好':'画面一般'}</th>
        {row.map((n,c)=><td key={c} className={kept(r,c)?'plx-kept':'plx-gone'}>
          {kept(r,c)?'留':'去'} {n} 件
          <div className="plx-dots" aria-hidden="true">{seq(n).map(k=><i key={k}/>)}</div>
        </td>)}
      </tr>)}</tbody>
    </table>
    <div className="plx-small">保留 {left+right} 件。每行用留下的故事好件数，除以这行留下的总件数。</div>
    <Pair a={['画面好组',actual[0][0]+' / '+left+'＝'+storyRate(0)]}
      b={['画面一般组',right?actual[1][0]+' / '+right+'＝'+storyRate(1):'无作品可比']}/>
    <Note limit="这里把每张画面与每张故事都配一次，两种特征原本独立。只看共同结果筛出的记录，有时会造成原来没有的关联。">
      全部 25 件中，两组故事好的比例都为 {story}÷5＝{pct(story,5)}。
      {rule===0?'每张画面都遇到同样的五张故事卡。改成至少一项好，看看哪一格消失。':
        rule===1?'去掉右下格以后，画面一般的作品必须靠故事入选。这个组里故事好的比例变成了 100%，差别是筛选带来的。':
        '画面一般的一行全部被排除。分母为零，比例没有定义，不能写成 0%。'}
    </Note>
  </Page>
}

export const activities={
  'earth-basin':Watershed,
  'earth-climograph':Climate,
  'earth-cyclone':Cyclone,
  'earth-arrival':WaveTimes,
  'society-network':Requests,
  'society-units':Units,
  'society-did':Difference,
  'society-collider':Selection,
}
