import { useStore } from '../lib/store'

export default function Inicio({ onOpenChat }) {
  const go = useStore(s => s.go)
  const stats = useStore(s => s.stats)
  const tickets = useStore(s => s.tickets)
  const ordenes = useStore(s => s.ordenes)

  const tot = stats.auto + stats.esc
  const pct = tot ? Math.round(stats.auto / tot * 100) + '%' : '86%'

  return (
    <div className="rise">
      <div className="phead">
        <div>
          <h1>Hola, La Pampa 👋</h1>
          <p>Tu centro único de operación con Hipermaxi. Acá gestionás despachos, facturas, productos y accesos, y resolvés dudas al instante — sin esperar a WhatsApp ni al equipo de soporte.</p>
        </div>
        <button className="btn" onClick={() => go('avd')}>🚚 Registrar Aviso de Despacho</button>
      </div>

      <div className="kpis">
        <div className="kpi"><div className="bar" /><div className="t">OC pendientes de AVD</div><div className="v">2</div><div className="s warn">cita esta semana</div></div>
        <div className="kpi"><div className="bar" /><div className="t">Estado de credenciales</div><div className="v" style={{ fontSize: 22 }}>Activas</div><div className="s up">HUB verificado</div></div>
        <div className="kpi hl"><div className="bar" /><div className="t">Resuelto sin soporte humano</div><div className="v">{pct}</div><div className="s up">objetivo del reto</div></div>
        <div className="kpi"><div className="bar" /><div className="t">Tickets abiertos</div><div className="v">{tickets.length}</div><div className="s up">trazables</div></div>
      </div>

      <div className="grid2">
        <div className="card">
          <div className="h"><h3>Órdenes de Compra activas</h3><span className="sub">Listas para despachar</span></div>
          <div className="b" style={{ paddingTop: 6 }}>
            {ordenes.map((oc, i) => (
              <div key={oc.id} className="row">
                <div className={`ico ${['o','n','g'][i]}`}>📋</div>
                <div className="tx">
                  <b>OC #{oc.id} · {oc.destino}</b>
                  <small>{oc.estado === 'Recibida' ? 'habilitada para facturación' : `${oc.items} ítems · cita ${oc.cita}`}</small>
                </div>
                <span className={`pill ${oc.estado === 'Recibida' ? 'g' : 'a'}`}>{oc.estado}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="h"><h3>Accesos rápidos</h3></div>
          <div className="b" style={{ paddingTop: 8 }}>
            {[
              { icon: '🧾', title: 'Cargar una factura', sub: 'solo PDF · contra una OC habilitada', screen: 'fact' },
              { icon: '📦', title: 'Registrar un producto', sub: 'catálogo electrónico', screen: 'prod' },
              { icon: '🔑', title: 'Solicitar / reenviar credenciales', sub: 'al Encargado HUB', screen: 'acc' },
              { icon: '📚', title: 'Centro de ayuda', sub: 'guías, procedimientos y casos frecuentes', screen: 'kb' },
            ].map(item => (
              <div key={item.screen} className="row" style={{ cursor: 'pointer' }} onClick={() => go(item.screen)}>
                <div className="ico o">{item.icon}</div>
                <div className="tx"><b>{item.title}</b><small>{item.sub}</small></div>
                <span style={{ color: 'var(--faint)' }}>›</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="alert navy" style={{ marginTop: 18 }}>
        <div className="i">💡</div>
        <div>Antes, todo esto se resolvía por WhatsApp (+591 78401543), llamadas y correo a <b>soportehub@hipermaxi.com</b>. Este portal centraliza la atención en un solo lugar <b>trazable</b>: MaxiBot te guía, y si algo necesita una persona, genera un ticket al área correcta.</div>
      </div>
    </div>
  )
}
