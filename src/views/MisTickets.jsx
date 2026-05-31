import { useStore } from '../lib/store'

export default function MisTickets() {
  const log = useStore(s => s.log)
  const tickets = useStore(s => s.tickets)
  const stats = useStore(s => s.stats)

  const tot = stats.auto + stats.esc
  const pct = tot ? Math.round(stats.auto / tot * 100) + '%' : '—'

  function fmt(d) {
    return d.toLocaleTimeString('es-BO', { hour: '2-digit', minute: '2-digit' })
  }

  return (
    <div className="rise">
      <div className="phead">
        <div>
          <h1>Mis Tickets · Trazabilidad</h1>
          <p>Cada interacción y solicitud queda registrada con su área y estado (modelo ITIL 4: Registrado → Aprobación → Cumplimiento → Cerrado), reemplazando los canales informales.</p>
        </div>
      </div>

      <div className="kpis">
        <div className="kpi"><div className="bar" /><div className="t">Interacciones</div><div className="v">{stats.int}</div><div className="s up">esta sesión</div></div>
        <div className="kpi hl"><div className="bar" /><div className="t">Resuelto por el asistente</div><div className="v">{stats.auto}</div><div className="s up">sin equipo humano</div></div>
        <div className="kpi"><div className="bar" /><div className="t">Derivados con contexto</div><div className="v">{stats.esc}</div><div className="s warn">al área correcta</div></div>
        <div className="kpi"><div className="bar" /><div className="t">% autoservicio</div><div className="v">{pct}</div><div className="s up">reducción de soporte manual</div></div>
      </div>

      <div className="grid2">
        <div className="card">
          <div className="h"><h3>Historial de actividad</h3></div>
          <div className="b">
            {log.length === 0
              ? <div className="empty"><div className="big">🔎</div>Sin actividad aún. Probá registrar un AVD, cargar una factura o preguntarle algo a MaxiBot.</div>
              : <div className="timeline">
                  {log.map(e => (
                    <div key={e.id} className={`tl ${e.type}`}>
                      <time>{fmt(e.t)}</time>
                      <b>{e.title}</b>
                      <p>{e.desc}</p>
                    </div>
                  ))}
                </div>
            }
          </div>
        </div>

        <div className="card">
          <div className="h"><h3>Tickets derivados</h3><span className="sub">GLPI · ITIL 4</span></div>
          <div className="b">
            {tickets.length === 0
              ? <div className="empty"><div className="big">🎫</div>Sin casos derivados. La mayoría se resuelve solo.</div>
              : tickets.map(tk => (
                  <div key={tk.id} className="row">
                    <div className="ico a">🎫</div>
                    <div className="tx">
                      <b>{tk.id} · {tk.area}</b>
                      <small>{tk.asunto}</small>
                    </div>
                    <span className="pill a">{tk.estado.split('·')[1]?.trim() || tk.estado}</span>
                  </div>
                ))
            }
          </div>
        </div>
      </div>
    </div>
  )
}
