// ════════════════════════════════════════════════════════════════
//  CONFIGURACIÓN — DEMO CELTA33
//  Todos los precios son de EJEMPLO: Celta33 carga su lista real y la web
//  calcula sola el presupuesto.
// ════════════════════════════════════════════════════════════════

export const TIENDA = {
  id: 'celta33-demo',

  nombre: 'Celta33',
  descripcion: 'Camisetas de fútbol 100% personalizadas y sublimadas. Diseñá la de tu equipo online, cargá el plantel y recibí el presupuesto al instante. La Plata · envíos a todo el país.',

  // DEMO: por ahora llega al WhatsApp de Agustín para que puedan probarlo.
  // Para Celta33: '221 669-3840'
  whatsapp: '+54 9 249 467-2972',
  whatsappVisible: '221 669-3840',
  instagram: 'celta33indumentaria',
  email: '',
  direccion: 'La Plata, Buenos Aires',
  horario: 'Envíos a todo el país',
  saludoDisenador: '¡Hola Celta33! Armé este diseño en su web y quiero presupuesto:',
  saludoCotizacion: '¡Hola Celta33! Quiero pedir presupuesto para mi equipo:',
  saludoEmpresa: '¡Hola Celta33! Quiero hacer un pedido:',

  colores: {
    primario: '#0b0b0b',
    fondo: '#f4f4f2',
    texto: '#0b0b0b',
  },
  acento: '#33d10a',
  fuentes: {
    titulos: 'Barlow Condensed',
    texto: 'Inter',
  },

  hero: { imagen: '' },

  pasos: [
    'Diseño sin cargo.',
    'Envíos a todo el país.',
  ],

  stockCsvUrl: '',
}

export const CATEGORIAS = []
export const ENVIOS = [{ id: 'retiro', nombre: 'Retiro', detalle: 'La Plata', precio: 0 }]

// ───────── COTIZADOR DEPORTIVO (plantel) ─────────
export const COTIZADOR = {
  prendas: ['Camisetas', 'Shorts', 'Medias', 'Arquero', 'Musculosas', 'Pecheras', 'Buzos', 'Camperas'],
  paraQuien: ['Club o equipo', 'Equipo femenino', 'Infantiles / escuelita', 'Liga o torneo', 'Fútbol 5 con amigos', 'Empresa / evento'],
  talles: ['4', '6', '8', '10', '12', '14', 'XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL'],
  pedidoMinimo: 6,
}

// Tabla de talles orientativa (ancho y largo en cm)
export const TABLA_TALLES = [
  ['XS', 46, 66], ['S', 49, 69], ['M', 52, 72], ['L', 55, 74],
  ['XL', 58, 76], ['XXL', 61, 78], ['XXXL', 64, 80],
]
export const TABLA_TALLES_NOTA = 'Medidas orientativas de camiseta sublimada. Para niños: talles 4 a 14.'

export const PRECIOS_EJEMPLO = {
  Camisetas: 21000,
  Shorts: 14000,
  Medias: 6500,
  Arquero: 26000,
  Musculosas: 19000,
  Pecheras: 7500,
  Buzos: 38000,
  Camperas: 52000,
}
