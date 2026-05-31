-- ============================================================
-- Portal de Proveedores Hipermaxi — Setup de tablas Supabase
-- Ejecutar en: Supabase Dashboard > SQL Editor
-- ============================================================

-- Tabla: avisos_despacho
CREATE TABLE IF NOT EXISTS avisos_despacho (
  id BIGSERIAL PRIMARY KEY,
  avd_id TEXT NOT NULL,
  proveedor_codigo TEXT NOT NULL,
  oc_numero TEXT NOT NULL,
  monto_total NUMERIC NOT NULL DEFAULT 0,
  estado TEXT NOT NULL DEFAULT 'Confirmado',
  detalle JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tabla: facturas
CREATE TABLE IF NOT EXISTS facturas (
  id BIGSERIAL PRIMARY KEY,
  proveedor_codigo TEXT NOT NULL,
  oc_numero TEXT NOT NULL,
  monto NUMERIC NOT NULL,
  estado TEXT NOT NULL DEFAULT 'Aceptada',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tabla: productos
CREATE TABLE IF NOT EXISTS productos (
  id BIGSERIAL PRIMARY KEY,
  proveedor_codigo TEXT NOT NULL,
  descripcion TEXT NOT NULL,
  codigo_interno TEXT,
  codigo_barra TEXT,
  precio NUMERIC,
  cantidad INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tabla: tickets
CREATE TABLE IF NOT EXISTS tickets (
  id BIGSERIAL PRIMARY KEY,
  ticket_id TEXT NOT NULL UNIQUE,
  proveedor_codigo TEXT NOT NULL,
  asunto TEXT NOT NULL,
  area TEXT NOT NULL,
  estado TEXT NOT NULL DEFAULT 'Registrado',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tabla: actividad_log
CREATE TABLE IF NOT EXISTS actividad_log (
  id BIGSERIAL PRIMARY KEY,
  proveedor_codigo TEXT NOT NULL,
  tipo TEXT NOT NULL,
  titulo TEXT NOT NULL,
  descripcion TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Habilitar RLS (Row Level Security) — permite acceso con anon key
ALTER TABLE avisos_despacho ENABLE ROW LEVEL SECURITY;
ALTER TABLE facturas ENABLE ROW LEVEL SECURITY;
ALTER TABLE productos ENABLE ROW LEVEL SECURITY;
ALTER TABLE tickets ENABLE ROW LEVEL SECURITY;
ALTER TABLE actividad_log ENABLE ROW LEVEL SECURITY;

-- Políticas: permitir todo para el demo (en producción sería más restrictivo)
CREATE POLICY "allow_all_avd" ON avisos_despacho FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "allow_all_facturas" ON facturas FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "allow_all_productos" ON productos FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "allow_all_tickets" ON tickets FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "allow_all_log" ON actividad_log FOR ALL USING (true) WITH CHECK (true);
