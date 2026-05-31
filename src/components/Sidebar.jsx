import { useStore } from '../lib/store'

const NAV = [
  { id: 'inicio', icon: '▦', label: 'Inicio', section: 'op' },
  { id: 'avd', icon: '🚚', label: 'Avisos de Despacho', section: 'op', badge: true },
  { id: 'fact', icon: '🧾', label: 'Facturación', section: 'op' },
  { id: 'prod', icon: '📦', label: 'Catálogo / Productos', section: 'op' },
  { id: 'acc', icon: '🔑', label: 'Accesos y Credenciales', section: 'op' },
  { id: 'kb', icon: '📚', label: 'Centro de Ayuda', section: 'sup' },
  { id: 'traza', icon: '🎫', label: 'Mis Tickets', section: 'sup' },
]

export default function Sidebar({ onOpenChat }) {
  const screen = useStore(s => s.screen)
  const tickets = useStore(s => s.tickets)
  const go = useStore(s => s.go)

  const avdPending = 2

  return (
    <nav className="nav">
      <div className="lbl">Operación</div>
      {NAV.filter(n => n.section === 'op').map(n => (
        <a key={n.id} className={screen === n.id ? 'on' : ''} onClick={() => go(n.id)}>
          <span className="ic">{n.icon}</span>
          {n.label}
          {n.id === 'avd' && avdPending > 0 && <span className="badge">{avdPending}</span>}
          {n.id === 'traza' && tickets.length > 0 && <span className="badge">{tickets.length}</span>}
        </a>
      ))}

      <div className="lbl">Soporte autoservicio</div>
      {NAV.filter(n => n.section === 'sup').map(n => (
        <a key={n.id} className={screen === n.id ? 'on' : ''} onClick={() => go(n.id)}>
          <span className="ic">{n.icon}</span>
          {n.label}
        </a>
      ))}

      <div className="spacer" />

      <div className="help-box">
        <b>MaxiBot está en línea</b>
        Resuelve dudas de despacho, facturación, productos y accesos. Si hace falta, deriva tu caso al área correcta — sin WhatsApp.
        <button onClick={() => onOpenChat()}>💬 Abrir asistente</button>
      </div>
    </nav>
  )
}
