import courier from '../assets/courier.svg'
export default function Home(){
  return (<>
    <section className="hero">
      <div className="wrap">
        <div>
          <h1>On s’occupe de vos vêtements et de vos chaussures</h1>
          <p>Blanchisserie, retouches & cordonnerie avec collecte et livraison. Standard 48h • Express 24h.</p>
          <p><a className="btn cta" href={import.meta.env.VITE_FORM_URL} target="_blank" rel="noreferrer">Commander</a></p>
        </div>
        <img src={courier} alt="Livreur" style={{maxWidth:420,justifySelf:'end'}} />
      </div>
    </section>

    <section id="services" className="section">
      <h2>Nos services</h2>
      <div className="grid">
        <div className="card"><h3>Blanchisserie</h3><p>Chemises, pantalons, linge de lit…</p></div>
        <div className="card"><h3>Retouches</h3><p>Ourlets, reprises, ajustements, zips.</p></div>
        <div className="card"><h3>Cordonnerie</h3><p>Semelles, talons, teinture cuir.</p></div>
      </div>
    </section>

    <section className="section alt">
      <h2>Comment ça marche ?</h2>
      <div className="grid">
        <div className="card"><h3>1. Je commande</h3><p>En ligne ou par WhatsApp, en 1 minute.</p></div>
        <div className="card"><h3>2. On collecte</h3><p>Un livreur passe à l’heure choisie.</p></div>
        <div className="card"><h3>3. On traite & on livre</h3><p>Vos articles reviennent propres et soignés.</p></div>
      </div>
      <p style={{marginTop:'16px'}}><a className="btn" href="/process">Voir le détail du processus</a></p>
    </section>
  </>)
}