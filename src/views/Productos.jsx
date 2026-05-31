import { useState, useRef } from 'react'
import { useStore } from '../lib/store'
import { supabase } from '../lib/supabase'

const CAMPOS = [
  { id: 'desc', label: 'Descripción', placeholder: 'Ej. Galleta integral 200g' },
  { id: 'cint', label: 'Código Interno Proveedor', placeholder: 'Ej. LP-0091' },
  { id: 'barra', label: 'Código de Barra', placeholder: 'Ej. 7501234567890' },
  { id: 'etiq', label: 'Etiqueta', placeholder: 'Ej. Galleta LP' },
  { id: 'dim', label: 'Dimensiones', placeholder: 'Ej. 12×8×4 cm' },
  { id: 'precio', label: 'Precio (Bs)', placeholder: '0', type: 'number' },
  { id: 'cantidad', label: 'Cantidad disponible (unidades)', placeholder: 'Ej. 500', type: 'number' },
]

export default function Productos() {
  const [form, setForm] = useState({
    desc: '', cint: '', barra: '', etiq: '', dim: '',
    precio: '', cantidad: '', uni: '', san: '',
  })
  const [imgFile, setImgFile] = useState(null)
  const [imgPreview, setImgPreview] = useState(null)
  const [imgError, setImgError] = useState('')
  const [bad, setBad] = useState({})
  const [result, setResult] = useState(null)
  const fileInputRef = useRef(null)
  const logEvent = useStore(s => s.logEvent)
  const incAuto = useStore(s => s.incAuto)
  const proveedor = useStore(s => s.proveedor)

  function setF(k, v) { setForm(f => ({ ...f, [k]: v })) }

  function handleImgChange(e) {
    const file = e.target.files?.[0]
    if (!file) return
    const ext = file.name.split('.').pop().toLowerCase()
    if (!['jpg', 'jpeg', 'png'].includes(ext)) {
      setImgError('Solo se aceptan imágenes JPG o PNG. Seleccioná otro archivo.')
      setImgFile(null)
      setImgPreview(null)
      return
    }
    setImgError('')
    setImgFile(file)
    setImgPreview(URL.createObjectURL(file))
  }

  async function save() {
    const newBad = {}
    let falta = null
    CAMPOS.forEach(c => {
      if (!form[c.id] && String(form[c.id]) !== '0') {
        newBad[c.id] = true
        if (!falta) falta = c.label
      }
    })
    if (!form.uni) { newBad.uni = true; if (!falta) falta = 'Unidad de medida' }
    setBad(newBad)

    if (falta) {
      setResult({ type: 'red', icon: '📝', msg: `<b>Falta un campo obligatorio: ${falta}.</b> El sistema no guarda el producto hasta completarlo. Te marqué el campo exacto en rojo.`, ref: 'SOP-04 · Campos obligatorios' })
      logEvent('ok', 'Registro de producto guiado', `MaxiBot indicó el campo exacto faltante ("${falta}").`)
      return
    }
    if (!imgFile) {
      setBad(b => ({ ...b, img: true }))
      setResult({ type: 'red', icon: '🖼️', msg: '<b>Falta la imagen del producto.</b> Hacé click en "Subir imagen" y seleccioná un archivo JPG o PNG.', ref: 'SOP-04 · Imágenes' })
      return
    }

    setResult({ type: 'green', icon: '🎉', msg: `<b>Producto registrado correctamente</b> en el Catálogo Electrónico. Todos los campos completos, imagen en formato válido y stock de ${Number(form.cantidad).toLocaleString('es-BO')} unidades registrado.` })
    incAuto()
    logEvent('ok', 'Producto registrado', 'Registro completo en autoservicio, sin escalar a soporte.')
    setBad({})

    if (proveedor) {
      await supabase.from('productos').insert({
        proveedor_codigo: proveedor.codigo,
        descripcion: form.desc,
        codigo_interno: form.cint,
        codigo_barra: form.barra,
        precio: +form.precio,
        cantidad: +form.cantidad,
      })
    }
  }

  return (
    <div className="rise">
      <div className="phead">
        <div>
          <h1>Catálogo · Registro de producto</h1>
          <p>El sistema solo guarda el producto si están todos los campos obligatorios y la imagen es JPG o PNG. MaxiBot te marca el campo exacto que falta.</p>
        </div>
      </div>

      <div className="card">
        <div className="h"><h3>Nuevo producto</h3><span className="sub">Catálogo Electrónico · SOP-04</span></div>
        <div className="b">
          <div className="formgrid">
            {CAMPOS.map(c => (
              <div key={c.id} className="field">
                <label>{c.label} *</label>
                <input
                  type={c.type || 'text'}
                  className={bad[c.id] ? 'bad' : ''}
                  placeholder={c.placeholder}
                  value={form[c.id]}
                  onChange={e => setF(c.id, e.target.value)}
                />
              </div>
            ))}

            <div className="field">
              <label>Unidad de medida *</label>
              <select className={bad.uni ? 'bad' : ''} value={form.uni} onChange={e => setF('uni', e.target.value)}>
                <option value="">— Elegí —</option>
                <option>Unidad</option>
                <option>Caja</option>
                <option>Kilogramo</option>
                <option>Litro</option>
                <option>Bolsa</option>
              </select>
            </div>

            <div className="field">
              <label>Registro sanitario (si aplica)</label>
              <input placeholder="Opcional" value={form.san} onChange={e => setF('san', e.target.value)} />
            </div>
          </div>

          {/* Imagen del producto */}
          <div className="field" style={{ marginTop: 4 }}>
            <label style={{ marginBottom: 8, display: 'block' }}>Imagen del producto * <span style={{ color: 'var(--faint)', fontWeight: 400 }}>(JPG o PNG)</span></label>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
              {imgPreview
                ? <img src={imgPreview} alt="preview" style={{ width: 90, height: 90, objectFit: 'cover', borderRadius: 10, border: '2px solid var(--green)', flexShrink: 0 }} />
                : <div style={{ width: 90, height: 90, borderRadius: 10, border: `2px dashed ${bad.img ? 'var(--red)' : 'var(--line)'}`, background: bad.img ? 'var(--red-soft)' : 'var(--bg)', display: 'grid', placeItems: 'center', fontSize: 28, flexShrink: 0 }}>🖼️</div>
              }
              <div>
                <button
                  type="button"
                  className="btn ghost"
                  style={{ marginBottom: 6 }}
                  onClick={() => fileInputRef.current?.click()}
                >
                  📁 {imgFile ? 'Cambiar imagen' : 'Subir imagen'}
                </button>
                {imgFile && <div style={{ fontSize: 12, color: 'var(--green)', fontWeight: 600 }}>✓ {imgFile.name}</div>}
                {imgError && <div style={{ fontSize: 12, color: 'var(--red)', marginTop: 4 }}>{imgError}</div>}
                <div style={{ fontSize: 11.5, color: 'var(--faint)', marginTop: 4 }}>Formatos aceptados: JPG, PNG</div>
              </div>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept=".jpg,.jpeg,.png"
              style={{ display: 'none' }}
              onChange={handleImgChange}
            />
          </div>

          <div style={{ marginTop: 20 }}>
            <button className="btn" onClick={save}>💾 Guardar producto</button>
          </div>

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
    </div>
  )
}
