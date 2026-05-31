// ============================================================
// Base de conocimiento MaxiBot — Hipermaxi S.A.
// Fuente: SOP-SR-01, SOP-SR-02, SOP-SR-03, SOP-04, SOP-05, SOP-06
// ============================================================

export const KB = [

  // ── SOP-05 · FACTURACIÓN ─────────────────────────────────

  {
    k: ['no aparece boton', 'no veo el boton', 'no me aparece', 'no encuentro boton factura',
        'no puedo subir factura', 'no me deja facturar', 'donde esta el boton', 'boton de factura',
        'no aparece opcion', 'no visualizo', 'no veo factura'],
    ref: 'SOP-05 · Caso 1',
    a: `El botón para cargar factura <b>no aparece porque la Orden de Compra todavía no fue habilitada por el área de Facturación</b> de Hipermaxi. No es un error del sistema ni tuyo.<br/><br/>
💡 <b>¿Qué hacer?</b> Pasá el cursor sobre el espacio donde debería aparecer el botón — el sistema mostrará un mensaje explicando que no estás habilitado. Contactá al área de Facturación para que autoricen la recepción de tu factura.`,
    act: { txt: '🧾 Ir a Facturación', screen: 'fact' }
  },

  {
    k: ['no puedo cargar factura', 'sistema no deja cargar', 'error al cargar factura',
        'formato incorrecto factura', 'solo pdf', 'no acepta jpg', 'no acepta excel',
        'no acepta word', 'rechaza factura', 'archivo factura'],
    ref: 'SOP-05 · Caso 2',
    a: `El Portal Web de Proveedores <b>únicamente acepta facturas en formato PDF</b>. Si intentás cargar JPG, PNG, Word, Excel u otro formato, el sistema lo rechaza automáticamente.<br/><br/>
💡 <b>Solución:</b> Convertí tu factura a PDF antes de cargarla. Podés usar herramientas gratuitas como <b>ilovepdf.com</b>. Una vez en PDF, intentá nuevamente la carga.`,
    act: { txt: '🧾 Ir a Facturación', screen: 'fact' }
  },

  {
    k: ['factura observada', 'fue observada', 'factura rechazada por inconsistencia',
        'diferencia de monto', 'monto no coincide', 'precio distinto', 'producto diferente',
        'no coincide con la oc', 'inconsistencia factura', 'variacion en monto'],
    ref: 'SOP-05 · Caso 3',
    a: `Una <b>factura observada</b> significa que el sistema detectó diferencias entre tu factura y la Orden de Compra. No es una falla — es un control automático de validación.<br/><br/>
<b>Causas frecuentes:</b><br/>
• Monto total diferente al de la OC<br/>
• Precios unitarios que no coinciden<br/>
• Productos distintos a los registrados en la OC<br/>
• Datos del proveedor incorrectos<br/><br/>
💡 <b>Solución:</b> Revisá tu factura comparándola con la OC registrada. Corregí las diferencias y volvé a cargarla.`
  },

  {
    k: ['como cargo factura', 'como facturo', 'subir factura', 'cargar factura', 'proceso factura',
        'pasos para facturar', 'facturacion', 'facturación'],
    ref: 'SOP-05',
    a: `Para cargar una factura en el portal:<br/><br/>
<b>1.</b> Andá a <b>Facturación</b> en el menú lateral<br/>
<b>2.</b> Seleccioná la Orden de Compra habilitada (debe estar marcada con ✓)<br/>
<b>3.</b> Subí tu factura en formato <b>PDF</b><br/>
<b>4.</b> Verificá que el monto coincida exactamente con la OC<br/>
<b>5.</b> Hacé click en "Cargar factura"<br/><br/>
⚠️ Si la OC no aparece habilitada, contactá al área de Facturación de Hipermaxi.`,
    act: { txt: '🧾 Ir a Facturación', screen: 'fact' }
  },

  // ── SOP-06 · AVD (AVISO DE DESPACHO) ────────────────────

  {
    k: ['no puedo editar avd', 'no puedo modificar avd', 'no puedo cambiar avd',
        'avd bloqueado', 'avd no se puede editar', 'confirme avd mal', 'me equivoque en avd',
        'quiero corregir avd', 'cambiar cantidades avd', 'modificar cantidades avd'],
    ref: 'SOP-06 · Caso 1',
    a: `Una vez que se confirma un AVD, <b>el sistema bloquea automáticamente cualquier modificación de forma permanente</b>. Esto corresponde al funcionamiento normal del sistema — no es un error técnico ni de Soporte.<br/><br/>
<b>Esto significa que:</b><br/>
• No se pueden cambiar cantidades<br/>
• No se pueden corregir datos<br/>
• No se puede revertir el proceso desde el portal<br/>
• Ni siquiera el equipo de Soporte puede modificarlo<br/><br/>
💡 <b>Paso a seguir:</b> Comunicarte con tu <b>comprador asignado del Área de Compras</b> de Hipermaxi para informar el error. Compras evaluará el caso y definirá la acción (puede generar una nueva OC).`,
    act: { txt: '🙋 Derivar caso a Compras', escalate: { asunto: 'AVD confirmado con error — solicitud de corrección al comprador asignado', area: 'Compras · comprador asignado' } }
  },

  {
    k: ['avd monto cero', 'avd con monto 0', 'monto cero avd', 'avd sin monto',
        'avd quedo en cero', 'bs 0 avd', 'avd vacio'],
    ref: 'SOP-06 · Caso 2',
    a: `Un <b>AVD con monto Bs 0</b> ocurre cuando el despacho fue confirmado sin cargar las cantidades reales — todos los valores quedaron en 0. Es el error más frecuente en el módulo.<br/><br/>
Como el AVD ya está confirmado, <b>no es posible editarlo</b>. Tu comprador asignado del Área de Compras evaluará el caso y puede generar una nueva Orden de Compra si corresponde.<br/><br/>
💡 <b>Para evitar que vuelva a pasar:</b> Siempre usá el botón "Revisar antes de confirmar" — MaxiBot valida las cantidades y detecta el monto cero ANTES de que confirmés.`,
    act: { txt: '🚚 Ver cómo registrar AVD correctamente', screen: 'avd' }
  },

  {
    k: ['como registro avd', 'como hago el avd', 'avd paso a paso', 'pasos del avd',
        'registrar aviso de despacho', 'aviso de despacho', 'como despachar',
        'proceso avd', 'que es avd', 'avd'],
    ref: 'SOP-06',
    a: `Para registrar correctamente un <b>Aviso de Despacho (AVD)</b>:<br/><br/>
<b>1.</b> Andá a "Avisos de Despacho" en el menú lateral<br/>
<b>2.</b> Seleccioná la Orden de Compra activa<br/>
<b>3.</b> Completá las cantidades reales a despachar en cada ítem<br/>
<b>4.</b> Hacé click en <b>"Revisar antes de confirmar"</b> — MaxiBot verifica cantidades y monto<br/>
<b>5.</b> Si todo está correcto, confirmá el AVD<br/><br/>
⚠️ <b>MUY IMPORTANTE:</b> Una vez confirmado, el AVD queda bloqueado permanentemente y no se puede editar. Siempre revisá antes del clic final.`,
    act: { txt: '🚚 Ir a registrar mi AVD', screen: 'avd' }
  },

  // ── SOP-04 · CATÁLOGO / REGISTRO DE PRODUCTOS ───────────

  {
    k: ['no puedo guardar producto', 'producto no se guarda', 'no registra producto',
        'error al guardar producto', 'no me deja guardar', 'falta campo producto',
        'que campo falta', 'no completo el registro'],
    ref: 'SOP-04 · Caso 1',
    a: `El sistema no guarda el producto si falta algún campo obligatorio o si la imagen tiene un formato incorrecto.<br/><br/>
<b>Campos obligatorios del formulario:</b><br/>
• Descripción del producto<br/>
• Código Interno Proveedor<br/>
• Código de Barra<br/>
• Etiqueta del producto<br/>
• Dimensiones<br/>
• Precio (Bs)<br/>
• Cantidad disponible (unidades)<br/>
• Unidad de medida<br/>
• Imagen del producto (JPG o PNG)<br/>
• Registro sanitario (solo si aplica)<br/><br/>
💡 MaxiBot te marcará en rojo exactamente qué campo falta cuando intentes guardar.`,
    act: { txt: '📦 Ir a Catálogo de Productos', screen: 'prod' }
  },

  {
    k: ['imagen producto formato', 'imagen no acepta', 'pdf imagen producto',
        'no acepta imagen', 'que formato imagen', 'subir imagen producto',
        'foto producto formato', 'imagen jpg png'],
    ref: 'SOP-04 · Imágenes',
    a: `Las imágenes de producto deben estar en formato <b>JPG o PNG</b> exclusivamente.<br/><br/>
<b>Formatos NO permitidos:</b> PDF, Word, Excel, BMP, GIF u otros.<br/><br/>
💡 <b>Solución:</b> Asegurate de que la imagen de tu producto esté guardada como JPG o PNG antes de cargarla. Usá el botón "Subir imagen" en el formulario para seleccionar el archivo desde tu computadora.`
  },

  {
    k: ['como registro producto', 'registrar producto', 'agregar producto catalogo',
        'nuevo producto portal', 'proceso registro producto', 'catalogo electronico',
        'catálogo electrónico'],
    ref: 'SOP-04',
    a: `Para registrar un producto en el Catálogo Electrónico:<br/><br/>
<b>1.</b> Andá a <b>Catálogo / Productos</b> en el menú lateral<br/>
<b>2.</b> Completá todos los campos obligatorios (descripción, códigos, precio, cantidad, dimensiones)<br/>
<b>3.</b> Seleccioná la unidad de medida<br/>
<b>4.</b> Subí una imagen en formato <b>JPG o PNG</b><br/>
<b>5.</b> Hacé click en "Guardar producto"<br/><br/>
Si falta algún campo, el sistema te indica exactamente cuál es antes de bloquear el guardado.`,
    act: { txt: '📦 Ir a registrar producto', screen: 'prod' }
  },

  // ── SOP-SR-01 · CREDENCIALES NUEVAS ─────────────────────

  {
    k: ['credenciales nuevas', 'primer acceso', 'no tengo usuario', 'no tengo cuenta',
        'como obtengo acceso', 'solicitar acceso portal', 'acceso por primera vez',
        'como pido credenciales', 'proveedor nuevo acceso'],
    ref: 'SOP-SR-01',
    a: `Las credenciales de acceso se asignan a proveedores con <b>contrato activo con Hipermaxi</b>. El proceso es:<br/><br/>
<b>1. Enviar solicitud formal</b> al correo <b>soportehub@hipermaxi.com</b><br/>
   Asunto obligatorio: <i>"Solicitud de Credenciales de Acceso al Portal Web de Proveedores"</i><br/><br/>
<b>2. Información requerida:</b><br/>
• Razón Social y NIT<br/>
• Rol del solicitante (Encargado HUB / Encargado de Sistemas / Encargado Comercial)<br/>
• Correo del Encargado HUB<br/>
• Teléfono de contacto<br/>
• Código Proveedor y Región<br/>
• Nombre del Gerente Comercial Hipermaxi<br/><br/>
<b>3. Proceso:</b> Compras valida → Soporte crea la cuenta → Credenciales enviadas al correo del Encargado HUB<br/><br/>
💡 También podés iniciar la solicitud directamente desde el portal con el formulario guiado.`,
    act: { txt: '🆕 Abrir formulario de solicitud', screen: 'acc', accForm: 'nuevo' }
  },

  // ── SOP-SR-03 · REENVÍO DE CREDENCIALES ─────────────────

  {
    k: ['olvide credenciales', 'perdi credenciales', 'no recuerdo contrasena',
        'no recuerdo password', 'no recibi credenciales', 'no me llego correo credenciales',
        'reenviar credenciales', 'reenvio de credenciales', 'recuperar acceso',
        'no puedo entrar al portal', 'no ingresa', 'credenciales perdidas'],
    ref: 'SOP-SR-03',
    a: `Para recuperar el acceso (proveedor ya registrado), el proceso es:<br/><br/>
<b>1. Enviar solicitud formal</b> al correo <b>soportehub@hipermaxi.com</b><br/>
   Asunto obligatorio: <i>"Solicitud de Reenvío de Credenciales de Acceso"</i><br/><br/>
<b>2.</b> Compras enviará un Excel para completar con tus datos<br/>
<b>3.</b> Una vez validado, Soporte reenvía las credenciales al <b>correo del Encargado HUB autorizado</b><br/><br/>
⚠️ <b>Importante:</b> Las credenciales solo se envían al Encargado HUB registrado y vigente. Si cambió de persona, primero debés hacer una <b>Solicitud de Actualización de Encargado HUB</b>.<br/><br/>
💡 Podés iniciar el proceso directamente desde el portal con el formulario guiado.`,
    act: { txt: '🔁 Iniciar reenvío de credenciales', screen: 'acc', accForm: 'reenvio' }
  },

  {
    k: ['cambio de encargado hub', 'cambio de hub', 'encargado hub cambio',
        'ya no esta el hub', 'actualizacion encargado hub', 'nuevo encargado hub'],
    ref: 'SOP-SR-03',
    a: `Si el <b>Encargado HUB cambió de persona</b>, no se puede hacer el reenvío directamente. Primero necesitás hacer una <b>Solicitud de Actualización de Encargado HUB</b>.<br/><br/>
<b>Opciones:</b><br/>
• Si tenés registrado un Encargado de Sistemas o Comercial: podés solicitar la actualización desde ese correo enviando a <b>soportehub@hipermaxi.com</b><br/>
• Si no tenés ningún correo registrado: enviá un correo corporativo formal a <b>soportehub@hipermaxi.com</b> solicitando la actualización<br/><br/>
Soporte validará y procesará el cambio antes de reenviar las credenciales.`
  },

  // ── SOP-SR-02 · ACTIVACIÓN DE CÓDIGO PROVEEDOR ──────────

  {
    k: ['activar codigo proveedor', 'activacion codigo', 'habilitar codigo catalogo',
        'codigo proveedor no activo', 'codigo de catalogo', 'activar mi codigo',
        'codigo proveedor portal', 'solicitar activacion codigo'],
    ref: 'SOP-SR-02',
    a: `Para activar tu <b>Código Proveedor (Catálogo)</b> en el portal:<br/><br/>
<b>1. Enviar solicitud formal</b> al correo <b>soportehub@hipermaxi.com</b><br/>
   Asunto obligatorio: <i>"Solicitud de Activación de Código Proveedor (Catálogo)"</i><br/><br/>
<b>2. Información requerida:</b><br/>
• Razón Social, NIT y Código Proveedor<br/>
• Correo del Encargado HUB<br/>
• Nombre del Gerente Comercial Hipermaxi<br/>
• Región y datos de contacto<br/><br/>
<b>3. Proceso:</b> Compras valida la relación comercial → Soporte activa el código en el sistema<br/><br/>
⚠️ Este proceso aplica solo a <b>activación</b> de códigos existentes. La creación de códigos nuevos requiere otro proceso.`,
    act: { txt: '✅ Iniciar activación de código', screen: 'acc', accForm: 'codigo' }
  },

  // ── INFORMACIÓN GENERAL / ENCARGADO HUB ──────────────────

  {
    k: ['que es encargado hub', 'quien es el hub', 'encargado hub',
        'que hace el hub', 'rol hub'],
    ref: 'SOP-SR-01 / SOP-SR-03',
    a: `El <b>Encargado HUB</b> es la persona designada por tu empresa como contacto autorizado para recibir y gestionar las credenciales del Portal de Proveedores de Hipermaxi.<br/><br/>
<b>Por qué es importante:</b><br/>
• Todas las credenciales se envían <b>exclusivamente</b> a su correo electrónico<br/>
• Es el usuario registrado y vigente en el sistema de Hipermaxi<br/>
• Si cambia de persona, debe realizarse una solicitud formal de actualización<br/><br/>
Si no sabés quién es el Encargado HUB de tu empresa, consultá con tu área comercial o enviá un correo a <b>soportehub@hipermaxi.com</b>.`
  },

  {
    k: ['cuanto tarda', 'tiempo de respuesta', 'cuando me responden',
        'cuanto demora', 'plazo credenciales', 'tiempo proceso'],
    a: `Los tiempos de respuesta dependen del proceso:<br/><br/>
• <b>Credenciales nuevas (SOP-SR-01):</b> Depende de la validación del Área de Compras. Una vez aprobado, Soporte ejecuta técnicamente en tiempo hábil.<br/>
• <b>Reenvío de credenciales (SOP-SR-03):</b> Similar al proceso de credenciales nuevas, requiere validación previa de Compras.<br/>
• <b>Activación de código (SOP-SR-02):</b> Mismo flujo de aprobación.<br/><br/>
💡 Para agilizar: asegurate de enviar la información <b>completa</b> en tu solicitud. Si falta algún dato, el proceso se frena hasta que lo corrijas.`
  },

  {
    k: ['portal hipermaxi', 'link portal', 'url portal', 'direccion portal', 'donde entro'],
    a: `El enlace oficial del Portal de Proveedores de Hipermaxi es:<br/>
🌐 <b>https://portal.hipermaxi.com/</b><br/><br/>
Para ingresar necesitás el usuario y contraseña enviados al correo de tu Encargado HUB. Si no los tenés, iniciá el proceso de reenvío de credenciales.`,
    act: { txt: '🔁 Recuperar mis credenciales', screen: 'acc', accForm: 'reenvio' }
  },

  {
    k: ['orden de compra', 'mis ordenes de compra', 'ver oc', 'donde veo mis oc',
        'ordenes activas', 'oc pendientes'],
    a: `Las <b>Órdenes de Compra (OC)</b> generadas por Hipermaxi aparecen en tu pantalla de <b>Inicio</b> al ingresar al portal. Cada OC tiene un estado:<br/><br/>
• <b>"Pendiente AVD"</b> → necesitás registrar el Aviso de Despacho<br/>
• <b>"Recibida"</b> → la OC fue recibida y está habilitada para facturación<br/><br/>
Si no ves una OC que esperás, contactá a tu comprador asignado del Área de Compras.`,
    act: { txt: '▦ Ver mis OC en Inicio', screen: 'inicio' }
  },

  {
    k: ['contacto soporte', 'telefono hipermaxi', 'whatsapp hipermaxi', 'correo soporte',
        'numero soporte', 'como contacto', 'hablar con alguien', 'persona humana'],
    a: `<b>Canales oficiales de Soporte de Hipermaxi:</b><br/><br/>
📧 <b>soportehub@hipermaxi.com</b> — para solicitudes formales (credenciales, activaciones)<br/>
📱 <b>+591 78401543</b> — WhatsApp y teléfono corporativo (orientación inicial)<br/><br/>
💡 Sin embargo, desde este portal podés resolver la mayoría de consultas y generar solicitudes formales sin esperar — todo queda registrado y trazable. ¿Querés que derive tu caso ahora?`
  },

  {
    k: ['glpi', 'ticket soporte', 'numero de ticket', 'seguimiento ticket', 'estado ticket'],
    a: `Hipermaxi utiliza <b>GLPI</b> como sistema de gestión de tickets. Cada solicitud formal (credenciales, AVD con error, activación de código) genera un ticket que puede tener los estados:<br/><br/>
• <b>Registrado</b> → solicitud recibida<br/>
• <b>En aprobación</b> → siendo validado por Compras<br/>
• <b>En cumplimiento</b> → Soporte ejecutando la acción<br/>
• <b>Cerrado</b> → proceso finalizado y confirmado<br/><br/>
Podés ver tus tickets derivados en la sección <b>"Mis Tickets"</b> de este portal.`,
    act: { txt: '🎫 Ver mis tickets', screen: 'traza' }
  },

  {
    k: ['hola', 'buenas', 'buenos dias', 'buenas tardes', 'buenas noches',
        'como estas', 'ayuda', 'que haces', 'para que sirves', 'quien eres', 'maxibot'],
    a: `¡Hola! Soy <b>MaxiBot</b> 🤖, el asistente del Portal de Proveedores de Hipermaxi S.A.<br/><br/>
Conozco en detalle todos los procedimientos del portal y puedo ayudarte con:<br/><br/>
🚚 <b>Avisos de Despacho (AVD)</b> — registro, errores, monto cero<br/>
🧾 <b>Facturación</b> — botón no aparece, formatos, factura observada<br/>
📦 <b>Catálogo de Productos</b> — campos obligatorios, imágenes<br/>
🔑 <b>Credenciales de acceso</b> — solicitar, recuperar, activar código<br/>
🎫 <b>Tickets y trazabilidad</b> — seguimiento de casos<br/><br/>
¿Con qué te ayudo hoy?`
  },

  {
    k: ['gracias', 'muchas gracias', 'ok gracias', 'perfecto gracias', 'listo gracias'],
    a: `¡Con gusto! 😊 Si necesitás algo más — una consulta, resolver un problema con algún proceso o derivar un caso al equipo — acá estoy. Sin WhatsApp, sin esperas, todo trazable.`
  },
]

// ── Chips sugeridos por pantalla ────────────────────────────
export const CHIPS_BY_SCREEN = {
  login:  ['Olvidé mis credenciales', '¿Cómo ingreso al portal?', 'No recibí mis credenciales'],
  inicio: ['¿Cómo registro un AVD?', '¿Cómo cargo una factura?', 'No encuentro mi OC'],
  avd:    ['¿Cómo registro un AVD?', 'No puedo editar mi AVD', 'Mi AVD quedó en monto cero'],
  fact:   ['No aparece el botón de factura', 'Mi factura fue observada', '¿Solo acepta PDF?'],
  prod:   ['No puedo guardar el producto', '¿Qué campos son obligatorios?', '¿Qué imagen acepta?'],
  acc:    ['Reenvío de credenciales', 'Activar mi código de proveedor', 'Solicitar credenciales nuevas'],
  kb:     ['¿Cómo registro un AVD?', 'No puedo guardar mi producto', 'Olvidé mis credenciales'],
  traza:  ['¿Qué es un ticket GLPI?', 'Derivar un caso al equipo', '¿Cuáles son los estados del ticket?'],
}

export const DEFAULT_CHIPS = [
  'No aparece el botón de factura',
  'No puedo editar mi AVD',
  'Mi factura fue observada',
  'Olvidé mis credenciales',
  'No puedo guardar el producto',
]

// ── Motor de coincidencia ────────────────────────────────────
export function matchIntent(text) {
  const normalize = str => str
    .toLowerCase()
    .normalize('NFD').replace(/[̀-ͯ]/g, '') // quita tildes
    .replace(/[¿?¡!.,;:]/g, '')
    .trim()

  const t = normalize(text)

  let best = null
  let score = 0

  KB.forEach(entry => {
    let s = 0
    entry.k.forEach(phrase => {
      const p = normalize(phrase)
      if (t.includes(p)) {
        // frases completas pesan más que palabras sueltas
        s += p.split(' ').length >= 2 ? 4 : 1
      }
    })
    if (s > score) { score = s; best = entry }
  })

  return score > 0 ? best : null
}
