import { useState } from 'react'
import { useStore } from '../lib/store'

const LOGO_SRC = 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Hipermaxi_logo.svg/200px-Hipermaxi_logo.svg.png'

const USUARIOS = {
  'PRV-2048': { pass: 'demo1234', nombre: 'Distribuidora La Pampa SRL', codigo: 'PRV-2048', nit: '1023456789' },
  'PRV-1001': { pass: 'demo1234', nombre: 'Alimentos del Sur SA', codigo: 'PRV-1001', nit: '1000000001' },
}

export default function Login({ onOpenChat }) {
  const [user, setUser] = useState('PRV-2048')
  const [pass, setPass] = useState('demo1234')
  const [error, setError] = useState('')
  const login = useStore(s => s.login)

  function handleLogin() {
    const proveedor = USUARIOS[user]
    if (proveedor && proveedor.pass === pass) {
      login(proveedor)
    } else {
      setError('Usuario o contraseña incorrectos. Usá PRV-2048 / demo1234 para el demo.')
    }
  }

  return (
    <div className="login-wrap">
      <div className="lpanel">
        <span className="lblob b1" />
        <span className="lblob b2" />
        <div className="login-badge">
          <img src="/hipermaxi-logo.png" alt="Hipermaxi" style={{ height: 44, display: 'block' }} />
        </div>
        <h1>Portal de<br />Proveedores</h1>
        <p>Despachos, facturas, productos y accesos en un solo lugar — con MaxiBot, tu asistente que resuelve dudas al instante y deriva al área correcta solo cuando hace falta.</p>
        <div className="lfeat">
          <span>✓ Avisos de Despacho validados antes de confirmar</span>
          <span>✓ Facturación sin rebotes ni observaciones</span>
          <span>✓ Soporte en autoservicio, sin depender de WhatsApp</span>
        </div>
      </div>

      <div className="lform">
        <div className="lcard">
          <h2>Iniciar sesión</h2>
          <p className="lsub">Ingresá con las credenciales enviadas a tu Encargado HUB.</p>

          <div className="field">
            <label>Usuario</label>
            <input value={user} onChange={e => setUser(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleLogin()} />
          </div>
          <div className="field">
            <label>Contraseña</label>
            <input type="password" value={pass} onChange={e => setPass(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleLogin()} />
          </div>

          {error && <div className="alert red" style={{ marginBottom: 12 }}><div className="i">⚠️</div><div>{error}</div></div>}

          <button className="btn" style={{ width: '100%', justifyContent: 'center', marginTop: 4 }} onClick={handleLogin}>
            Ingresar al portal (demo)
          </button>

          <div className="lhelp">
            <a onClick={() => onOpenChat('Olvidé mis credenciales')}>¿Olvidaste tus credenciales?</a>
          </div>

          <div className="lnote">
            💬 ¿No podés entrar? <b>MaxiBot</b> (abajo a la derecha) te ayuda con tu acceso sin esperar al equipo.
          </div>
        </div>
      </div>
    </div>
  )
}
