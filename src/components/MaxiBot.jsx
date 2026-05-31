import { useState, useRef, useEffect } from 'react'
import { useStore } from '../lib/store'
import { matchIntent, CHIPS_BY_SCREEN, DEFAULT_CHIPS } from '../lib/maxibot'

function TypingDots() {
  return (
    <div className="typing-indicator">
      <span /><span /><span />
    </div>
  )
}

function BotMsg({ html, action, onAction }) {
  return (
    <div className="m bot">
      <span dangerouslySetInnerHTML={{ __html: html }} />
      {action && (
        <>
          <br />
          <button className="act-btn" onClick={() => onAction(action)}>
            {action.txt}
          </button>
        </>
      )}
    </div>
  )
}

const GREET_BY_SCREEN = {
  avd: '¡Hola! Estás en el módulo de <b>Avisos de Despacho</b>. ¿Tenés dudas sobre cómo registrar tu AVD, qué pasa si lo confirmás con error, o cómo evitar el monto cero?',
  fact: '¡Hola! Estás en <b>Facturación</b>. Puedo ayudarte con por qué no aparece el botón de cargar factura, por qué fue observada, o qué formatos acepta el sistema.',
  prod: '¡Hola! Estás en <b>Catálogo de Productos</b>. Te ayudo con los campos obligatorios, el formato de imagen correcto o por qué no se guarda el producto.',
  acc: '¡Hola! Estás en <b>Accesos y Credenciales</b>. ¿Necesitás solicitar credenciales nuevas, reenviar las que perdiste, o activar tu código de proveedor?',
  kb: '¡Hola! Estás en el <b>Centro de Ayuda</b>. Tocá cualquier tarjeta o preguntame directamente — conozco todos los procedimientos del portal.',
  traza: '¡Hola! Acá podés ver el historial de tus interacciones y tickets derivados. ¿Necesitás derivar un caso al equipo?',
}

const DEFAULT_GREET = '¡Hola! Soy <b>MaxiBot</b> 🤖, tu asistente del Portal de Proveedores. Te ayudo con avisos de despacho, facturación, productos y accesos — paso a paso, sin esperar al equipo de soporte. ¿En qué te ayudo?'

export default function MaxiBot({ isOpen, onClose, screen, initialMsg }) {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [greeted, setGreeted] = useState(false)
  const msgsRef = useRef(null)
  const inputRef = useRef(null)
  const escalate = useStore(s => s.escalate)
  const logEvent = useStore(s => s.logEvent)
  const incAuto = useStore(s => s.incAuto)
  const go = useStore(s => s.go)

  const chips = CHIPS_BY_SCREEN[screen] || DEFAULT_CHIPS

  useEffect(() => {
    if (isOpen && !greeted) {
      setGreeted(true)
      const greet = GREET_BY_SCREEN[screen] || DEFAULT_GREET
      addBot(greet)
    }
  }, [isOpen])

  useEffect(() => {
    if (isOpen && initialMsg) {
      setTimeout(() => ask(initialMsg), 400)
    }
  }, [isOpen, initialMsg])

  useEffect(() => {
    if (msgsRef.current) {
      msgsRef.current.scrollTop = msgsRef.current.scrollHeight
    }
  }, [messages, typing])

  useEffect(() => {
    if (isOpen) setTimeout(() => inputRef.current?.focus(), 100)
  }, [isOpen])

  function addBot(html, action) {
    setMessages(prev => [...prev, { type: 'bot', html, action, id: Date.now() + Math.random() }])
  }

  function addMe(text) {
    setMessages(prev => [...prev, { type: 'me', text, id: Date.now() + Math.random() }])
  }

  function ask(text) {
    if (!text.trim()) return
    addMe(text)
    setInput('')
    setTyping(true)

    const delay = 600 + Math.random() * 400

    setTimeout(() => {
      setTyping(false)
      const hit = matchIntent(text)

      if (hit) {
        addBot(
          hit.a + (hit.ref ? `<br/><span class="ref">📘 ${hit.ref}</span>` : ''),
          hit.act
        )
        incAuto()
        logEvent('ok', 'Consulta resuelta por MaxiBot', `"${text}" — respondida con la base de conocimiento, sin equipo humano.`)
      } else {
        addBot(
          `Esa consulta es específica y necesita a alguien del equipo. Te genero un <b>ticket formal</b> ahora mismo con todo el contexto — así no tenés que escribir por WhatsApp ni llamar.`,
          { txt: '🎫 Crear ticket y derivar a Soporte', escalate: { asunto: text, area: 'Soporte a Proveedores' } }
        )
        logEvent('sys', 'Consulta sin respuesta automática', `"${text}" — MaxiBot ofreció derivar al equipo con contexto completo.`)
      }
    }, delay)
  }

  async function handleAction(action) {
    if (action.screen) {
      go(action.screen)
      onClose()
      return
    }
    if (action.accForm) {
      go(action.screen || 'acc')
      onClose()
      return
    }
    if (action.escalate) {
      setTyping(true)
      const id = await escalate(action.escalate.asunto, action.escalate.area)
      setTyping(false)
      addBot(
        `✅ Listo. Creé el ticket <b>${id}</b> para el área de <b>${action.escalate.area}</b> con todo el contexto de tu consulta.<br/>` +
        `<span class="ref">📍 Estado: Registrado · En aprobación — seguimiento en Mis Tickets</span>`
      )
    }
  }

  function send() {
    const t = input.trim()
    if (!t) return
    ask(t)
  }

  if (!isOpen) return null

  return (
    <div className="chat-box">
      {/* Header */}
      <div className="ch">
        <div className="bot-icon">🤖</div>
        <div>
          <b>MaxiBot</b>
          <small>Asistente de proveedores · en línea</small>
        </div>
        <button className="x" onClick={onClose} style={{ marginLeft: 'auto', background: 'none', border: 'none', color: '#9fb4d4', fontSize: 22, cursor: 'pointer' }}>×</button>
      </div>

      {/* Messages */}
      <div className="msgs" ref={msgsRef}>
        {messages.length === 0 && (
          <div style={{ textAlign: 'center', color: 'var(--faint)', fontSize: 12, padding: '20px 0' }}>
            Iniciando conversación...
          </div>
        )}
        {messages.map(msg =>
          msg.type === 'me'
            ? <div key={msg.id} className="m me">{msg.text}</div>
            : <BotMsg key={msg.id} html={msg.html} action={msg.action} onAction={handleAction} />
        )}
        {typing && <TypingDots />}
      </div>

      {/* Chips de sugerencia */}
      <div className="chips">
        {chips.map(c => (
          <div key={c} className="chip" onClick={() => ask(c)}>{c}</div>
        ))}
      </div>

      {/* Input */}
      <div className="cinput">
        <input
          ref={inputRef}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && !e.shiftKey && send()}
          placeholder="Escribí tu consulta…"
        />
        <button onClick={send} disabled={!input.trim()}>➤</button>
      </div>
    </div>
  )
}
