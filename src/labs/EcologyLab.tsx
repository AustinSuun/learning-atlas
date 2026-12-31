import {useState, type ReactNode} from 'react'
import {ArrowLeftRight, Layers, Minus, Plus} from 'lucide-react'
import './ecologyLab.css'

const range=(length:number)=>Array.from({length},(_,i)=>i)
const num=(v:number,precision=2)=>String(Number(v.toFixed(precision)))
const signed=(v:number)=>(v>0?'＋':v<0?'－':'')+num(Math.abs(v))
const teal='#147e71',gold='#d98b37',blue='#4379ce',ink='#254c65'

function Notebook({title,task,headline,reason,limit,children}:{
  title:string,task:string,headline:string,reason:string,limit:string,children:ReactNode,
}){
  return <div className="eco-lab">
    <div className="eco-intro"><h3>{title}</h3><p>{task}</p></div>
    {children}
    <div className="eco-summary" role="status" aria-atomic="true">
      <strong>{headline}</strong><p>{reason}</p>
    </div>
    <p className="eco-note">{limit}</p>
  </div>
}

function Adjust({label,value,min,max,step=1,set,unit='',display}:{
  label:string,value:number,min:number,max:number,step?:number,set:(n:number)=>void,unit?:string,display?:string,
}){
  const text=display??(num(value)+(unit?' '+unit:''))
  return <label className="eco-slider">
    <span>{label}</span><b>{text}</b>
    <input type="range" aria-label={label} aria-valuetext={text} min={min} max={max} step={step}
      value={value} onChange={e=>set(e.currentTarget.valueAsNumber)}/>
  </label>
}

function Picks({label,choices,active,choose}:{
  label:string,choices:string[],active:number,choose:(i:number)=>void,
}){
  return <div className="eco-options" role="group" aria-label={label}
    style={{gridTemplateColumns:'repeat('+choices.length+',minmax(0,1fr))'}}>
    {choices.map((v,i)=><button key={v} type="button" aria-pressed={active===i} onClick={()=>choose(i)}>{v}</button>)}
  </div>
}

function Key({items}:{items:[string,string][]}){
  return <div className="eco-legend">{items.map(([label,c])=>
    <span key={label}><i aria-hidden style={{background:c}}/>{label}</span>)}</div>
}

// 只把上一小时末的积水带到下一小时，已经流走的水不再结转。
function hour(rain:number,prior:number,capacity:number,bowl:number){
  const incoming=rain+prior
  const into=Math.min(capacity,incoming)
  const pond=Math.min(bowl,incoming-into)
  return {rain,prior,into,pond,out:incoming-into-pond}
}

function Storm(){
  const [first,setFirst]=useState(20)
  const [cap,setCap]=useState(8)
  const [storage,setStorage]=useState(4)
  const a=hour(first,0,cap,storage)
  const b=hour(24-first,a.pond,cap,storage)
  const into=a.into+b.into,out=a.out+b.out
  const flat=hour(12,0,cap,storage),next=hour(12,flat.pond,cap,storage)
  const diff=out-flat.out-next.out
  return <Notebook title="两小时同样下 24 毫米，流走的也一样吗？"
    task="把雨从第一小时挪给第二小时。每小时先让水入渗，余水填满洼地后才向外流。"
    headline={'24 毫米＝入渗 '+into+'＋积水 '+b.pond+'＋外流 '+out}
    reason={(diff===0?'外流量和两小时均匀降雨时相同。':'与每小时都下 12 毫米相比，外流'+(diff>0?'多':'少')+Math.abs(diff)+' 毫米。')+
      (a.pond>0?'第一小时末积的 '+a.pond+' 毫米还可在下一小时入渗，不能和末次积水相加。':'第一小时结束时没有积水可转入下一小时。')}
    limit="这是纸面水量账。假设每小时雨下得均匀，有水就按上限入渗，忽略蒸发。真实地面的入渗能力可能随时间改变。">
    <div className="eco-work">
      <div className="eco-board">
        <svg className="eco-graphic" viewBox="0 0 280 176" role="img"
          aria-label={'各小时来水分配图。第一小时来水 '+first+' 毫米，第二小时雨水加积水 '+(b.rain+b.prior)+' 毫米。虚线为入渗上限 '+cap+' 毫米。'}>
          <rect width="280" height="176" rx="10" fill="#f4f9fb"/>
          {[0,8,16,24].map(n=><g key={n}>
            <path d={'M32 '+(140-n*4.6)+'h232'} stroke="#c8dce4"/>
            <text x="26" y={145-n*4.6} fill={ink} textAnchor="end" fontSize="14">{n}</text>
          </g>)}
          {[a,b].map((h,i)=>{
            const total=h.rain+h.prior,x=57+112*i
            return <g key={i}>
              <rect x={x} width="68" y={140-h.into*4.6} height={h.into*4.6} fill={teal}/>
              <rect x={x} width="68" y={140-(h.into+h.pond)*4.6} height={h.pond*4.6} fill={blue}/>
              <rect x={x} width="68" y={140-total*4.6} height={h.out*4.6} fill={gold}/>
              <text x={x+34} y={132-total*4.6} textAnchor="middle" fill={ink} fontWeight="700" fontSize="16">{total}</text>
              <text x={x+34} y="163" textAnchor="middle" fill={ink} fontSize="15">第 {i+1} 小时</text>
            </g>
          })}
          <path d={'M33 '+(140-cap*4.6)+'H262'} fill="none" stroke="#253c52" strokeWidth="2" strokeDasharray="5 4"/>
        </svg>
        <Key items={[[ '入渗',teal],['积水',blue],['外流',gold]]}/>
        <p className="eco-caption">每根柱子是当小时的雨加上已有积水，虚线是入渗上限。单位为毫米。</p>
      </div>
      <div className="eco-stack">
        <div className="eco-adjusts">
          <Adjust label="第一小时的雨" value={first} max={24} min={0} unit="毫米" set={setFirst}/>
          <Adjust label="每小时入渗上限" value={cap} max={16} min={4} unit="毫米" set={setCap}/>
          <Adjust label="洼地最多暂存" value={storage} max={12} min={0} unit="毫米" set={setStorage}/>
        </div>
        <div className="eco-row">
          <button type="button" onClick={()=>setFirst(24-first)} disabled={first===12}><ArrowLeftRight size={16} aria-hidden/>对调雨量</button>
          <button type="button" onClick={()=>setFirst(12)} disabled={first===12}>均匀降雨</button>
        </div>
      </div>
    </div>
    <table className="eco-matrix" aria-label="各小时的水量账，单位毫米">
      <thead><tr><th scope="col">小时</th><th scope="col" style={{width:'30%'}}>雨＋积水</th>
        <th scope="col">入渗</th><th scope="col">暂存</th><th scope="col">外流</th></tr></thead>
      <tbody>{[a,b].map((h,i)=><tr key={i}><th scope="row">{i+1}</th>
        <td>{h.rain}＋{h.prior}</td><td>{h.into}</td><td>{h.pond}</td><td>{h.out}</td></tr>)}</tbody>
    </table>
  </Notebook>
}

function Finch({x,flip}:{x:number,flip?:boolean}){
  const body=flip?'#bd6522':'#197868',wing=flip?'#8e4717':'#105b50'
  return <g transform={'translate('+x+' 70) scale('+(flip?-1:1)+' 1)'}>
    <path d="M-8 18l-1 14h8M6 18l2 14h7" fill="none" stroke="#865137" strokeWidth="3" strokeLinecap="round"/>
    <path d="M-18 -4l-27 -14 6 15 23 11" fill={wing}/>
    <ellipse cx="-3" cy="1" rx="27" ry="21" transform="rotate(-14)" fill={body}/>
    <path d="M-11 20Q12 24 20 6L22 -11Q12 -10 -11 20" fill="#fff2d9"/>
    <circle cx="15" cy="-17" r="17" fill={body}/>
    <path d="M-30 4Q-9 -18 4 0Q-6 15 -30 4" fill={wing}/>
    <path d="M-20 2L-9 -1M-12 5L-3 1" stroke="#efedd6" strokeOpacity=".65" strokeLinecap="round" strokeWidth="2"/>
    <path d="M30 -21l15 6-15 4" fill="#dd9133"/>
    <circle cx="21" cy="-21" r="4.8" fill="#fff"/><circle cx="22" cy="-21" r="2.6" fill="#1b3544"/>
  </g>
}

function SharedSeed(){
  const [food,fill]=useState(8)
  const [order,choose]=useState(1)
  const single=Math.min(6,food)
  const a=order===0?single:order===1?Math.min(6,Math.ceil(food/2)):Math.min(6,food-single)
  const b=Math.min(6,food-a)
  const rest=food-a-b
  const gapA=single-a,gapB=single-b
  const losses=[gapA,gapB].filter(n=>n>0).length
  return <Notebook title="两只鸟相遇，谁少分了谷粒？"
    task="用两只纸鸟代表两种鸟，每只最多取 6 粒。用同样多的谷粒，比较各自单独取和两只一起取。"
    headline={'与单独取相比，甲'+(gapA?'少 '+gapA+' 粒':'不变')+'，乙'+(gapB?'少 '+gapB+' 粒':'不变')}
    reason={losses===2?'两只都因另一只取食而少分了谷粒。这是共同争用有限食物的竞争。':
      losses===1?'先取的一只拿到了单独时的份额，另一只分到的减少了。换个先后顺序，看看损失会落到谁身上。':
      food===0?'盘里没有谷粒。单独和同场都取不到，不能把空盘造成的短缺归给另一只。':
      '每只都能取足 6 粒。这份记录里看不到相互挤占的损失。减少谷粒再比较。'}
    limit="模型只比较取到的粒数。真实鸟类的食物种类、取食时间等也会变化，同处一地不足以证明存在竞争。">
    <div className="eco-work">
      <div className="eco-board">
        <svg className="eco-graphic" viewBox="0 0 300 145" role="img"
          aria-label={'甲鸟取 '+a+' 粒，乙鸟取 '+b+' 粒，余 '+rest+' 粒。绿粒归甲，棕粒归乙，浅色留在盘里。'}>
          <rect width="300" height="145" fill="#e7f4f9"/>
          <path d="M0 86Q55 56 118 88T300 71V145H0Z" fill="#c9e6d6"/>
          <path d="M0 99Q120 107 300 96V145H0Z" fill="#ecdfc4"/>
          <rect x="93" y="34" width="114" height="66" rx="16" fill="#fffaf1" stroke="#b99661" strokeWidth="2"/>
          <Finch x={45}/><Finch x={255} flip/>
          {range(food).map(i=><ellipse key={i} cx={107+12.2*(i%8)} cy={55+23*Math.floor(i/8)} rx="4.3" ry="8"
            transform={'rotate(22 '+(107+12.2*(i%8))+' '+(55+23*Math.floor(i/8))+')'}
            fill={i<a?teal:i<a+b?'#b86d24':'#fae2a0'} stroke={i>=a+b?'#8b622b':'none'}/>)}
          <g textAnchor="middle" fontSize="16" fontWeight="650" fill={ink}>
            <text x="150" y="23">共 {food} 粒</text><text x="45" y="129">甲 {a}</text>
            <text x="150" y="129">余 {rest}</text><text x="255" y="129">乙 {b}</text>
          </g>
        </svg>
        <div className="eco-supply" aria-label="取到的谷粒数">
          {['单独','同场甲','同场乙'].map((name,j)=>{
            const n=[single,a,b][j]
            return <div key={name}><span>{name}</span>
              <div aria-hidden>{range(6).map(i=><i key={i} data-bird={i<n?['alone','first','last'][j]:undefined}/>)}</div>
              <b>{n} 粒</b></div>
          })}
        </div>
      </div>
      <div className="eco-stack">
        <Adjust label="一盘谷粒" min={0} max={16} value={food} unit="粒" set={fill}/>
        <Picks label="两只鸟取食的先后" choices={['甲先取足','轮流取','乙先取足']} active={order} choose={choose}/>
        <p className="eco-caption">{order===1?'甲先取 1 粒，乙再取 1 粒，轮流取到盘空或两只都取足。':
          (order===0?'甲':'乙')+'先取，最多取 6 粒。剩下的才轮到'+(order===0?'乙':'甲')+'取。'}</p>
        <div className="eco-key"><span>甲＋乙＋余下</span><strong>{a}＋{b}＋{rest}＝{food} 粒</strong></div>
        <p className="eco-formula">各自单独面对一盘时，每只都能取到 {single} 粒。用这条记录减去各自的同场记录。</p>
      </div>
    </div>
  </Notebook>
}

function Pixels(){
  const [shift,move]=useState(6)
  const [width,widen]=useState(12)
  const [second,cross]=useState(1)
  const [picked,inspect]=useState(1)
  const height=second?16:10
  const cells=range(6).map(i=>{
    const x=10*(i%3)+shift
    const left=Math.max(10,x),right=Math.min(10+width,x+10)
    const w=Math.max(0,right-left),h=i<3?10:height-10
    const area=w*h
    return {label:(i<3?'A':'B')+(1+i%3),offset:left-x,w,h,area,delta:(area>50?100:0)-area}
  })
  const over=cells.reduce((s,c)=>s+Math.max(0,c.delta),0)
  const missed=cells.reduce((s,c)=>s+Math.max(0,-c.delta),0)
  const change=over-missed,whole=cells.filter(c=>c.area>50).length
  const here=cells[picked]
  return <Notebook title="田没挪动，为什么图上的面积变了？"
    task="每格是 10 米见方。向右移网格，绿色稻田相对格子向左移。点一格，核对超过一半才算整格的规则。"
    headline={change===0?'合计相同'+(over?'，位置仍有错':'，每格也都吻合'):'整格法'+(change>0?'多算 ':'少算 ')+Math.abs(change)+' 平方米'}
    reason={'多计 '+over+' 平方米，漏计 '+missed+' 平方米。两项相减得 '+signed(change)+' 平方米。'+
      (over===missed&&over>0?'两种误差刚好抵消。':'试试宽 10 米、高 10 米，平移 4 米，再移到 5 米。')}
    limit="绿色范围来自假设的精细地块图。实际影像中，同一像元还可能混有田埂和水面，不能直接从颜色深浅读出比例。">
    <div className="eco-work">
      <div className="eco-stack">
        <div className="eco-pixels" role="group" aria-label="两行三列的像元，点选查看面积">
          {cells.map((c,i)=><button key={c.label} type="button" className="eco-pixel"
            aria-pressed={i===picked} data-counted={c.area>50}
            aria-label={c.label+'，稻田占 '+c.area+'%，'+(c.area>50?'计入':'不计入')} onClick={()=>inspect(i)}>
            <i aria-hidden style={{left:c.offset*10+'%',width:c.w*10+'%',height:c.h*10+'%'}}/>
            <span><b className="eco-number">{c.label}</b>{c.area}%</span>
          </button>)}
        </div>
        <Key items={[[ '稻田','#5eb89b'],['其他','#eed7ab'],['深色签计整格','#145f54']]}/>
        <p className="eco-formula">{here.label} 覆盖 {here.w}×{here.h}＝{here.area} 平方米。{here.area===50?'正好一半，未过线。':''}
          整格记 {here.area>50?100:0}，偏差 {signed(here.delta)} 平方米。</p>
      </div>
      <div className="eco-stack">
        <div className="eco-adjusts">
          <Adjust label="网格向右移" min={0} max={10} value={shift} set={move} unit="米"/>
          <Adjust label="稻田宽度" min={10} max={20} value={width} set={widen} unit="米"/>
        </div>
        <Picks label="稻田高度" choices={['高 10 米','高 16 米']} active={second} choose={cross}/>
        <div className="eco-key"><span>实际面积</span><strong>{width}×{height}＝{width*height} ㎡</strong></div>
        <div className="eco-key"><span>整格面积</span><strong>{whole}×100＝{whole*100} ㎡</strong></div>
      </div>
    </div>
  </Notebook>
}

function CarbonDay(){
  const [day,setDay]=useState(9)
  const [gross,setGross]=useState(5)
  const [breath,setBreath]=useState(2)
  const [net,view]=useState(1)
  const light=gross-breath,night=24-day
  const total=day*light-night*breath
  const minHours=Math.ceil(24*breath/gross)
  const x=(t:number)=>32+11*t
  const band=(from:number,to:number,rate:number,fill:string)=>
    <rect x={x(from)} width={x(to)-x(from)} y={116-11*Math.max(rate,0)} height={11*Math.abs(rate)} fill={fill} opacity=".91"/>
  return <Notebook title="白天有净吸收，全天还会亏碳吗？"
    task="从天亮起排满 24 小时。调节白昼长度和每小时的碳交换量，比较零线上下的面积。"
    headline={'全天'+(total===0?'碳收支平衡':(total>0?'净积累 ':'净减少 ')+Math.abs(total)+' 单位碳')}
    reason={'按总量核对，'+day+'×'+gross+'－24×'+breath+'＝'+signed(total)+'。'+
      (minHours>24?'固碳速率低于呼吸速率，即使 24 小时都有光也无法补足。':
        '一天呼吸释放 '+24*breath+' 单位。每小时固定 '+gross+' 单位，按整小时算，至少要有 '+minHours+' 小时白昼。')}
    limit="假设有光时的固碳速率恒定，呼吸速率昼夜相同。图中每一单位代表相同的碳量，只核算这两个过程。">
    <div className="eco-work">
      <div className="eco-board">
        <Picks label="碳交换图的画法" choices={['分别画收支','只画净交换']} active={net} choose={view}/>
        <svg className="eco-graphic" viewBox="0 0 310 197" role="img"
          aria-label={net?'白天 '+day+' 小时，每小时净值 '+signed(light)+'，夜间 '+night+' 小时，每小时净值 '+signed(-breath):
            '白天每小时固定 '+gross+' 单位碳，全天每小时呼吸释放 '+breath+' 单位碳。'}>
          <rect x="32" y="14" width={day*11} height="149" fill="#fdf1d5"/>
          <rect x={x(day)} y="14" width={night*11} height="149" fill="#e4eaf6"/>
          {[-4,-2,0,2,4,6,8].map(n=><g key={n}>
            <path d={'M32 '+(116-11*n)+'H296'} stroke="#c2d3de" strokeDasharray="3 4"/>
            <text x="26" y={121-11*n} fontSize="14" fill={ink} textAnchor="end">{n}</text>
          </g>)}
          {band(0,day,net?light:gross,net&&light<0?gold:teal)}
          {band(net?day:0,24,-breath,gold)}
          <path d="M32 14V163M32 116H296" fill="none" stroke={ink} strokeWidth="1.7"/>
          <path d={'M'+x(day)+' 12V165'} stroke="#375176" strokeDasharray="5 3" strokeWidth="2"/>
          <circle cx={x(day)} cy="12" r="4.2" fill="#375176"/>
          {[0,6,12,18,24].map(n=><text key={n} x={x(n)} y="184" fontSize="15" fill={ink} textAnchor="middle">{n}</text>)}
        </svg>
        <Key items={[[net?'净吸收':'固定',teal],[net?'净释放':'呼吸释放',gold]]}/>
        <p className="eco-caption">横轴是经过的小时数，纵轴是每小时的碳量。竖虚线处天黑。</p>
      </div>
      <div className="eco-stack">
        <div className="eco-adjusts">
          <Adjust label="白昼长度" min={0} max={24} value={day} set={setDay} unit="小时"/>
          <Adjust label="白天每小时固定" min={1} max={8} value={gross} set={setGross} unit="单位"/>
          <Adjust label="每小时呼吸释放" min={1} max={4} value={breath} set={setBreath} unit="单位"/>
        </div>
        <button type="button" disabled={minHours>24||day===minHours} onClick={()=>setDay(minHours)}>
          {minHours>24?'整天有光仍有缺口':day===minHours?'白昼已是最短不亏时长':'找不亏所需的最短白昼'}
        </button>
      </div>
    </div>
    <div className="eco-stack">
      <div className="eco-key"><span>白天 {day} 小时</span><strong>{day}×（{gross}－{breath}）＝{signed(day*light)}</strong></div>
      <div className="eco-key"><span>夜间 {night} 小时</span><strong>{night}×（－{breath}）＝{signed(-night*breath)}</strong></div>
      <p className="eco-formula">{net?'白天的净值已扣过白天呼吸，只需再扣夜间释放的碳。':'把整天的呼吸支出画在下方。白天同时有收入和支出。'}</p>
    </div>
  </Notebook>
}

function Canopy(){
  const [sheets,arrange]=useState<number[]>(()=>range(16).map(i=>i%4<2?3:0))
  const [adding,change]=useState(true)
  const [action,note]=useState('先点“尽量摊开”，再逐格添加或揭去一片。')
  const layers=[1,2,3].map(n=>sheets.filter(h=>h>=n).length)
  const count=layers.reduce((s,n)=>s+n,0),cover=layers[0]
  function alter(i:number){
    const was=sheets[i],now=was+(adding?1:-1)
    if(now<0||now>3){
      note(now<0?'这一格已是空地，试着揭开有叶片的格子。':'这一格已有三层，试着换一格或先揭一片。')
      return
    }
    arrange(sheets.map((n,j)=>j===i?now:n))
    note('第 '+(i+1)+' 格从 '+was+' 层变成 '+now+' 层。'+
      (now===0?'最后一片揭走，地面少遮一格。':was===0?'空地第一次被遮住，覆盖多一格。':'这一格仍有纸片，覆盖范围没有变。'))
  }
  function distribute(flat:boolean){
    const next=range(16).map(i=>flat?Math.floor(count/16)+(i<count%16?1:0):Math.max(0,Math.min(3,count-i*3)))
    const delta=next.filter(n=>n>0).length-cover
    arrange(next)
    note('纸片总数仍为 '+count+'，指数保持 '+num(count/16,4)+'。'+
      (delta===0?'这次重排没有改变被遮住的格数。':'重排后'+(delta>0?'多':'少')+'遮住 '+Math.abs(delta)+' 格。'))
  }
  return <Notebook title="同样多的叶片，能遮住多少地面？"
    task="16 格地面上，每格最多叠三张等大的叶片纸。数字是叠放层数。选择加或减，再点任意格。"
    headline={'叶面积指数 '+num(count/16,4)+'，覆盖度 '+num(cover/16*100)+'%'}
    reason={action} limit="纸片都水平放置，单面面积恰等于一格。真实叶片的倾角和形状会改变投影。这里按宽叶植物的单面面积计。">
    <div className="eco-work">
      <div className="eco-stack">
        <div className="eco-row" role="group" aria-label="纸片操作">
          <button type="button" aria-pressed={adding} onClick={()=>change(true)}><Plus size={17} aria-hidden/>加一片</button>
          <button type="button" aria-pressed={!adding} onClick={()=>change(false)}><Minus size={17} aria-hidden/>揭一片</button>
        </div>
        <div className="eco-tiles" role="group" aria-label="16 格样地，按行从左到右编号">
          {sheets.map((h,i)=><button key={i} type="button" className="eco-leaf" data-covered={h>0}
            aria-disabled={adding?h===3:h===0} onClick={()=>alter(i)} aria-label={'第 '+(i+1)+' 格，'+h+' 层，'+(adding?'加一片':'揭一片')}>
            <svg viewBox="0 0 64 64" aria-hidden>
              <rect width="64" height="64" fill={['#faf0df','#388466','#1b725e','#115743'][h]}/>
              {h>0?<path d="M0 64L64 0M12 52L11 25M24 40L24 9M42 22V2M13 51H44M26 38H56M40 24H62"
                stroke="#d4f1cf" strokeWidth="2.3" opacity=".35" fill="none"/>:
                <path d="M0 0L64 64M0 64L64 0" stroke="#e9d4b0" strokeDasharray="4 5"/>}
            </svg><b>{h}</b>
          </button>)}
        </div>
      </div>
      <div className="eco-stack">
        <div className="eco-row">
          <button type="button" onClick={()=>distribute(true)}>尽量摊开</button>
          <button type="button" onClick={()=>distribute(false)}><Layers size={16} aria-hidden/>尽量叠放</button>
        </div>
        {layers.map((n,i)=><div key={i} className="eco-line">
          <span>第 {i+1} 层</span><strong>{n} 张</strong>
        </div>)}
        <div className="eco-key"><span>逐层数纸片</span><strong>{layers.join('＋')}＝{count}</strong></div>
        <p className="eco-formula">叶面积指数＝{count}÷16＝{num(count/16,4)}。一格有几层，就给分子加几份。</p>
        <div className="eco-key"><span>俯视数有叶的格子</span><strong>{cover} 格</strong></div>
        <p className="eco-formula">覆盖度＝{cover}÷16＝{num(cover/16*100)}%。只要第一层有纸片，就算这一格一次。</p>
      </div>
    </div>
  </Notebook>
}

function CheckMap(){
  const [rice,setRice]=useState(5)
  const [found,setFound]=useState(4)
  const [falseRice,setFalse]=useState(4)
  const [metric,setMetric]=useState(1)
  const dry=100-rice,correctDry=dry-falseRice,mapRice=found+falseRice
  const matrix=[[found,rice-found],[falseRice,correctDry]]
  const numerators=[found+correctDry,found,found]
  const denominators=[100,rice,mapRice]
  const names=['总体准确率','稻田查全率','稻田查准率']
  const rate=(i:number)=>denominators[i]?num(numerators[i]*100/denominators[i],1)+'%':'无定义'
  const included=(row:number,col:number)=>metric===0||(metric===1?row===0:col===0)
  const tint=(row:number,col:number)=>!included(row,col)?'':row===col?'eco-hit':'eco-miss'
  function example(total:number,hits:number,falseAlarms:number){
    setRice(total)
    setFound(hits)
    setFalse(falseAlarms)
  }
  const denominator=denominators[metric]
  const scope=['所有核对点','实地稻田','图上标为稻田的点'][metric]
  return <Notebook title="总体准确率高，稻田就找全了吗？"
    task="切换三项比例，看看分母换成了哪批点。再把全图标成旱地，比较三项结果。"
    headline={names[metric]+' '+(denominator?numerators[metric]+'÷'+denominator+(numerators[metric]*1000%denominator?'≈':'＝')+rate(metric):'无定义')}
    reason={!denominator?'图上没有一个点标为稻田，查准率的分母是零。不能把它填成 0% 或 100%。':
      scope+'共 '+denominator+' 个，其中标对 '+numerators[metric]+' 个。'+
      (metric===0?'这里把标对的旱地也计入分子。旱地很多时，总体数字可能掩盖稻田漏报。':
        metric===1?'漏掉的 '+(rice-found)+' 个实地稻田也留在分母里。':'错标为稻田的 '+falseRice+' 个旱地点也留在分母里。')}
    limit="100 个点等权，每点都有独立的实地记录。图中按类别排列方便计数，不代表地理位置。百分比最多保留一位小数。">
    <div className="eco-metrics" role="group" aria-label="选择核对比例">
      {['总体','稻田查全','稻田查准'].map((name,i)=><button key={name} type="button"
        aria-pressed={metric===i} onClick={()=>setMetric(i)}><span>{name}</span><b>{rate(i)}</b></button>)}
    </div>
    <div className="eco-work">
      <div className="eco-board">
        <svg className="eco-graphic" viewBox="0 0 244 125" role="img"
          aria-label={scope+'中标对 '+numerators[metric]+' 个，标错 '+(denominator-numerators[metric])+' 个，另有 '+(100-denominator)+' 个在分母外。'}>
          {range(100).map(i=>{
            const row=i<rice?0:1,col=i<rice?(i<found?0:1):(i<rice+falseRice?0:1)
            const show=included(row,col)
            const x=8+12*(i%20),y=12.5+25*Math.floor(i/20)
            return !show?<circle key={i} cx={x} cy={y} r="3.8" fill="#cbd9e4"/>:
              row===col?<circle key={i} cx={x} cy={y} r="5.2" fill={teal}/>:
                <path key={i} d={'M'+(x-3.5)+' '+(y-3.5)+'l7 7m0 -7l-7 7'} stroke="#bd601c" strokeWidth="2.5" strokeLinecap="round"/>
          })}
        </svg>
        <Key items={[[ '标对',teal],['标错','#bd601c'],['不计','#cbd9e4']]}/>
        <table className="eco-matrix" aria-label="实地与地图的交叉记录">
          <thead><tr><th scope="col">点数</th><th scope="col">图上稻田</th><th scope="col">图上旱地</th></tr></thead>
          <tbody>{matrix.map((row,r)=><tr key={r}><th scope="row">{r?'实地旱地':'实地稻田'}</th>
            {row.map((v,c)=><td key={c} className={tint(r,c)}>{v}</td>)}</tr>)}</tbody>
        </table>
      </div>
      <div className="eco-stack">
        <div className="eco-adjusts">
          <Adjust label="实地稻田点" min={5} max={50} step={5} value={rice} unit="个"
            set={n=>example(n,Math.min(n,found),Math.min(falseRice,100-n))}/>
          <Adjust label="稻田中标对的" min={0} max={rice} value={found} set={setFound} unit="个"/>
          <Adjust label="旱地中误标为稻田的" min={0} max={dry} value={falseRice} set={setFalse} unit="个"/>
        </div>
        <div className="eco-row">
          <button type="button" onClick={()=>example(rice,0,0)}>全标旱地</button>
          <button type="button" onClick={()=>rice===25?example(5,4,4):example(25,20,20)}>换张地图</button>
        </div>
      </div>
    </div>
  </Notebook>
}

// 把拐点放在第八年，所有百分比位置都能由解析解反求时刻。
function Population(){
  const [capacity,setCapacity]=useState(800)
  const [r,setR]=useState(.6)
  const [share,select]=useState(25)
  const p=share/100,n=p*capacity,other=capacity-n
  const at=(fraction:number)=>8+Math.log(fraction/(1-fraction))/r
  const population=(year:number)=>capacity/(1+Math.exp(-r*(year-8)))
  const slope=(v:number)=>r*v*(1-v/capacity)
  const t=at(p),rate=slope(n)
  const x=(ratio:number)=>46+226*ratio
  const y=(ratio:number)=>157-134*ratio
  function graph(time:boolean){
    const curve=range(121).map(i=>{
      const f=i/120
      return (i?'L':'M')+x(f)+' '+y(time?population(f*16)/1000:slope(f*capacity)/(capacity/4))
    }).join(' ')
    const mx=x(time?t/16:p),my=y(time?n/1000:rate/(capacity/4))
    const ghost=x(time?at(1-p)/16:1-p),gy=time?y(other/1000):my
    const start=Math.max(0,t-1.2),end=Math.min(16,t+1.2)
    return <div className="eco-board">
      <b className="eco-rateTitle">{time?'横轴为年份，纵轴为数量':'横轴为数量，纵轴为净增速率'}</b>
      <svg className="eco-graphic" viewBox="0 0 294 196" role="img" aria-label={time?
        '第 '+num(t)+' 年，种群数量为 '+num(n)+'，切线斜率约为 '+num(rate,3)+' 个体每年。':
        '数量为 '+num(n)+' 和 '+num(other)+' 时，净增加速率都是 '+num(rate,3)+' 个体每年。'}>
        {[0,.5,1].map(f=><g key={f}>
          <path d={'M46 '+y(f)+'H272'} stroke="#dce7eb"/>
          <text x="40" y={y(f)+5} fontSize="15" fill={ink} textAnchor="end">{num(f*(time?1000:capacity/4))}</text>
          <text x={x(f)} y="180" fontSize="15" fill={ink} textAnchor="middle">{num(f*(time?16:capacity))}</text>
        </g>)}
        <path d="M46 23V157H272" stroke={ink} strokeWidth="1.6" fill="none"/>
        {time&&<path d={'M46 '+y(capacity/1000)+'H272'} stroke="#658995" strokeWidth="1.6" strokeDasharray="4 5"/>}
        <path d={'M'+x(.5)+' 23V157'} stroke="#b2c7ca" strokeDasharray="4 5"/>
        <path d={curve} stroke={teal} fill="none" strokeWidth="3.5" strokeLinecap="round"/>
        <path d={'M'+mx+' 157V'+my+'H46'} stroke={blue} strokeDasharray="4 4" fill="none" strokeWidth="1.8"/>
        {time?<path d={'M'+x(start/16)+' '+y((n+rate*(start-t))/1000)+'L'+x(end/16)+' '+y((n+rate*(end-t))/1000)}
          fill="none" stroke={blue} strokeWidth="2.6" strokeLinecap="round"/>:
          <path d={'M'+ghost+' 157V'+gy+'H'+mx} stroke={gold} strokeWidth="1.8" strokeDasharray="3 3" fill="none"/>}
        {share!==50&&<circle cx={ghost} cy={gy} r="5.5" fill="#fff" stroke="#bd6419" strokeWidth="3"/>}
        <circle cx={mx} cy={my} r="6.5" fill={blue} stroke="white" strokeWidth="1.7"/>
      </svg>
      <p className="eco-caption">{time?'蓝点约在第 '+num(t)+' 年，数量 '+num(n)+'。蓝色短线是切线。':'数量 '+num(n)+'，净增速率 '+num(rate,3)+' 个体/年。中线在 K 的一半。'}</p>
    </div>
  }
  return <Notebook title="在哪个位置，数量曲线上升最快？"
    task="拖动数量占比，追踪两图的蓝点。切到对称位置，看橙圈与蓝点交换后，增长速率怎样变。"
    headline={'约第 '+num(t)+' 年，数量 '+num(n)+'，净增速率 '+num(rate,3)+' 个体/年'}
    reason={share===50?'两点重合。此处曲线最陡，净增速率达到 rK÷4＝'+num(r*capacity/4)+' 个体/年。':
      '把速率写成 r×N×（K－N）÷K。交换 '+num(n)+' 和 '+num(other)+' 两个因子，乘积不变。移向 '+num(capacity/2)+'，数量图的切线变陡，速率图的蓝点升高。'}
    limit="使用环境容纳量恒定的连续逻辑斯蒂模型，约定第 8 年达到 K 的一半。速率是这一刻的切线斜率，不等于接下来一整年的实际增量。">
    <div className="eco-linked">{graph(true)}{graph(false)}</div>
    <div className="eco-adjusts eco-side">
      <Adjust label="数量占 K" min={5} max={95} step={5} value={share} display={share+'%'} set={select}/>
      <Adjust label="容纳量 K" min={400} max={1000} step={100} value={capacity} set={setCapacity}/>
      <Adjust label="内禀增长率 r" min={.4} max={1} step={.1} value={r} display={num(r)+'/年'} set={setR}/>
    </div>
    <div className="eco-row">
      <button type="button" disabled={share===50} onClick={()=>select(100-share)}><ArrowLeftRight size={16} aria-hidden/>对称位置</button>
      <button type="button" disabled={share===50} onClick={()=>select(50)}>移到中点</button>
    </div>
    <div className="eco-key"><span>净增速率 rN（1－N/K）</span>
      <strong>{num(r)}×{num(n)}×（1－{num(p)}）＝{num(rate,3)}</strong>
    </div>
  </Notebook>
}

function ForestMap({cols,rows,edge}:{cols:number,rows:number,edge:number}){
  const w=240/cols,h=240/rows,insideW=Math.max(0,w-2*edge),insideH=Math.max(0,h-2*edge)
  return <svg className="eco-graphic" viewBox="0 0 258 258" role="img"
    aria-label={cols*rows+' 块林地，每块 '+w+' 米乘 '+h+' 米，内部为 '+insideW+' 米乘 '+insideH+' 米。'}>
    {range(cols*rows).map(i=>{
      const col=i%cols,row=Math.floor(i/cols)
      const x=9+w*col+6*(col-(cols-1)/2)
      const y=9+h*row+6*(row-(rows-1)/2)
      return <g key={i} transform={'translate('+x+' '+y+')'}>
        <rect width={w} height={h} fill="#eac887"/>
        {insideW>0&&insideH>0&&<rect x={edge} y={edge} width={insideW} height={insideH} fill={teal}/>}
        {range(w/20*h/20).map(j=>{
          const cx=10+j%(w/20)*20,cy=10+Math.floor(j/(w/20))*20
          return <circle key={j} cx={cx} cy={cy} r="3.7" fill="#fff" opacity=".18"/>
        })}
        <rect x="1" y="1" width={w-2} height={h-2} fill="none" stroke="#506e62" strokeWidth="1.7"/>
      </g>
    })}
  </svg>
}

function Forest(){
  const [cols,splitX]=useState(2)
  const [rows,splitY]=useState(2)
  const [edge,setEdge]=useState(20)
  const w=240/cols,h=240/rows,count=rows*cols
  const innerX=Math.max(0,w-2*edge),innerY=Math.max(0,h-2*edge)
  const source=(240-2*edge)**2,inside=innerX*innerY*count
  return <Notebook title="总面积不变，林地深处还剩多少？"
    task="把 240 米见方的林地分成互不相接的等大地块。调整行列和边缘宽度，看每块深绿色区域怎样变。"
    headline={'内部面积'+(inside===source?'相同':'少了 '+(source-inside)+' 平方米')}
    reason={count===1?'两图现在都是一整块。增加行数或列数，每块都会多出要扣的边缘。':
      edge===0?'边缘宽度为零，分成几块都保留全部面积。逐渐加宽边缘，再看两边的差。':
      inside===0?'至少一个方向的两侧边缘已经相接。这个方向的内部长度最低为零，不能用负数相乘。':
      '总林地仍是 57600 平方米。重排后每块各有一圈边缘，深绿色内部从总面积的 '+num(source/576,1)+'% 降到 '+num(inside/576,1)+'%。'}
    limit="留白表示地块分离，间距仅作示意。固定边缘宽度只适合这道模型题。实际可用栖息地还取决于物种及地块之间的连通性。">
    <div className="eco-work">
      <div className="eco-stack">
        <div className="eco-vessel">
          <div><b>一整块</b><ForestMap cols={1} rows={1} edge={edge}/><b>{source} ㎡</b></div>
          <div><b>分成 {count} 块</b><ForestMap cols={cols} rows={rows} edge={edge}/><b>{inside} ㎡</b></div>
        </div>
        <Key items={[[ '边缘带','#eac887'],['内部',teal]]}/>
        <p className="eco-formula">整块的内部边长为 240－2×{edge}＝{240-2*edge} 米。两边各扣一次，内部面积为 {240-2*edge}×{240-2*edge}＝{source} 平方米。</p>
      </div>
      <div className="eco-stack">
        <Picks label="林地列数" active={cols-1} choices={['1 列','2 列','3 列','4 列']} choose={i=>splitX(i+1)}/>
        <Picks label="林地行数" active={rows-1} choices={['1 行','2 行','3 行','4 行']} choose={i=>splitY(i+1)}/>
        <Adjust label="每侧边缘宽度" min={0} max={40} step={5} value={edge} set={setEdge} unit="米"/>
        <p className="eco-formula">每块宽 {w} 米、长 {h} 米。左右共扣 {edge*2} 米，上下也共扣 {edge*2} 米。{innerX*innerY===0?'两侧重叠时，剩余长度按零记。':''}</p>
        <div className="eco-key"><span>内部宽 × 长 × 块数</span><strong>{innerX}×{innerY}×{count}＝{inside} ㎡</strong></div>
      </div>
    </div>
  </Notebook>
}

export const activities={
  'agriculture-runoff':Storm,
  'biology-relations':SharedSeed,
  'agriculture-pixels':Pixels,
  'biology-net-carbon':CarbonDay,
  'agriculture-canopy':Canopy,
  'agriculture-mapcheck':CheckMap,
  'biology-growth':Population,
  'biology-conservation':Forest,
}
