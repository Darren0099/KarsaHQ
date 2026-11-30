'use client'

import {useState} from 'react'

type Capability = {title:string;description:string}

export default function CapabilitiesList({items}:{items:Capability[]}) {
  const [active,setActive]=useState<number|null>(null)
  return <ol className="capabilities-list">{items.map(({title,description},index)=><li key={title} data-reveal>
    <button type="button" className="capability-row" data-active={active===index} aria-pressed={active===index} onClick={()=>setActive(current=>current===index?null:index)}>
      <span className="capability-number">[{String(index+1).padStart(2,'0')}]</span>
      <span className="capability-copy"><span className="capability-title">{title}</span><span className="capability-description">{description}</span></span>
    </button>
  </li>)}</ol>
}
