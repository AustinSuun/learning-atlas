import {useState,type ComponentType} from 'react'
import { RotateCcw, SlidersHorizontal } from 'lucide-react'
import {Fraction,Linear, Fit,Descent,Tangent} from './labs/Math'
import {Tokens, PowerBank, BreakEven, Stop, Mix, Chain, Moment, Palette} from './labs/Applied'
import {ClassVote,MeetingVote} from './labs/Civics'
import {PaceSplits,CardScreening} from './labs/Health'
import {EvidenceLab,VerdictLab,ChronologyLab,CenturyLab} from './labs/History'
import {CountLab,AddLab,PlaceValueLab,CarryLab} from './labs/Primary'
import './labs/labs.css'

const experiments:Record<string,ComponentType>={
  'math-fraction':Fraction,'math-derivative':Tangent,'math-descent':Descent,'math-linear':Linear,
  'cs-linear-fit':Fit,'cs-next-token':Tokens,'economics-break-even':BreakEven,
  'physics-battery':PowerBank,'physics-stopping':Stop,'chemistry-concentration':Mix,
  'biology-efficiency':Chain,'engineering-moment':Moment,'arts-contrast':Palette,
  'arts-scheme':Palette,'design-contrast':Palette,
  'politics-vote':ClassVote,'politics-threshold':MeetingVote,'politics-deliberate':MeetingVote,
  'history-corroborate':EvidenceLab,'history-verdict':VerdictLab,'history-era':ChronologyLab,'history-century':CenturyLab,
  'sports-pace':PaceSplits,'sports-split':PaceSplits,'medicine-screen':CardScreening,
  'math-count':CountLab,'math-add':AddLab,'math-place-value':PlaceValueLab,'math-carry':CarryLab,
}
export function Lab({id}:{id:string}){
  const [version,set]=useState(0)
  const Experiment=experiments[id]
  return Experiment?<section className="lab" aria-label="动手试一试">
    <div className="flex">
      <h2><SlidersHorizontal size={17}/>动手试一试</h2>
      <button className="plain-link" onClick={()=>set(v=>v+1)}><RotateCcw size={13}/>重置</button>
    </div>
    <Experiment key={version}/>
  </section>:null
}
