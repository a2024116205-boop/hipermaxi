import { useState } from 'react'
import { useStore } from '../lib/store'
import { supabase } from '../lib/supabase'

const OC = {
  numero: '4500123', destino: 'CD Santa Cruz', cita: '02/06/2026 · 08:00–12:00',
  lineas: [
    { sku: '7501234', desc: 'Leche entera 1L', pedido: 100, precio: 60 },
    { sku: '7507890', desc: 'Yogurt frutilla 150g', pedido: 80, precio: 45 },
    { sku: '7503456', desc: 'Queso fresco 500g', pedido: 50, precio: 120 },
  ]
}

export default function Avd() {
  const [step, setStep] = useState(1)
  const [qty, setQty] = useState(() => Object.fromEntries(OC.lineas.map(l => [l.sku, l.pedido])))
  const [issues, setIssues] = useState([])
  const [confirmedId, setConfirmedId] = useState('')
  const [confirmedTotal, setConfirmedTotal] = useState(0)
  const [showErr, setShowErr] = useState(false)
  const logEvent = useStore(s => s.logEvent)
  const incAuto = useStore(s => s.incAuto)
  const go = useStore(s => s.go)
  const proveedor = useStore(s => s.proveedor)

  function total() { return OC.lineas.reduce((a, l) => a + qty[l.sku] * l.precio, 0) }

  function getIssues() {
    const iss = []
    let t = 0, any = false
    OC.lineas.forEach(l => {
      const q = qty[l.sku]; t += q * l.precio
      if (q > 0) any = true
      if (q > l.pedido) iss.push({ t: 'Cantidad mayor a la pedida', w: `"${l.desc}"`, d: `Despachás ${q} cajas pero la OC pide ${l.pedido}. Hipermaxi no recibe excedentes sin autorización.`, f: `Reducí a ${l.pedido} o menos.` })
      if (q < 0) iss.push({ t: 'Cantidad inválida', w: `"${l.desc}"`, d: 'La cantidad no puede ser negativa.', f: 'Ingresá un número válido.' })
    })
    if (t === 0 || !any) iss.push({ t: 'Monto cero — el error #1 de los AVD', w: 'Despacho completo', d: 'Todas las cantidades están en 0, el AVD quedaría con monto Bs 0. Si confirmás así, no se podrá editar.', f: 'Cargá las cantidades reales que vas a despachar.' })
    return iss
  }

  function review() {
    const found = getIssues()
    setIssues(found)
    setStep(2)
    setShowErr(false)
    if (found.length) {
      logEvent('sys', 'Revisión de AVD antes de confirmar', `MaxiBot detectó ${found.length} problema(s) y evitó una confirmación incorrecta.`)
    } else {
      logEvent('ok', 'AVD validado por el asistente', 'Sin observaciones. Listo para confirmar sin riesgo de error.')
    }
  }

  async function confirm() {
    const id = 'A-' + Math.floor(2300 + Math.random() * 99)
    const tot = total()
    setConfirmedId(id)
    setConfirmedTotal(tot)
    setStep(3)
    incAuto()
    logEvent('ok', `AVD ${id} confirmado correctamente`, `Despacho de la OC #${OC.numero} notificado sin intervención del equipo humano.`)

    if (proveedor) {
      await supabase.from('avisos_despacho').insert({
        avd_id: id,
        proveedor_codigo: proveedor.codigo,
        oc_numero: OC.numero,
        monto_total: tot,
        estado: 'Confirmado',
        detalle: JSON.stringify(OC.lineas.map(l => ({ ...l, despachado: qty[l.sku] }))),
      })
    }
  }

  function reset() {
    setStep(1)
    setIssues([])
    setShowErr(false)
    setQty(Object.fromEntries(OC.lineas.map(l => [l.sku, l.pedido])))
  }

  return (
    <div className="rise">
      <div className="phead">
        <div>
          <h1>Aviso de Despacho (AVD)</h1>
          <p>Registrá tu despacho para la <b>OC #{OC.numero}</b>. MaxiBot revisa las cantidades <b>antes</b> de confirmar — porque una vez confirmado, el sistema bloquea toda edición.</p>
        </div>
      </div>

      <div className="alert warn">
        <div className="i">⚠️</div>
        <div><b>La confirmación es irreversible.</b> Al confirmar un AVD el sistema bloquea cualquier modificación: no se pueden cambiar cantidades ni corregir datos. Por eso validamos todo antes.<span className="ref-badge">SOP-06 · Asistencia en AVD</span></div>
      </div>

      <div className="steps">
        {[['Registrar','Cantidades a despachar'],['Revisión IA','Antes de confirmar'],['Confirmar','Queda bloqueado']].map(([t,s],i) => (
          <div key={i} className={`step ${step === i+1 ? 'on' : step > i+1 ? 'done' : ''}`}>
            <div className="n">{step > i+1 ? '✓' : i+1}</div>
            <div><b>{t}</b><small>{s}</small></div>
          </div>
        ))}
      </div>

      {/* Step 1 */}
      {step === 1 && !showErr && (
        <div className="card" style={{ marginBottom: 16 }}>
          <div className="h"><h3>OC #{OC.numero} · {OC.destino}</h3><span className="sub">Cita: {OC.cita}</span></div>
          <div className="b" style={{ overflowX: 'auto' }}>
            <table className="t">
              <thead><tr><th>SKU</th><th>Producto</th><th>Pedido (OC)</th><th>A despachar</th><th>Monto</th></tr></thead>
              <tbody>
                {OC.lineas.map(l => (
                  <tr key={l.sku}>
                    <td>{l.sku}</td><td>{l.desc}</td><td>{l.pedido} caja</td>
                    <td><input type="number" value={qty[l.sku]} min="0" onChange={e => setQty(q => ({ ...q, [l.sku]: +e.target.value }))} /></td>
                    <td className="tot">Bs {(qty[l.sku] * l.precio).toLocaleString('es-BO')}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot><tr><td colSpan={4}>Monto total del despacho</td><td className="tot">Bs {total().toLocaleString('es-BO')}</td></tr></tfoot>
            </table>
            <div style={{ display: 'flex', gap: 10, marginTop: 16, flexWrap: 'wrap' }}>
              <button className="btn" onClick={review}>🔍 Revisar antes de confirmar</button>
              <button className="btn ghost" onClick={() => setShowErr(true)}>👁 Ver caso: AVD ya confirmado con error</button>
            </div>
          </div>
        </div>
      )}

      {/* Error scenario */}
      {step === 1 && showErr && (
        <div>
          <div className="alert red"><div className="i">🔒</div><div><b>Este AVD ya está confirmado y tiene monto Bs 0.</b> El sistema bloquea la edición y <b>ni siquiera Soporte puede modificarlo</b>. Este es exactamente el caso que se evita validando antes de confirmar.<span className="ref-badge">SOP-06 · AVD confirmado / monto cero</span></div></div>
          <div className="card" style={{ marginBottom: 16 }}>
            <div className="h"><h3>AVD #A-1180 · OC #4500119</h3><span className="pill r">Confirmado · Bloqueado</span></div>
            <div className="b">
              <table className="t"><thead><tr><th>SKU</th><th>Producto</th><th>Cant.</th><th>Monto</th></tr></thead>
                <tbody><tr><td>7501234</td><td>Leche entera 1L</td><td>0</td><td className="tot">Bs 0</td></tr>
                <tr><td>7507890</td><td>Yogurt frutilla 150g</td><td>0</td><td className="tot">Bs 0</td></tr></tbody>
                <tfoot><tr><td colSpan={3}>Monto total del despacho</td><td className="tot" style={{ color: 'var(--red)' }}>Bs 0</td></tr></tfoot>
              </table>
            </div>
          </div>
          <div className="alert navy"><div className="i">🧭</div><div>La acción correcta es <b>derivar el caso a tu comprador asignado</b> del Área de Compras, que evaluará la situación. MaxiBot lo hace por vos, con todo el contexto.</div></div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button className="btn ghost" onClick={() => setShowErr(false)}>← Volver</button>
          </div>
        </div>
      )}

      {/* Step 2 */}
      {step === 2 && (
        <div>
          {issues.length > 0
            ? <>
                <div className="alert red"><div className="i">⛔</div><div><b>{issues.length} problema(s) que bloquearían tu despacho.</b> Si confirmabas así, el AVD quedaba mal y sin posibilidad de corregir. Arreglalo ahora.</div></div>
                {issues.map((x, i) => (
                  <div key={i} className="card" style={{ marginBottom: 10, borderLeft: '4px solid var(--red)' }}>
                    <div className="b" style={{ padding: '13px 15px' }}>
                      <div style={{ display: 'flex', gap: 9, alignItems: 'center', marginBottom: 4 }}>
                        <span className="pill r">Error</span>
                        <b style={{ fontSize: 13.5 }}>{x.t}</b>
                        <span className="tag" style={{ fontSize: 11 }}>{x.w}</span>
                      </div>
                      <div style={{ fontSize: 13 }}>{x.d}</div>
                      <div style={{ fontSize: 12.5, color: 'var(--navy)', background: 'var(--navy-soft)', padding: '8px 11px', borderRadius: 8, marginTop: 8 }}>💡 {x.f}</div>
                    </div>
                  </div>
                ))}
              </>
            : <>
                <div className="alert green"><div className="i">✅</div><div><b>Todo correcto.</b> Cantidades coherentes con la OC #{OC.numero} y monto mayor a cero. Podés confirmar con seguridad.</div></div>
                <div className="alert warn"><div className="i">⚠️</div><div>Recordá: <b>al confirmar, el AVD queda bloqueado</b> y no se puede editar. Confirmá solo si los datos son definitivos.<span className="ref-badge">SOP-06</span></div></div>
              </>
          }
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button className="btn ghost" onClick={() => setStep(1)}>← Corregir cantidades</button>
            <button className="btn navy" onClick={confirm} disabled={issues.length > 0}>✓ Confirmar AVD (irreversible)</button>
          </div>
        </div>
      )}

      {/* Step 3 */}
      {step === 3 && (
        <div>
          <div className="alert green"><div className="i">🎉</div><div><b>AVD confirmado y registrado.</b> {confirmedId} · OC #{OC.numero} · monto Bs {confirmedTotal.toLocaleString('es-BO')}. Quedó notificado a Hipermaxi y bloqueado para edición — pero como lo validaste antes, está correcto. Sin llamadas, sin WhatsApp.</div></div>
          <div className="card"><div className="b" style={{ textAlign: 'center', padding: 26 }}>
            <button className="btn ghost" style={{ marginRight: 10 }} onClick={reset}>Registrar otro AVD</button>
            <button className="btn navy" onClick={() => go('traza')}>Ver en mis tickets</button>
          </div></div>
        </div>
      )}
    </div>
  )
}
