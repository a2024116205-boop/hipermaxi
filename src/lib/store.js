import { create } from 'zustand'
import { supabase } from './supabase'

export const useStore = create((set, get) => ({
  // Auth
  proveedor: null,
  authed: false,

  // Navigation
  screen: 'inicio',

  // Data
  ordenes: [
    { id: '4500123', destino: 'CD Santa Cruz', cita: '02/06/2026 · 08:00–12:00', estado: 'Pendiente AVD', items: 3 },
    { id: '4500119', destino: 'Tienda Equipetrol', cita: '04/06/2026', estado: 'Pendiente AVD', items: 5 },
    { id: '4500098', destino: 'CD Santa Cruz', cita: '—', estado: 'Recibida', items: 4 },
  ],

  // Trazabilidad
  log: [],
  tickets: [],
  stats: { int: 0, auto: 0, esc: 0 },

  // Actions
  login: (proveedor) => set({ authed: true, proveedor, screen: 'inicio' }),

  go: (screen) => set({ screen }),

  logEvent: (type, title, desc) => {
    const entry = { type, title, desc, t: new Date(), id: Date.now() }
    set(s => ({
      log: [entry, ...s.log],
      stats: { ...s.stats, int: s.stats.int + 1 }
    }))
    // Persist to Supabase
    const { proveedor } = get()
    if (proveedor) {
      supabase.from('actividad_log').insert({
        proveedor_codigo: proveedor.codigo,
        tipo: type,
        titulo: title,
        descripcion: desc,
      }).then(() => {})
    }
  },

  escalate: async (asunto, area) => {
    const id = 'TK-' + Math.floor(1000 + Math.random() * 8999)
    const ticket = {
      id,
      asunto,
      area,
      estado: 'Registrado · En aprobación',
      t: new Date(),
    }
    set(s => ({
      tickets: [ticket, ...s.tickets],
      stats: { ...s.stats, esc: s.stats.esc + 1 }
    }))
    get().logEvent('esc', 'Caso derivado a ' + area, 'Ticket ' + id + ' creado con contexto completo y enrutado al área responsable.')

    // Persist to Supabase
    const { proveedor } = get()
    if (proveedor) {
      await supabase.from('tickets').insert({
        ticket_id: id,
        proveedor_codigo: proveedor.codigo,
        asunto,
        area,
        estado: 'Registrado',
      })
    }
    return id
  },

  incAuto: () => set(s => ({ stats: { ...s.stats, auto: s.stats.auto + 1 } })),
}))
