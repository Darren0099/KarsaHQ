'use client'
import {useEffect} from 'react'

export default function Reveal(){
  useEffect(()=>{
    const root=document.querySelector<HTMLElement>('.landing-pitch')
    if(!root||!('IntersectionObserver' in window))return
    const media=window.matchMedia('(prefers-reduced-motion: reduce)')
    const story=root.querySelector<HTMLElement>('.cappen-story')
    const selector='[data-reveal], .landing-copy > *, .pitch-cover, .pitch-cover li, .landing-stack, .landing-section h2, .landing-section h3, .landing-section p, .landing-section .pitch-index, .landing-section .landing-actions, .access-art, .pitch-footer-intro h2, .pitch-footer-intro p, .pitch-footer-intro .pitch-index, .pitch-footer-grid > *, .footer-meta'
    const nodes=Array.from(root.querySelectorAll<HTMLElement>(selector))
    nodes.forEach(node=>{
      node.setAttribute('data-reveal','')
      node.style.setProperty('--enter-delay',Math.min(Array.from(node.parentElement?.children||[]).indexOf(node),4)*65+'ms')
    })
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries){
        const node=entry.target
        if(entry.isIntersecting){node.classList.add('revealed')}
        else if(entry.boundingClientRect.bottom<0||entry.boundingClientRect.top>window.innerHeight){node.classList.remove('revealed')}
      }
    },{threshold:0,rootMargin:'0px'})
    let frame=0
    const clamp=(n:number)=>Math.max(0,Math.min(1,n))
    const update=()=>{
      frame=0
      if(!story)return
      const r=story.getBoundingClientRect()
      const p=clamp(-r.top/Math.max(1,r.height-window.innerHeight))
      story.style.setProperty('--story-progress',String(p))
      story.style.setProperty('--intro-opacity',String(clamp(1-p/.19)))
      story.style.setProperty('--gallery-opacity',String(Math.min(clamp((p-.12)/.12),clamp((.77-p)/.12))))
      const zoom=clamp((p-.76)/.19)
      story.style.setProperty('--workflow-opacity',String(clamp(zoom*3)))
      story.style.setProperty('--workflow-scale',String(.18+.82*(1-Math.pow(1-zoom,2))))
      story.dataset.phase=p>=.77?'workflow':p>=.19?'gallery':'intro'
    }
    const schedule=()=>{if(!frame)frame=requestAnimationFrame(update)}
    const configure=()=>{
      observer.disconnect()
      root.classList.remove('motion-ready')
      nodes.forEach(n=>n.classList.remove('revealed'))
      if(media.matches)return
      update()
      root.classList.add('motion-ready')
      nodes.forEach(n=>observer.observe(n))
    }
    configure()
    media.addEventListener('change',configure)
    window.addEventListener('scroll',schedule,{passive:true})
    window.addEventListener('resize',schedule)
    return()=>{observer.disconnect();root.classList.remove('motion-ready');cancelAnimationFrame(frame);media.removeEventListener('change',configure);window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule)}
  },[])
  return null
}
