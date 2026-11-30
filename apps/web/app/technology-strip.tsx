const technologies=[
  ['Next.js','nextdotjs'],['React','react'],['TypeScript','typescript'],['Neon','neon'],
  ['PostgreSQL','postgresql'],['Better Auth','betterauth'],['Vercel','vercel']
]

export default function TechnologyStrip() {
  return <section className="landing-stack" aria-labelledby="stack-title">
    <div className="stack-heading"><h2 id="stack-title">Teknologi yang digunakan</h2></div>
    <div className="stack-window">
      <div className="stack-track">
        {Array.from({length:6},(_,copy)=><ul className="stack-group" key={copy} aria-hidden={copy!==0||undefined}>
          {technologies.map(([name,icon])=><li key={name}><img src={'/stack/'+icon+'.svg'} alt="" width={24} height={24}/><span>{name}</span></li>)}
        </ul>)}
      </div>
    </div>
  </section>
}
