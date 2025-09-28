import { useState } from 'react'
export default function Process(){
  const [mode, setMode] = useState('simple')
  const simple = new URL('../assets/flow_simple.svg', import.meta.url).href
  const detailed = new URL('../assets/flow_detailed.svg', import.meta.url).href
  return (
    <div className="section">
      <h1>Processus FAGNI</h1>
      <p style={{color:'var(--muted)'}}>Visualisez le parcours client et les statuts internes.</p>
      <div style={{display:'flex',gap:8,margin:'12px 0'}}>
        <button className={"btn"+(mode==='simple'?' cta':'')} onClick={()=>setMode('simple')}>Simple (3 étapes)</button>
        <button className={"btn"+(mode==='detail'?' cta':'')} onClick={()=>setMode('detail')}>Détaillé (7 statuts)</button>
      </div>
      <div>
        {mode==='simple'
          ? <img src={simple} alt="Flux simple FAGNI" style={{width:'100%',maxWidth:980,border:'1px solid var(--border)',borderRadius:12}} />
          : <img src={detailed} alt="Flux détaillé FAGNI" style={{width:'100%',maxWidth:1180,border:'1px solid var(--border)',borderRadius:12}} />
        }
      </div>
    </div>
  )
}