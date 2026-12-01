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
      const rect=el.getBoundingClientRect()
      const vh=window.innerHeight
      const center=rect.top+rect.height/2
      const progress=clamp((vh-center)/(vh*.72))
      // Grow on arrival, then retract as the boundary passes the viewport.
      const envelope=Math.sin(Math.PI*progress)
      Array.from(el.children).forEach((child,i)=>{
        const amount=media.matches?0:clamp(envelope*1.65-order[i]*.085)
        ;(child as HTMLElement).style.setProperty('--pixel-scale',String(Math.round(amount*8)/8))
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
