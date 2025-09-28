import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home.jsx'
import B2B from './pages/B2B.jsx'
import Process from './pages/Process.jsx'
import Login from './pages/Login.jsx'
import DashboardClient from './pages/DashboardClient.jsx'
import DashboardPartner from './pages/DashboardPartner.jsx'
import DashboardAdmin from './pages/DashboardAdmin.jsx'
import './style.css'
import logo from './assets/logo.svg'

function App() {
  const API = import.meta.env.VITE_API_URL || 'http://localhost:8080'
  const year = new Date().getFullYear()
  return (
    <BrowserRouter>
      <header className="top">
        <div className="brand">
          <img src={logo} alt="FAGNI" height="28" />
          <span className="tag">Blanchisserie • Retouches • Cordonnerie</span>
        </div>
        <nav>
          <Link to="/">Accueil</Link>
          <a href="#services">Services</a>
          <a href="#tarifs">Tarifs</a>
          <Link to="/b2b">B2B</Link>
          <Link to="/process">Process</Link>
          <Link to="/login">Connexion</Link>
          <a className="btn" href={import.meta.env.VITE_FORM_URL} target="_blank" rel="noreferrer">Commander</a>
        </nav>
      </header>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/b2b" element={<B2B />} />
        <Route path="/process" element={<Process />} />
        <Route path="/login" element={<Login api={API} />} />
        <Route path="/client" element={<DashboardClient api={API} />} />
        <Route path="/partenaire" element={<DashboardPartner api={API} />} />
        <Route path="/admin" element={<DashboardAdmin api={API} />} />
      </Routes>
      <footer className="foot">
        <span>© {year} FAGNI</span>
        <span><a href={"https://wa.me/"+(import.meta.env.VITE_WHATSAPP||"2250748643892")} target="_blank" rel="noreferrer">WhatsApp</a></span>
      </footer>
    </BrowserRouter>
  )
}
ReactDOM.createRoot(document.getElementById('root')).render(<App />)
