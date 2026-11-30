'use client'
import {useEffect,useRef} from 'react'

export default function PixelEdge({end=false}:{end?:boolean}) {
  const ref=useRef<HTMLDivElement>(null)
  useEffect(()=>{
    const el=ref.current
    if(!el)return
    const media=window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame=0
    const clamp=(n:number)=>Math.max(0,Math.min(1,n))
    const order=[3,0,6,2,7,4,1,5]
    const draw=()=>{
      frame=0
      const y=el.getBoundingClientRect().top
      const vh=window.innerHeight
      const p=media.matches?0:clamp(end?(y-vh*.18)/(vh*.55):(vh*.80-y)/(vh*.55))
      Array.from(el.children).forEach((child,i)=>{
        const phase=clamp(p*1.55-order[i]*.075)
        const stepped=Math.round(phase*5)/5
        ;(child as HTMLElement).style.setProperty('--pixel-scale',String(stepped))
      })
    }
    const schedule=()=>{if(!frame)frame=requestAnimationFrame(draw)}
    draw()
    window.addEventListener('scroll',schedule,{passive:true})
    window.addEventListener('resize',schedule)
    media.addEventListener('change',schedule)
    return ()=>{cancelAnimationFrame(frame);window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);media.removeEventListener('change',schedule)}
  },[end])
  return <div ref={ref} className={'pitch-pixel-edge pixel-scroll'+(end?' pitch-pixel-end':'')} aria-hidden="true">{Array.from({length:8},(_,i)=><span key={i}/>)}</div>
}
