export default function B2B(){
  return (<div className="section">
    <h1>Solutions B2B</h1>
    <p>EPI & industrie, Hôtellerie & Restauration, Salles de sport.</p>
    <ul>
      <li>Collecte planifiée • SLA</li>
      <li>Traçabilité • Qualité</li>
      <li>Reporting mensuel</li>
    </ul>
    <p><a className="btn" href={import.meta.env.VITE_FORM_URL} target="_blank" rel="noreferrer">Demander un RDV</a></p>
  </div>)
}