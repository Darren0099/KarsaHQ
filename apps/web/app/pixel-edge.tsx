export default function PixelEdge({end=false}:{end?:boolean}) {
  const heights=[65,100,40,80,55,95,35,75]
  return <div className={'pitch-pixel-edge pixel-classic'+(end?' pitch-pixel-end':'')} aria-hidden="true" data-reveal>{heights.map((height,i)=><span key={i} style={{height:height+'%',animationDelay:((i*3)%8)*55+'ms'}}/>)}</div>
}
