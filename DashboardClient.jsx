export default function DashboardClient({ api }){
  return (<div className='section'><h1>Mes commandes</h1><p>Historique & suivi en temps réel (connecter à {api}/api/orders/me).</p></div>)
}