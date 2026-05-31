import { useState } from 'react'
import { useStore } from '../lib/store'
import { supabase } from '../lib/supabase'

export default function Facturacion() {
  const [oc, setOc] = useState('')
  const [file, setFile] = useState('pdf')
  const [monto, setMonto] = useState(9200)
  const [result, setResult] = useState(null)
  const logEvent = useStore(s => s.logEvent)
  const escalate = useStore(s => s.escalate)
  const incAuto = useStore(s => s.incAuto)
  const proveedor = useStore(s => s.proveedor)

  function pickOc(val) {
    setOc(val)
    setResult(null)
  }

  async function upload() {
    if (file !== 'pdf') {
      setResult({ type: 'red', icon: '📄', msg: `<b>Formato no permitido.</b> El portal solo acepta facturas en <b>PDF</b>. Subiste un archivo ${file.toUpperCase()}, por eso el sistema lo rechaza. Convertí o generá la factura en PDF y volvé a cargarla.`, ref: 'SOP-05 · Caso 2' })
      logEvent('ok', 'Factura rechazada por formato', 'MaxiBot explicó que solo se aceptan PDF. Resuelto sin soporte humano.')
      return
    }
    if (monto !== 9000) {
      setResult({ type: 'warn', icon: '⚠️', msg: `<b>Factura observada.</b> El monto facturado (Bs ${Number(monto).toLocaleString('es-BO')}) no coincide con la OC #4500098 (Bs 9.000). Revisá montos, precios y productos contra la OC, corregí y volvé a cargar.`, ref: 'SOP-05 · Caso 3' })
      logEvent('ok', 'Factura observada — inconsistencia con OC', 'MaxiBot identificó la diferencia de montos y guió la corrección.')
      return
    }
    setResult({ type: 'green', icon: '🎉', msg: `<b>Factura cargada correctamente</b> contra la OC #4500098. Coincide en formato y montos. Sin observaciones.` })
    incAuto()
    logEvent('ok', 'Factura cargada con éxito', 'Carga válida en PDF, coherente con la OC. Proceso completado en autoservicio.')

    if (proveedor) {
      await supabase.from('facturas').insert({
        proveedor_codigo: proveedor.codigo,
        oc_numero: '4500098',
        monto,
        estado: 'Aceptada',
      })
    }
  }

  async function pedirHabilitacion() {
    await escalate('Habilitar la OC #4500123 para facturación', 'Facturación')
    logEvent('ok', 'Consulta de facturación resuelta', 'Se explicó que la OC #4500123 no está habilitada por Facturación.')
  }

  return (
    <div className="rise">
      <div className="phead">
        <div>
          <h1>Facturación</h1>
          <p>Cargá tu factura contra una Orden de Compra. El portal solo acepta <b>PDF</b> y valida la factura contra la OC. Si algo no cuadra, MaxiBot te dice exactamente qué corregir.</p>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <div className="h"><h3>Seleccioná la Orden de Compra</h3></div>
        <div className="b">
          <div className="field">
            <label>Orden de Compra</label>
            <select value={oc} onChange={e => pickOc(e.target.value)}>
              <option value="">— Elegí una OC —</option>
              <option value="4500098">OC #4500098 · habilitada para facturación ✓</option>
              <option value="4500123">OC #4500123 · NO habilitada aún ✗</option>
            </select>
          </div>

          {oc === '4500123' && (
            <>
              <div className="alert warn">
                <div className="i">🚫</div>
                <div><b>Esta OC todavía no está habilitada para facturación.</b> No es un error del sistema: el botón de factura solo aparece cuando el área de <b>Facturación</b> autoriza la recepción. Por eso "no aparece el botón".<span className="ref-badge">SOP-05 · Caso 1</span></div>
              </div>
              <button className="btn ghost" onClick={pedirHabilitacion}>🙋 Pedir habilitación a Facturación</button>
            </>
          )}
        </div>
      </div>

      {oc === '4500098' && (
        <div className="card">
          <div className="h"><h3>Cargar factura · OC #4500098</h3></div>
          <div className="b">
            <div className="field">
              <label>Archivo de factura</label>
              <select value={file} onChange={e => setFile(e.target.value)}>
                <option value="pdf">factura_4500098.pdf (PDF ✓)</option>
                <option value="jpg">factura_foto.jpg (imagen)</option>
                <option value="xlsx">factura.xlsx (Excel)</option>
              </select>
            </div>
            <div className="field">
              <label>Monto facturado (Bs)</label>
              <input type="number" value={monto} onChange={e => setMonto(+e.target.value)} />
            </div>
            <div className="alert navy" style={{ margin: '4px 0 14px' }}>
              <div className="i">ℹ️</div>
              <div>La OC #4500098 registra un monto de <b>Bs 9.000</b>. La factura debe coincidir en montos, precios y productos, o el sistema la marca como <b>observada</b>.</div>
            </div>
            <button className="btn" onClick={upload}>⬆ Cargar factura</button>

            {result && (
              <div className={`alert ${result.type}`} style={{ marginTop: 16 }}>
                <div className="i">{result.icon}</div>
                <div>
                  <span dangerouslySetInnerHTML={{ __html: result.msg }} />
                  {result.ref && <span className="ref-badge">{result.ref}</span>}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
