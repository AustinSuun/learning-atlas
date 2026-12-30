import {useState} from 'react'
import {Slider} from './controls'
import './civics.css'

type Ballot = {total:number, present:number, yes:number}
const majority = (n:number) => Math.floor(n/2)+1

function Seats({total,present,yes}:Ballot){
  const counts = [yes,present-yes,total-present]
  const labels = ['赞成','到场未赞成','缺席']
  return <div className="civic-seats">
    <div className="civic-legend">
      {labels.map((label,i)=><span key={label}><i aria-hidden="true" data-seat={i}/>{label} {counts[i]}</span>)}
    </div>
    <div className="civic-rows" aria-hidden="true">
      {Array.from({length:total},(_,i)=><i key={i} data-seat={i<yes?0:i<present?1:2}/>)}
    </div>
  </div>
}

function VoteLab({meeting}:{meeting:boolean}){
  const [ballot,set] = useState<Ballot>(meeting
    ? {total:45,present:30,yes:15}
    : {total:20,present:16,yes:9})
  const {total,present,yes}=ballot
  const quorum=Math.ceil(2*total/3)
  const needed=majority(present)
  const whole=majority(total)
  const valid=present>=quorum
  const enough=yes>=needed
  const tieAttendance=quorum+quorum%2
  const smallerGroup=total-Math.max(2,Math.floor(total/5))
  const evenGroup=total-total%2
  const presets: [string,Ballot][] = meeting ? [
    ['到会差一人',{total,present:quorum-1,yes:quorum-1}],
    ['赞成一半',{total,present:tieAttendance,yes:tieAttendance/2}],
    ['两项达标',{total,present:quorum,yes:majority(quorum)}],
  ] : [
    ['结果不同',{total,present:smallerGroup,yes:majority(smallerGroup)}],
    ['赞成一半',{total,present:evenGroup,yes:evenGroup/2}],
    ['全班过半',{total,present:total,yes:whole}],
  ]
  const setTotal=(n:number)=>set({total:n,present:Math.min(present,n),yes:Math.min(yes,n)})
  const setPresent=(n:number)=>set({total,present:n,yes:Math.min(yes,n)})
  const classResult = present===0 ? '还没有人到场，先调高到场人数。'
    : yes>=whole ? '两条规则都通过。赞成票已经超过全班的一半。'
    : enough ? '只按到场人数算时通过。按全班算，还差 '+(whole-yes)+' 票。'
    : '两条规则都没有通过。'+(yes*2===present?'恰好一半还不够。':'按到场人数算，还差 '+(needed-yes)+' 票。')
  const meetingResult = !valid ? '还差 '+(quorum-present)+' 名组成人员到会，不能召开会议。即使到会者都赞成也不够。'
    : enough ? '两项人数条件都满足。'+(yes===needed?'少一票就不能通过。':'赞成票比最低要求多 '+(yes-needed)+' 票。')
    : '到会人数足够，赞成票还差 '+(needed-yes)+' 票。'+(yes*2===present?'正好一半不算过半。':'')
  return <div className="civic-vote">
    <p>{meeting
      ? '模拟居民代表会议。全体组成人员至少三分之二到会，赞成票要超过到会组成人员的一半。'
      : '班里想办读书会。按全班人数算，或只按到场人数算，同样的赞成票能得到不同结果吗？'}</p>
    <div className="civic-presets" role="group" aria-label="试一组人数">
      {presets.map(([label,next])=><button type="button" className="btn outline" key={label}
        aria-pressed={next.total===total && next.present===present && next.yes===yes}
        onClick={()=>set(next)}>{label}</button>)}
    </div>
    <Seats {...ballot}/>
    <Slider name={meeting?'全体组成人员':'全班人数'} min={meeting?30:6} max={meeting?90:50} value={total} unit="人" on={setTotal}/>
    <Slider name={meeting?'到会人数':'到场人数'} max={total} value={present} unit="人" on={setPresent}/>
    <Slider name="赞成票数" max={present} value={yes} unit="票" on={n=>set({...ballot,yes:n})}/>
    <div className="civic-checks">
      {meeting
        ? <div><strong>能否开会</strong><span>全体 {total} 人，至少到会 {quorum} 人</span><b data-met={valid}>{valid?'达到':'未达到'}</b></div>
        : <div><strong>全班过半</strong><span>全班 {total} 人，至少 {whole} 票</span><b data-met={yes>=whole}>{yes>=whole?'通过':'未通过'}</b></div>}
      <div><strong>{meeting?'能否通过':'到场过半'}</strong>
        <span>{present===0?'暂时无人到场':(meeting?'到会 ':'到场 ')+present+' 人，至少 '+needed+' 票'}</span>
        {meeting&&!valid ? <b>暂不判断</b> : <b data-met={enough}>{enough?'通过':'未通过'}</b>}
      </div>
    </div>
    <p className="result" data-met={meeting?valid&&enough:enough} role="status" aria-atomic="true">{meeting?meetingResult:classResult}</p>
    <p className="civic-note">{meeting
      ? '依据中国内地 2026 年起施行的《城市居民委员会组织法》第二十九条。只检验居民代表会议的人数条件，假设事项、授权和其他程序均符合规定。列席者不计入人数。'
      : '这是班级模拟，每人最多一票。到场但没投赞成票的人也计入到场人数。活动前应先商量好用哪条规则。'}</p>
  </div>
}

export function ClassVote(){return <VoteLab meeting={false}/>}
export function MeetingVote(){return <VoteLab meeting/>}

export const activities = {
  'politics-vote': ClassVote,
  'politics-threshold': MeetingVote,
  'politics-deliberate': MeetingVote,
}
