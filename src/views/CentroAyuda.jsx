const KB_CARDS = [
  { ic: '🚚', t: 'Aviso de Despacho (AVD)', d: 'Cómo registrar tu AVD y por qué no se puede editar una vez confirmado.', code: 'SOP-06', q: '¿Cómo registro un AVD?' },
  { ic: '🧾', t: 'Carga de facturas', d: 'Solo PDF, OC habilitada y coincidencia con la orden. Factura observada.', code: 'SOP-05', q: 'No me aparece el botón de factura' },
  { ic: '📦', t: 'Registro de productos', d: 'Campos obligatorios e imágenes JPG/PNG en el Catálogo Electrónico.', code: 'SOP-04', q: 'No puedo registrar mi producto' },
  { ic: '🔑', t: 'Credenciales de acceso', d: 'Solicitud de accesos para proveedores nuevos vía Encargado HUB.', code: 'SOP-SR-01', q: 'Necesito credenciales nuevas' },
  { ic: '🔁', t: 'Reenvío de credenciales', d: 'Recuperar accesos perdidos. Solo al Encargado HUB autorizado.', code: 'SOP-SR-03', q: 'Olvidé mis credenciales' },
  { ic: '✅', t: 'Activación de código', d: 'Habilitar tu Código Proveedor de catálogo en el portal.', code: 'SOP-SR-02', q: '¿Cómo activo mi código de proveedor?' },
]

export default function CentroAyuda({ onOpenChat }) {
  return (
    <div className="rise">
      <div className="phead">
        <div>
          <h1>Centro de Ayuda</h1>
          <p>Base de conocimiento centralizada: guías, procedimientos y los casos más frecuentes que antes se preguntaban por WhatsApp. Tocá un tema o preguntale directo a MaxiBot.</p>
        </div>
        <button className="btn" onClick={() => onOpenChat()}>💬 Preguntar a MaxiBot</button>
      </div>

      <div className="grid3">
        {KB_CARDS.map(c => (
          <div key={c.code} className="kbcard" onClick={() => onOpenChat(c.q)}>
            <div className="ic">{c.ic}</div>
            <h4>{c.t}</h4>
            <p>{c.d}</p>
            <span className="code">{c.code}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
