'use client'

import {useEffect} from 'react'

export default function Reveal() {
  useEffect(()=>{
    const root=document.querySelector<HTMLElement>('.landing-pitch')
    if(!root||!('IntersectionObserver' in window))return
    const media=window.matchMedia('(prefers-reduced-motion: reduce)')
    if(media.matches)return
    const selector='[data-reveal], .landing-copy > *, .pitch-cover, .pitch-cover li, .landing-stack, .landing-section h2, .landing-section h3, .landing-section p, .landing-section .pitch-index, .landing-section .landing-actions, .access-art, .pitch-footer-intro h2, .pitch-footer-intro p, .pitch-footer-intro .pitch-index, .pitch-footer-grid > *, .footer-meta'
    const nodes=Array.from(root.querySelectorAll<HTMLElement>(selector))
    nodes.forEach(node=>{
      node.setAttribute('data-reveal','')
      const siblings=node.parentElement?Array.from(node.parentElement.children):[]
      node.style.setProperty('--enter-delay',Math.min(siblings.indexOf(node),4)*75+'ms')
    })
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries){
        if(!entry.isIntersecting)continue
        entry.target.classList.add('revealed')
        observer.unobserve(entry.target)
      }
    },{threshold:0.01,rootMargin:'0px 0px -12px 0px'})
    nodes.forEach(node=>observer.observe(node))
    root.classList.add('motion-ready')
    const reduce=()=>{if(media.matches){root.classList.remove('motion-ready');observer.disconnect()}}
    media.addEventListener('change',reduce)
    let frame=0
    const story=root.querySelector<HTMLElement>('.landing-benefits')
    const update=()=>{
      frame=0
      if(!story||media.matches)return
      const r=story.getBoundingClientRect()
      const p=Math.max(0,Math.min(1,(window.innerHeight-r.top)/(window.innerHeight+r.height)))
      story.style.setProperty('--story-progress',String(p))
    }
    const schedule=()=>{if(!frame)frame=requestAnimationFrame(update)}
    update()
    window.addEventListener('scroll',schedule,{passive:true})
    window.addEventListener('resize',schedule)
    return ()=>{observer.disconnect();root.classList.remove('motion-ready');media.removeEventListener('change',reduce);cancelAnimationFrame(frame);window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule)}
  },[])
  return null
}
