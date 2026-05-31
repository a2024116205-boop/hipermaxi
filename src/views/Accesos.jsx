import { useState } from 'react'
import { useStore } from '../lib/store'

const TIPOS = {
  nuevo: {
    t: 'Solicitud de credenciales de acceso', code: 'SOP-SR-01',
    info: 'Para proveedores nuevos. Compras valida la relación comercial y Soporte genera usuario y contraseña, que se envían <b>únicamente al correo del Encargado HUB</b>.',
    asunto: 'Solicitud de Credenciales de Acceso al Portal Web de Proveedores',
  },
  reenvio: {
    t: 'Reenvío de credenciales', code: 'SOP-SR-03',
    info: 'Para proveedores activos que perdieron o no recibieron sus accesos. Las credenciales se reenvían <b>solo al Encargado HUB autorizado y vigente</b>. Si el Encargado HUB cambió, se requiere una Solicitud de Actualización de Encargado HUB.',
    asunto: 'Solicitud de Reenvío de Credenciales de Acceso',
  },
  codigo: {
    t: 'Activación de Código Proveedor (catálogo)', code: 'SOP-SR-02',
    info: 'Habilita tu código de catálogo en el portal. Compras valida la relación comercial y Soporte ejecuta la activación. Aplica solo a activación, no a creación de códigos nuevos.',
    asunto: 'Solicitud de Activación de Código Proveedor (Catálogo)',
  },
}

function AccForm({ tipo, onClose }) {
  const a = TIPOS[tipo]
  const [mail, setMail] = useState('')
  const [tel, setTel] = useState('')
  const [mailBad, setMailBad] = useState(false)
  const [done, setDone] = useState(false)
  const escalate = useStore(s => s.escalate)
  const proveedor = useStore(s => s.proveedor)

  async function submit() {
    if (!mail.trim()) { setMailBad(true); return }
    setMailBad(false)
    await escalate(`${a.t} — ${a.asunto}`, 'Compras → Soporte')
    setDone(true)
  }

  if (done) return (
    <div className="card" style={{ marginTop: 18 }}>
      <div className="b">
        <div className="alert green">
          <div className="i">✓</div>
          <div><b>Solicitud registrada y enviada.</b> Tu solicitud entró al flujo formal (antes era un correo suelto a soportehub@hipermaxi.com). Compras validará tus datos y Soporte {tipo === 'codigo' ? 'activará el código' : 'enviará las credenciales al Encargado HUB'}. Podés seguir el estado en <b>Mis Tickets</b>.</div>
        </div>
      </div>
    </div>
  )

  return (
    <div className="card" style={{ marginTop: 18 }}>
      <div className="h"><h3>{a.t}</h3><span className="tag">{a.code}</span></div>
      <div className="b">
        <div className="alert navy"><div className="i">ℹ️</div><div dangerouslySetInnerHTML={{ __html: a.info }} /></div>
        <div className="formgrid">
          <div className="field"><label>Razón Social *</label><input defaultValue={proveedor?.nombre || ''} /></div>
          <div className="field"><label>NIT *</label><input defaultValue={proveedor?.nit || ''} /></div>
          <div className="field"><label>Código Proveedor *</label><input defaultValue={proveedor?.codigo || ''} /></div>
          <div className="field"><label>Región *</label><input defaultValue="Santa Cruz" /></div>
          <div className="field"><label>Rol del solicitante *</label>
            <select><option>Encargado HUB</option><option>Encargado de Sistemas</option><option>Encargado Comercial/Ventas</option></select>
          </div>
          <div className="field">
            <label>Correo del Encargado HUB *</label>
            <input className={mailBad ? 'bad' : ''} placeholder="hub@empresa.com" value={mail} onChange={e => setMail(e.target.value)} />
          </div>
          <div className="field"><label>Teléfono *</label><input placeholder="+591 ..." value={tel} onChange={e => setTel(e.target.value)} /></div>
          <div className="field"><label>Gerente Comercial Hipermaxi</label><input placeholder="Opcional" /></div>
        </div>
        {mailBad && <div className="alert red"><div className="i">✉️</div><div>Necesitamos el <b>correo del Encargado HUB</b>: las credenciales solo se envían a esa dirección autorizada.</div></div>}
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn" onClick={submit}>📨 Enviar solicitud</button>
          <button className="btn ghost" onClick={onClose}>Cancelar</button>
        </div>
      </div>
    </div>
  )
}

export default function Accesos() {
  const [active, setActive] = useState(null)

  const CARDS = [
    { id: 'nuevo', icon: '🆕', t: 'Solicitar credenciales', d: 'Proveedor nuevo que necesita acceso por primera vez.', code: 'SOP-SR-01' },
    { id: 'reenvio', icon: '🔁', t: 'Reenvío de credenciales', d: 'Proveedor activo que perdió o no recibió sus accesos.', code: 'SOP-SR-03' },
    { id: 'codigo', icon: '✅', t: 'Activar Código Proveedor', d: 'Habilitar tu código de catálogo en el portal.', code: 'SOP-SR-02' },
  ]

  return (
    <div className="rise">
      <div className="phead">
        <div>
          <h1>Accesos y Credenciales</h1>
          <p>Todo lo que antes se pedía por correo a soportehub@hipermaxi.com, ahora lo iniciás acá de forma guiada y trazable. La solicitud se valida con Compras y Soporte genera o reenvía las credenciales al Encargado HUB.</p>
        </div>
      </div>

      <div className="grid3" style={{ marginBottom: 18 }}>
        {CARDS.map(c => (
          <div key={c.id} className="kbcard" onClick={() => setActive(active === c.id ? null : c.id)}>
            <div className="ic">{c.icon}</div>
            <h4>{c.t}</h4>
            <p>{c.d}</p>
            <span className="code">{c.code}</span>
          </div>
        ))}
      </div>

      {active && <AccForm tipo={active} onClose={() => setActive(null)} />}
    </div>
  )
}
