import {useEffect,useRef,useState} from 'react'
import {Square,Volume2} from 'lucide-react'

// 只使用浏览器报告为本机的普通话语音。没有离线语音时仍可照常阅读、作答。
function mandarin(){
  if(!window.speechSynthesis||typeof SpeechSynthesisUtterance==='undefined')return
  return window.speechSynthesis.getVoices().find(v=>v.localService&&/^zh[-_]((Hans[-_])?CN|Hans)$/i.test(v.lang))
}
let halt:(()=>void)|undefined
export function Speak({text,label}:{text:string,label:string}){
  const [voice,choose]=useState(mandarin)
  const [playing,show]=useState(false)
  const [failed,warn]=useState(false)
  const owned=useRef<()=>void>(undefined)
  useEffect(()=>{
    if(!window.speechSynthesis)return
    const voices=()=>choose(mandarin())
    voices()
    speechSynthesis.addEventListener('voiceschanged',voices)
    return ()=>speechSynthesis.removeEventListener('voiceschanged',voices)
  },[])
  useEffect(()=>{
    warn(false)
    return ()=>owned.current?.()
  },[text])
  if(!voice||/[$\x60]/.test(text)||text.length>750)return null
  function play(){
    halt?.()
    if(playing)return
    const lines=text.replace(/([？。！])。/g,'$1').replace(/－/g,'减').replace(/＋/g,'加').replace(/＝/g,'等于').replace(/×/g,'乘以').replace(/÷/g,'除以')
      .match(/[^。！？\n]{1,120}[。！？]?/g)??[]
    const finish=()=>{
      if(halt===stop)halt=undefined
      owned.current=undefined
      show(false)
    }
    const stop=()=>{finish();speechSynthesis.cancel()}
    function speak(){
      if(owned.current!==stop)return
      const sentence=lines.shift()
      if(!sentence){finish();return}
      const message=new SpeechSynthesisUtterance(sentence)
      message.lang=voice!.lang
      message.voice=voice!
      message.rate=.91
      message.onend=speak
      message.onerror=()=>{
        if(owned.current!==stop)return
        finish()
        warn(true)
      }
      speechSynthesis.speak(message)
    }
    owned.current=halt=stop
    warn(false)
    show(true)
    speak()
  }
  return <button type="button" className="plain-link speak" onClick={play} aria-pressed={playing}>
    {playing?<Square size={14} fill="currentColor"/>:<Volume2 size={17}/>}
    {playing?'停止朗读':failed?'朗读失败，重试':label}
  </button>
}
