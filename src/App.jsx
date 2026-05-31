import { useState } from 'react'
import { useStore } from './lib/store'
import Login from './components/Login'
import Sidebar from './components/Sidebar'
import MaxiBot from './components/MaxiBot'
import Inicio from './views/Inicio'
import Avd from './views/Avd'
import Facturacion from './views/Facturacion'
import Productos from './views/Productos'
import Accesos from './views/Accesos'
import CentroAyuda from './views/CentroAyuda'
import MisTickets from './views/MisTickets'

const TITLES = { inicio:'Inicio', avd:'Avisos de Despacho', fact:'Facturación', prod:'Catálogo / Productos', acc:'Accesos y Credenciales', kb:'Centro de Ayuda', traza:'Mis Tickets' }

export default function App() {
  const authed = useStore(s => s.authed)
  const screen = useStore(s => s.screen)
  const proveedor = useStore(s => s.proveedor)

  const [chatOpen, setChatOpen] = useState(false)
  const [chatInitMsg, setChatInitMsg] = useState(null)

  function openChat(msg) {
    setChatInitMsg(msg || null)
    setChatOpen(true)
  }

  const views = { inicio: Inicio, avd: Avd, fact: Facturacion, prod: Productos, acc: Accesos, kb: CentroAyuda, traza: MisTickets }
  const View = views[screen] || Inicio

  if (!authed) {
    return (
      <>
        <Login onOpenChat={openChat} />
        {chatOpen
          ? <MaxiBot isOpen screen="login" initialMsg={chatInitMsg} onClose={() => setChatOpen(false)} />
          : <button className="fab" onClick={() => openChat()}>💬<div className="dot" /></button>
        }
      </>
    )
  }

  return (
    <>
      <div className="app">
        <div className="brand">
          <div className="logobadge">
            <img src="/hipermaxi-logo.png" alt="Hipermaxi" style={{ height: 30, display: 'block' }} />
          </div>
          <div className="brand-txt"><b>Portal de</b><small>Proveedores</small></div>
        </div>

        <div className="top">
          <div className="crumb">Portal › <b>{TITLES[screen]}</b></div>
          <div className="who">
            <div className="meta">
              <b>{proveedor?.nombre}</b>
              <small>Cód. {proveedor?.codigo} · NIT {proveedor?.nit} · Activo</small>
            </div>
            <div className="av">{proveedor?.nombre?.slice(0,2).toUpperCase()}</div>
          </div>
        </div>

        <Sidebar onOpenChat={openChat} />

        <main className="main">
          <View onOpenChat={openChat} />
        </main>
      </div>

      {chatOpen
        ? <MaxiBot isOpen screen={screen} initialMsg={chatInitMsg} onClose={() => { setChatOpen(false); setChatInitMsg(null) }} />
        : <button className="fab" onClick={() => openChat()}>💬<div className="dot" /></button>
      }
    </>
  )
}
