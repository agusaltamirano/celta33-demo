import { useEffect, useMemo, useRef, useState } from 'react'
import { STORE } from '../config'
import { useDiseno } from '../context/DisenoContext'
import { generarImagenDiseno } from '../lib/imagenDiseno'
import EnviarDiseno from './EnviarDiseno'
import { P_ISO, ISO_W, ISO_H } from './Logo'

// ════════════════════════════════════════════════════════════════
//  Configurador de camisetas: modelo → diseño → colores → escudo y textos
// ════════════════════════════════════════════════════════════════

const MODELOS = [
  { id: 'musculosa', nombre: 'Musculosa' },
  { id: 'corta', nombre: 'Camiseta' },
  { id: 'larga', nombre: 'Manga larga' },
  { id: 'buzo', nombre: 'Buzo con capucha' },
]

// Tipos de cuello (el buzo lleva capucha)
const CUELLOS = [
  { id: 'v', nombre: 'Cuello en V' },
  { id: 'redondo', nombre: 'Cuello redondo' },
  { id: 'polo', nombre: 'Cuello polo', soloConMangas: true },
]

// Nombre del equipo al pecho: tipografías inspiradas en camisetas de la NBA
const FUENTES_EQUIPO = [
  { id: 'miami', nombre: 'Miami', google: 'Yellowtail', familia: "'Yellowtail', cursive", ancho: 0.5 },
  { id: 'boston', nombre: 'Boston', google: 'Graduate', familia: "'Graduate', serif", ancho: 0.78 },
  { id: 'losangeles', nombre: 'Los Ángeles', google: 'Anton', familia: "'Anton', sans-serif", ancho: 0.52, italica: true },
  { id: 'chicago', nombre: 'Chicago', google: 'Alfa Slab One', familia: "'Alfa Slab One', serif", ancho: 0.78 },
  { id: 'brooklyn', nombre: 'Brooklyn', google: 'Bebas Neue', familia: "'Bebas Neue', sans-serif", ancho: 0.45 },
  { id: 'goldenstate', nombre: 'Golden State', google: 'Squada One', familia: "'Squada One', sans-serif", ancho: 0.5 },
  { id: 'phoenix', nombre: 'Phoenix', google: 'Racing Sans One', familia: "'Racing Sans One', sans-serif", ancho: 0.62 },
  { id: 'milwaukee', nombre: 'Milwaukee', google: 'Holtwood One SC', familia: "'Holtwood One SC', serif", ancho: 0.95 },
  { id: 'toronto', nombre: 'Toronto', google: 'Black Ops One', familia: "'Black Ops One', sans-serif", ancho: 0.72 },
  { id: 'denver', nombre: 'Denver', google: 'Bungee', familia: "'Bungee', sans-serif", ancho: 0.8 },
]
const getFuenteEquipo = (id) => FUENTES_EQUIPO.find((f) => f.id === id) || FUENTES_EQUIPO[0]

const CATEGORIAS_DISENO = ['Clubes del mundo', 'Fútbol clásico', 'Fútbol moderno', 'Minimalistas', 'Básquet']

const DISENOS = [
  // Fútbol clásico
  { id: 'bastones', nombre: 'Bastones', cat: 'Fútbol clásico' },
  { id: 'rayas', nombre: 'Rayas', cat: 'Fútbol clásico' },
  { id: 'rayasFinas', nombre: 'Rayas finas', cat: 'Fútbol clásico' },
  { id: 'aros', nombre: 'Aros', cat: 'Fútbol clásico' },
  { id: 'arosFinos', nombre: 'Aros finos', cat: 'Fútbol clásico' },
  { id: 'franjaAncha', nombre: 'Franja al pecho', cat: 'Fútbol clásico' },
  { id: 'dobleFranja', nombre: 'Doble franja', cat: 'Fútbol clásico' },
  { id: 'banda', nombre: 'Banda cruzada', cat: 'Fútbol clásico' },
  { id: 'bandaInv', nombre: 'Banda invertida', cat: 'Fútbol clásico' },
  { id: 'bandaRibete', nombre: 'Banda con ribete', cat: 'Fútbol clásico' },
  { id: 'v', nombre: 'V al pecho', cat: 'Fútbol clásico' },
  { id: 'chevron', nombre: 'Chevrones', cat: 'Fútbol clásico' },
  { id: 'tiraCentral', nombre: 'Tira central', cat: 'Fútbol clásico' },
  { id: 'panelAncho', nombre: 'Pechera ancha', cat: 'Fútbol clásico' },
  { id: 'mitades', nombre: 'Mitades', cat: 'Fútbol clásico' },
  { id: 'cuarteado', nombre: 'Cuarteado', cat: 'Fútbol clásico' },
  { id: 'cuadros', nombre: 'Cuadros', cat: 'Fútbol clásico' },
  { id: 'dameroFino', nombre: 'Damero', cat: 'Fútbol clásico' },
  { id: 'cruzNordica', nombre: 'Cruz nórdica', cat: 'Fútbol clásico' },
  { id: 'tresTiras', nombre: 'Tres tiras', cat: 'Fútbol clásico' },
  { id: 'mitadHorizontal', nombre: 'Pecho y hombros', cat: 'Fútbol clásico' },
  { id: 'corteDiagonal', nombre: 'Corte diagonal', cat: 'Fútbol clásico' },
  { id: 'franja', nombre: 'Franja (movible)', cat: 'Fútbol clásico' },
  // Fútbol moderno
  { id: 'mosaico', nombre: 'Mosaico', cat: 'Fútbol moderno' },
  { id: 'topografico', nombre: 'Topográfico', cat: 'Fútbol moderno' },
  { id: 'escoces', nombre: 'Escocés', cat: 'Fútbol moderno' },
  { id: 'pixel', nombre: 'Pixelado', cat: 'Fútbol moderno' },
  { id: 'bastonesDegrade', nombre: 'Bastones degradé', cat: 'Fútbol moderno' },
  { id: 'arosDegrade', nombre: 'Aros degradé', cat: 'Fútbol moderno' },
  { id: 'rombos', nombre: 'Rombos', cat: 'Fútbol moderno' },
  { id: 'escamas', nombre: 'Escamas', cat: 'Fútbol moderno' },
  { id: 'geometrico', nombre: 'Geométrico', cat: 'Fútbol moderno' },
  { id: 'diagonales', nombre: 'Diagonales', cat: 'Fútbol moderno' },
  { id: 'sunburst', nombre: 'Sunburst', cat: 'Fútbol moderno' },
  { id: 'zigzag', nombre: 'Zigzag', cat: 'Fútbol moderno' },
  { id: 'ondas', nombre: 'Ondas', cat: 'Fútbol moderno' },
  { id: 'puntos', nombre: 'Halftone', cat: 'Fútbol moderno' },
  { id: 'pinceladas', nombre: 'Pinceladas', cat: 'Fútbol moderno' },
  { id: 'camuflaje', nombre: 'Camuflaje', cat: 'Fútbol moderno' },
  { id: 'rayo', nombre: 'Rayo', cat: 'Fútbol moderno' },
  { id: 'llamas', nombre: 'Llamas', cat: 'Fútbol moderno' },
  { id: 'degrade', nombre: 'Degradé', cat: 'Fútbol moderno' },
  // Minimalistas
  { id: 'liso', nombre: 'Liso', cat: 'Minimalistas' },
  { id: 'lineaPecho', nombre: 'Línea al pecho', cat: 'Minimalistas' },
  { id: 'ribete', nombre: 'Ribete lateral', cat: 'Minimalistas' },
  { id: 'canesu', nombre: 'Canesú', cat: 'Minimalistas' },
  { id: 'cintura', nombre: 'Banda inferior', cat: 'Minimalistas' },
  { id: 'filete', nombre: 'Filete diagonal', cat: 'Minimalistas' },
  { id: 'cuartos', nombre: 'Paneles laterales', cat: 'Minimalistas' },
  { id: 'laterales', nombre: 'Laterales', cat: 'Minimalistas' },
  // Básquet
  { id: 'lateralTriple', nombre: 'Lateral triple', cat: 'Básquet' },
  { id: 'panelLateral', nombre: 'Panel curvo', cat: 'Básquet' },
  { id: 'pinstripes', nombre: 'Pinstripes', cat: 'Básquet' },
  { id: 'estrellas', nombre: 'Estrellas laterales', cat: 'Básquet' },
  { id: 'barrasEstrellas', nombre: 'Barras y estrellas', cat: 'Básquet' },
  { id: 'retro', google: 'Bungee', nombre: 'Retro 90s', cat: 'Básquet' },
  { id: 'arcoiris', nombre: 'Arcoíris', cat: 'Básquet' },
  { id: 'fiesta', nombre: 'Fiesta', cat: 'Básquet' },
  { id: 'atardecer', nombre: 'Atardecer', cat: 'Básquet' },
  { id: 'garras', nombre: 'Garras', cat: 'Básquet' },
  { id: 'montanas', nombre: 'Montañas', cat: 'Básquet' },
  { id: 'bosque', nombre: 'Bosque', cat: 'Básquet' },
  { id: 'arlequin', nombre: 'Arlequín', cat: 'Básquet' },
  { id: 'panal', nombre: 'Panal', cat: 'Básquet' },
]

// ───────── Inspiradas en clubes de todo el mundo (solo colores y diseño, sin escudos oficiales) ─────────
const B = '#f5f5f2', N = '#151515', R = '#d62828', AM = '#16213e', AZ = '#1d3fa8', AMA = '#f5c518', VE = '#1f7a3f'
const k = (id, nombre, region, diseno, cuerpo, dis, cuello, numeros, mangas = cuerpo, cuelloTipo = 'redondo') =>
  ({ id, nombre, region, diseno, cuelloTipo, colores: { cuerpo, diseno: dis, mangas, cuello, numeros } })
export const REGIONES = ['Argentina', 'Sudamérica', 'Europa', 'Selecciones']
export const CLUBES_MUNDO = [
  k('estudiantes', 'Estudiantes LP', 'Argentina', 'rayas', B, R, R, N),
  k('gimnasia', 'Gimnasia LP', 'Argentina', 'franjaAncha', B, AM, AM, AM),
  k('boca', 'Boca', 'Argentina', 'franjaAncha', '#0b2a6f', AMA, AMA, AMA, '#0b2a6f', 'v'),
  k('river', 'River', 'Argentina', 'banda', B, R, R, N),
  k('racing', 'Racing', 'Argentina', 'bastones', B, '#6cb4e4', '#16213e', AM),
  k('independiente', 'Independiente', 'Argentina', 'liso', R, R, B, B, R, 'v'),
  k('sanlorenzo', 'San Lorenzo', 'Argentina', 'bastones', AM, '#c8102e', '#c8102e', B),
  k('velez', 'Vélez', 'Argentina', 'v', B, AZ, AZ, AZ),
  k('central', 'Rosario Central', 'Argentina', 'bastones', AZ, AMA, AMA, B),
  k('newells', "Newell's", 'Argentina', 'mitades', R, N, N, B),
  k('talleres', 'Talleres', 'Argentina', 'rayas', B, AM, AM, AM),
  k('banfield', 'Banfield', 'Argentina', 'rayas', B, VE, VE, N),
  k('lanus', 'Lanús', 'Argentina', 'liso', '#7a1f2b', '#7a1f2b', B, B),
  k('huracan', 'Huracán', 'Argentina', 'liso', B, R, R, R),
  k('belgrano', 'Belgrano', 'Argentina', 'liso', '#4fb3e8', '#4fb3e8', B, AM),
  k('platense', 'Platense', 'Argentina', 'franjaAncha', B, '#5a3a22', '#5a3a22', '#5a3a22'),
  k('penarol', 'Peñarol', 'Sudamérica', 'bastones', N, AMA, AMA, B),
  k('nacional', 'Nacional', 'Sudamérica', 'liso', B, AZ, AZ, AZ, B, 'polo'),
  k('flamengo', 'Flamengo', 'Sudamérica', 'aros', N, R, R, B),
  k('fluminense', 'Fluminense', 'Sudamérica', 'rayas', '#7a1f2b', VE, B, B),
  k('palmeiras', 'Palmeiras', 'Sudamérica', 'liso', VE, VE, B, B),
  k('colocolo', 'Colo-Colo', 'Sudamérica', 'liso', B, N, N, N),
  k('alianza', 'Alianza Lima', 'Sudamérica', 'rayas', B, AM, AM, AM),
  k('barcelona', 'Barcelona', 'Europa', 'bastones', '#a50044', '#004d98', '#f5c518', AMA),
  k('realmadrid', 'Real Madrid', 'Europa', 'liso', B, '#c9a227', '#c9a227', AM),
  k('juventus', 'Juventus', 'Europa', 'rayas', B, N, N, N),
  k('milan', 'Milan', 'Europa', 'rayas', '#c8102e', N, N, B),
  k('inter', 'Inter', 'Europa', 'rayas', AZ, N, N, B),
  k('atletico', 'Atlético Madrid', 'Europa', 'rayas', B, R, AM, AM),
  k('ajax', 'Ajax', 'Europa', 'panelAncho', B, R, R, N),
  k('celtic', 'Celtic', 'Europa', 'aros', B, '#018749', '#018749', '#018749'),
  k('celtavigo', 'Celta de Vigo', 'Europa', 'liso', '#8ac3ee', '#8ac3ee', R, AM),
  k('psg', 'PSG', 'Europa', 'tiraCentral', '#0e2a5c', R, R, B),
  k('liverpool', 'Liverpool', 'Europa', 'liso', '#c8102e', '#c8102e', B, B),
  k('city', 'Manchester City', 'Europa', 'liso', '#6cabdd', '#6cabdd', AM, AM),
  k('dortmund', 'Dortmund', 'Europa', 'liso', AMA, AMA, N, N),
  k('napoli', 'Napoli', 'Europa', 'liso', '#12a0d7', '#12a0d7', B, B),
  k('galatasaray', 'Galatasaray', 'Europa', 'mitades', '#a50021', '#f5a01a', '#f5a01a', B),
  k('argentina', 'Argentina', 'Selecciones', 'bastones', B, '#75aadb', N, AM),
  k('brasil', 'Brasil', 'Selecciones', 'liso', '#f5d000', '#f5d000', VE, VE),
  k('uruguay', 'Uruguay', 'Selecciones', 'liso', '#5cb3e6', '#5cb3e6', B, B),
  k('croacia', 'Croacia', 'Selecciones', 'dameroFino', B, R, R, AM),
  k('peru', 'Perú', 'Selecciones', 'banda', B, R, R, R),
  k('colombia', 'Colombia', 'Selecciones', 'liso', '#f5d000', '#f5d000', AZ, AZ),
  k('alemania', 'Alemania', 'Selecciones', 'liso', B, N, N, N),
  k('francia', 'Francia', 'Selecciones', 'liso', AM, AM, R, B),
  k('holanda', 'Países Bajos', 'Selecciones', 'liso', '#f26b1d', '#f26b1d', N, N),
  k('mexico', 'México', 'Selecciones', 'liso', VE, VE, B, B),
  k('dinamarca', 'Dinamarca', 'Selecciones', 'cruzNordica', R, B, B, B),
]

const PALETA = [
  { nombre: 'Negro', hex: '#151515' },
  { nombre: 'Blanco', hex: '#f5f5f2' },
  { nombre: 'Gris', hex: '#8a8d91' },
  { nombre: 'Rojo', hex: '#d62828' },
  { nombre: 'Bordó', hex: '#7a1f2b' },
  { nombre: 'Naranja', hex: '#f26b1d' },
  { nombre: 'Amarillo', hex: '#f5c518' },
  { nombre: 'Dorado', hex: '#c9a227' },
  { nombre: 'Verde Celta', hex: '#33d10a' },
  { nombre: 'Verde flúor', hex: '#a6e22e' },
  { nombre: 'Verde', hex: '#1f7a3f' },
  { nombre: 'Celeste', hex: '#4fb3e8' },
  { nombre: 'Turquesa', hex: '#1fb5c9' },
  { nombre: 'Celeste neón', hex: '#1fe3df' },
  { nombre: 'Azul', hex: '#1d3fa8' },
  { nombre: 'Azul marino', hex: '#16213e' },
  { nombre: 'Violeta', hex: '#6a3fb5' },
  { nombre: 'Lila', hex: '#b9a3f0' },
  { nombre: 'Rosa', hex: '#f08ab4' },
]

const ZONAS = [
  { id: 'cuerpo', nombre: 'Cuerpo' },
  { id: 'diseno', nombre: 'Diseño' },
  { id: 'mangas', nombre: 'Mangas', soloConMangas: true },
  { id: 'cuello', nombre: 'Cuello y puños' },
  { id: 'numeros', nombre: 'Números y textos' },
]

const PASOS = ['Modelo', 'Diseño', 'Colores', 'Equipo y números']

// Tipografías para nombre y número (se cargan solo cuando se usa el configurador)
const FUENTES_NUM = [
  { id: 'clasica', google: 'Bebas Neue', nombre: 'Clásica', familia: "'Bebas Neue', var(--display)", ancho: 0.5 },
  { id: 'bloque', google: 'Anton', nombre: 'Bloque', familia: "'Anton', var(--display)", ancho: 0.55 },
  { id: 'college', google: 'Graduate', nombre: 'College', familia: "'Graduate', serif", ancho: 0.75 },
  { id: 'moderna', google: 'Russo One', nombre: 'Moderna', familia: "'Russo One', sans-serif", ancho: 0.7 },
  { id: 'deportiva', google: 'Teko', nombre: 'Deportiva', familia: "'Teko', var(--display)", ancho: 0.5, peso: 600 },
  { id: 'retro', nombre: 'Retro', familia: "'Bungee', sans-serif", ancho: 0.8 },
  { id: 'militar', google: 'Black Ops One', nombre: 'Militar', familia: "'Black Ops One', sans-serif", ancho: 0.75 },
]
const FUENTES_URL = 'https://fonts.googleapis.com/css2?family=Alfa+Slab+One&family=Anton&family=Bebas+Neue&family=Black+Ops+One&family=Bungee&family=Graduate&family=Holtwood+One+SC&family=Racing+Sans+One&family=Righteous&family=Russo+One&family=Squada+One&family=Teko:wght@600&family=Yellowtail&display=swap'
const BORDES = [
  { id: 'contorno', nombre: 'Contorno fino' },
  { id: 'doble', nombre: 'Borde de color' },
  { id: 'sombra', nombre: 'Sombra' },
  { id: 'ninguno', nombre: 'Sin borde' },
]
const getFuente = (id) => FUENTES_NUM.find((f) => f.id === id) || FUENTES_NUM[0]

// Número con la tipografía, tamaño y borde elegidos
function Numero({ texto, x, y, size, d, maxAncho }) {
  const { fuente, borde } = d.numEstilo
  const f = getFuente(fuente)
  const { cuerpo, cuello, numeros } = d.colores
  const estimado = size * f.ancho * String(texto).length
  const comun = {
    x, y, textAnchor: 'middle', dominantBaseline: 'central',
    style: { fontFamily: f.familia, fontWeight: f.peso || 400, fontSize: size },
    ...(estimado > maxAncho ? { textLength: maxAncho, lengthAdjust: 'spacingAndGlyphs' } : {}),
  }
  const grosor = Math.max(2, size / 40)
  return (
    <>
      {borde === 'sombra' && <text {...comun} x={x + size / 28} y={y + size / 28} fill={cuello}>{texto}</text>}
      <text
        {...comun}
        fill={numeros}
        stroke={borde === 'contorno' ? cuerpo : borde === 'doble' ? cuello : 'none'}
        strokeWidth={borde === 'doble' ? grosor * 2.2 : grosor}
        strokeLinejoin="round"
        paintOrder="stroke"
      >
        {texto}
      </text>
    </>
  )
}

const nombreColor = (hex) => PALETA.find((c) => c.hex.toLowerCase() === hex.toLowerCase())?.nombre || hex.toUpperCase()

// ───────── Formas (lienzo 400 × 440) ─────────
const CUERPO = {
  corta: 'M165 38 Q200 64 235 38 L292 56 L362 122 L326 158 L284 128 L286 386 Q200 398 114 386 L116 128 L74 158 L38 122 L108 56 Z',
  larga: 'M165 38 Q200 64 235 38 L292 56 Q334 78 348 134 L374 302 L334 310 L302 178 L286 150 L286 386 Q200 398 114 386 L114 150 L98 178 L66 310 L26 302 L52 134 Q66 78 108 56 Z',
  musculosa: 'M158 30 Q200 84 242 30 L264 30 Q268 112 302 142 L302 386 Q200 398 98 386 L98 142 Q132 112 136 30 Z',
  buzo: 'M165 38 Q200 64 235 38 L296 58 Q340 80 352 136 L378 300 L336 310 L304 182 L292 158 L294 388 Q200 398 106 388 L108 158 L96 182 L64 310 L22 300 L48 136 Q60 80 104 58 Z',
}
// Escote de cada modelo según el tipo de cuello: [tramo del contorno, línea del ribete]
const ESCOTE_BASE = { corta: 'Q200 64 235 38', larga: 'Q200 64 235 38', buzo: 'Q200 64 235 38', musculosa: 'Q200 84 242 30' }
function escote(modelo, cuello) {
  const m = modelo === 'musculosa'
  const [x1, x2, y] = m ? [158, 242, 30] : [165, 235, 38]
  if (cuello === 'v') return { tramo: `L200 ${m ? 96 : 84} ${x2} ${y}`, ribete: `M${x1} ${y} L200 ${m ? 96 : 84} L${x2} ${y}` }
  if (cuello === 'polo' && !m) return { tramo: 'Q200 54 235 38', ribete: 'M165 38 Q200 54 235 38' }
  return { tramo: ESCOTE_BASE[modelo], ribete: `M${x1} ${y} ${ESCOTE_BASE[modelo]}` }
}
const ESCOTE_ESPALDA = { corta: 'Q200 48 235 38', larga: 'Q200 48 235 38', buzo: 'Q200 48 235 38', musculosa: 'Q200 46 242 30' }
const formaCon = (modelo, cuello, vista = 'frente') =>
  CUERPO[modelo].replace(ESCOTE_BASE[modelo], vista === 'espalda' ? ESCOTE_ESPALDA[modelo] : escote(modelo, cuello).tramo)
const MANGA = {
  corta: 'M108 56 L38 122 L74 158 L116 128 L118 92 Z',
  larga: 'M108 56 Q66 78 52 134 L26 302 L66 310 L98 178 L114 150 L118 92 Z',
  buzo: 'M104 58 Q60 80 48 136 L22 300 L64 310 L96 182 L108 158 L112 96 Z',
}
const PUNO = { corta: 'M38 122 L74 158', larga: 'M26 302 L66 310', buzo: 'M22 300 L64 310' }
const ESPEJO = 'translate(400 0) scale(-1 1)'
const SHORT = 'M34 8 H266 L290 188 Q228 204 166 194 L150 92 L134 194 Q72 204 10 188 Z'
const PANTALON = 'M44 8 H256 L272 300 Q246 312 212 306 L156 104 L144 104 L88 306 Q54 312 28 300 Z'

// Trazos fijos para que el diseño no cambie en cada render

const estrella = (cx, cy, r) =>
  Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5
    const rr = i % 2 ? r * 0.45 : r
    return `${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`
  }).join(' ')
const mezcla = (a, b, pct) => `color-mix(in srgb, ${a} ${pct}%, ${b})`


// Curvas de nivel (diseño topográfico) y triángulos del mosaico: fijos para que no cambien en cada render
const TOPO = Array.from({ length: 16 }, (_, i) => {
  const r = 18 + i * 26
  const pts = Array.from({ length: 49 }, (_, j) => {
    const a = (j / 48) * Math.PI * 2
    const rr = r * (1 + 0.13 * Math.sin(3 * a + i * 0.7) + 0.07 * Math.cos(5 * a - i))
    return `${(300 + rr * Math.cos(a)).toFixed(1)},${(130 + rr * 0.85 * Math.sin(a)).toFixed(1)}`
  })
  return 'M' + pts.join(' L') + 'Z'
})
const MOSAICO = (() => {
  const t = []
  const op = [0.7, 0.4, 0.16, 0.55, 0.28, 0.06, 0.48, 0.2]
  for (let f = 0; f < 10; f++)
    for (let c = 0; c < 9; c++) {
      const x = c * 50 - 10, y = f * 48, dx = ((f * 3 + c) % 3) * 6 - 6
      t.push([`${x},${y} ${x + 50 + dx},${y} ${x + dx},${y + 48}`, op[(f * 5 + c * 3) % 8]])
      t.push([`${x + 50 + dx},${y} ${x + 50},${y + 48} ${x + dx},${y + 48}`, op[(f * 7 + c * 5 + 3) % 8]])
    }
  return t
})()

const FRANJA = { pos: 35, grosor: 56, angulo: 0 }

const PINCELADAS = [
  [40, 70, 260, 40, 26], [120, 150, 380, 110, 18], [-10, 230, 200, 200, 30], [180, 260, 420, 250, 22],
  [20, 330, 240, 300, 16], [150, 380, 400, 360, 28], [60, 120, 150, 100, 10], [250, 190, 330, 175, 12],
]
const CAMU = [
  [70, 60, 60, 34, 20], [250, 90, 70, 40, -25], [150, 180, 80, 36, 10], [320, 230, 60, 44, 35], [60, 260, 66, 40, -15],
  [200, 320, 80, 38, 25], [90, 390, 70, 34, 5], [300, 380, 64, 40, -30], [170, 70, 40, 24, 60], [30, 160, 40, 28, 40],
]

function Patron({ diseno, c, base, c3, uid, ancho = 400, alto = 440, franja = FRANJA, corto = false }) {
  const m = ancho / 2 // centro
  switch (diseno) {
    case 'lineaPecho':
      return corto ? null : <rect x="0" y="168" width={ancho} height="7" fill={c} />
    case 'ribete':
      return (
        <>
          <rect x={corto ? 18 : 118} y="0" width="7" height={alto} fill={c} />
          <rect x={corto ? ancho - 25 : ancho - 125} y="0" width="7" height={alto} fill={c} />
        </>
      )
    case 'canesu':
      return corto ? null : <path d="M0 0 H400 V96 Q200 126 0 96 Z" fill={c} />
    case 'cintura':
      return corto ? <rect x="0" y={alto - 34} width={ancho} height="34" fill={c} /> : <rect x="0" y="336" width={ancho} height="70" fill={c} />
    case 'filete':
      return corto ? null : <polygon points="120,260 300,120 300,132 120,272" fill={c} />
    case 'franjaAncha':
      return corto ? null : <rect x="0" y="116" width={ancho} height="76" fill={c} />
    case 'franja': {
      if (corto) return null
      const y = 90 + (franja.pos / 100) * 240
      return (
        <rect x="-200" y={y - franja.grosor / 2} width="800" height={franja.grosor} fill={c}
          transform={`rotate(${franja.angulo} 200 ${y})`} />
      )
    }
    case 'v':
      return corto ? null : <polygon points="108,40 160,40 200,140 240,40 292,40 200,216" fill={c} />
    case 'bastones':
      return Array.from({ length: Math.ceil(ancho / 100) + 1 }, (_, i) => <rect key={i} x={m - 25 + (i - Math.ceil(ancho / 200)) * 100} y="0" width="50" height={alto} fill={c} />)
    case 'aros':
      return Array.from({ length: 8 }, (_, i) => <rect key={i} x="0" y={i * 64 + 30} width={ancho} height="32" fill={c} />)
    case 'tiraCentral':
      return <rect x={m - 52} y="0" width="104" height={alto} fill={c} />
    case 'cuartos':
      return (
        <>
          <rect x="0" y="0" width={m} height={corto ? alto : 210} fill={c} />
          {!corto && <rect x={m} y="210" width={m} height={alto - 210} fill={c} />}
        </>
      )
    case 'pinstripes':
      return Array.from({ length: Math.ceil(ancho / 16) }, (_, i) => <rect key={i} x={i * 16 + 6} y="0" width="2.5" height={alto} fill={c} opacity=".85" />)
    case 'retro':
      return corto ? (
        <>
          <rect x="0" y={alto - 56} width={ancho} height="14" fill={c} />
          <rect x="0" y={alto - 40} width={ancho} height="14" fill={c3} />
        </>
      ) : (
        <>
          <rect x="0" y="150" width={ancho} height="18" fill={c} />
          <rect x="0" y="172" width={ancho} height="18" fill={c3} />
          <rect x="0" y="194" width={ancho} height="18" fill={c} />
        </>
      )
    case 'sunburst':
      return Array.from({ length: 12 }, (_, i) => {
        const cx = m, cy = alto + 60, R = 900
        const a1 = Math.PI + (i * Math.PI) / 12, a2 = Math.PI + ((i + 0.5) * Math.PI) / 12
        return <polygon key={i} points={`${cx},${cy} ${cx + R * Math.cos(a1)},${cy + R * Math.sin(a1)} ${cx + R * Math.cos(a2)},${cy + R * Math.sin(a2)}`} fill={c} opacity=".85" />
      })
    case 'lateralTriple': {
      const xs = corto ? [14, ancho - 44] : [96, ancho - 126]
      return xs.map((x) => (
        <g key={x}>
          <rect x={x} y="0" width="30" height={alto} fill={c} />
          <rect x={x + 11} y="0" width="8" height={alto} fill={c3} />
        </g>
      ))
    }
    case 'estrellas': {
      const xs = corto ? [32, ancho - 32] : [128, ancho - 128]
      const ys = corto ? [60, 100, 140, 180] : [170, 215, 260, 305, 350]
      return xs.flatMap((x) => ys.map((y) => <polygon key={`${x}-${y}`} points={estrella(x, y, corto ? 10 : 12)} fill={c} />))
    }
    case 'barrasEstrellas': {
      const y0 = corto ? alto - 70 : 160
      return (
        <>
          {[0, 1, 2].map((i) => <rect key={i} x="0" y={y0 + i * 24} width={ancho} height="13" fill={c} />)}
          {!corto && [m - 44, m, m + 44].map((x) => <polygon key={x} points={estrella(x, 138, 11)} fill={c3} />)}
        </>
      )
    }
    case 'arcoiris': {
      const y0 = corto ? alto - 80 : 140
      return [0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x="0" y={y0 + i * 15} width={ancho} height="15" fill={mezcla(c, c3, 100 - i * 25)} />
      ))
    }
    case 'diagonales':
      return [0, 24, 48].map((o, i) => (
        <line key={o} x1={corto ? -20 : 40} y1={(corto ? 0 : 50) + o} x2={ancho + 20} y2={(corto ? alto * 0.9 : 360) + o} stroke={i === 1 ? c3 : c} strokeWidth="11" />
      ))
    case 'fiesta':
      return [0, 1, 2].map((i) => {
        const o = i * 34
        const yA = (corto ? alto * 0.75 : 270) + o, yB = (corto ? alto * 0.15 : 70) + o
        return <polygon key={i} points={`0,${yA} ${ancho},${yB} ${ancho},${yB + 26} 0,${yA + 26}`} fill={[c, c3, mezcla(c, c3, 50)][i]} />
      })
    case 'atardecer':
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-atar`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor={base} />
              <stop offset=".55" stopColor={c} />
              <stop offset="1" stopColor={c3} />
            </linearGradient>
          </defs>
          <rect width={ancho} height={alto} fill={`url(#${uid}-atar)`} />
        </>
      )
    case 'garras':
      return [-38, 0, 38].map((o) => (
        <line key={o} x1={(corto ? 30 : 150) + o} y1={corto ? 40 : 150} x2={(corto ? 110 : 270) + o} y2={corto ? 190 : 330}
          stroke={c} strokeWidth={corto ? 9 : 14} strokeLinecap="round" />
      ))
    case 'llamas': {
      const fondo = corto ? alto : 392
      let d = `M0 ${fondo}`
      for (let i = 0; i < Math.ceil(ancho / 40); i++) {
        const x = i * 40, h = (i % 2 ? 90 : 150) * (corto ? 0.6 : 1)
        d += ` Q${x + 6} ${fondo - h * 0.5} ${x + 20} ${fondo - h} Q${x + 26} ${fondo - h * 0.45} ${x + 40} ${fondo}`
      }
      return <path d={d + ' Z'} fill={c} />
    }
    case 'montanas':
      return (
        <g transform={corto ? `translate(0 ${alto - 110}) scale(${ancho / 400} .55)` : 'translate(0 214)'}>
          <polygon points="0,200 0,110 60,50 110,100 180,0 240,85 300,25 360,95 400,55 400,200" fill={c} />
          <polygon points="180,0 160,30 172,26 182,38 196,24" fill={c3} />
          <polygon points="300,25 284,48 296,44 304,54 314,44" fill={c3} />
          <polygon points="0,200 0,150 80,110 150,150 230,105 320,150 400,120 400,200" fill={mezcla(c, base, 60)} />
        </g>
      )
    case 'bosque': {
      const fondo = corto ? alto : 392
      return Array.from({ length: Math.ceil(ancho / 44) }, (_, i) => {
        const x = i * 44, h = (i % 2 ? 100 : 140) * (corto ? 0.55 : 1)
        return <polygon key={i} points={`${x - 6},${fondo} ${x + 22},${fondo - h} ${x + 50},${fondo}`} fill={i % 3 ? c : mezcla(c, base, 65)} />
      })
    }
    case 'arlequin':
      return Array.from({ length: Math.ceil(alto / 35) + 1 }, (_, f) =>
        f % 2
          ? null
          : Array.from({ length: Math.ceil(ancho / 50) + 1 }, (_, k) => {
              const cx = k * 50 + (f % 4 ? 25 : 0), cy = f * 35
              return <polygon key={`${f}-${k}`} points={`${cx},${cy - 35} ${cx + 25},${cy} ${cx},${cy + 35} ${cx - 25},${cy}`} fill={c} />
            })
      )
    case 'panal': {
      const r = 22, w = r * Math.sqrt(3)
      return Array.from({ length: Math.ceil(alto / (r * 1.5)) + 1 }, (_, f) =>
        Array.from({ length: Math.ceil(ancho / w) + 1 }, (_, k) => {
          const cx = k * w + (f % 2 ? w / 2 : 0), cy = f * r * 1.5
          const pts = Array.from({ length: 6 }, (_, i) => {
            const a = Math.PI / 6 + (i * Math.PI) / 3
            return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`
          }).join(' ')
          return <polygon key={`${f}-${k}`} points={pts} fill="none" stroke={c} strokeWidth="4" />
        })
      )
    }
    case 'panelLateral':
      return (
        <>
          <path d={`M0 0 H${corto ? 40 : 140} Q${corto ? 70 : 110} ${alto / 2} ${corto ? 40 : 150} ${alto} H0 Z`} fill={c} />
          <path d={`M${ancho} 0 H${ancho - (corto ? 40 : 140)} Q${ancho - (corto ? 70 : 110)} ${alto / 2} ${ancho - (corto ? 40 : 150)} ${alto} H${ancho} Z`} fill={c} />
        </>
      )
    case 'rayas':
      return Array.from({ length: 8 }, (_, i) => <rect key={i} x={20 + i * 56} y="0" width="28" height={alto} fill={c} />)
    case 'rayasFinas':
      return Array.from({ length: 20 }, (_, i) => <rect key={i} x={i * 22} y="0" width="8" height={alto} fill={c} />)
    case 'banda':
      return <polygon points={`60,0 150,0 ${ancho - 40},${alto} ${ancho - 130},${alto}`} fill={c} />
    case 'mitades':
      return <rect x={ancho / 2} y="0" width={ancho / 2} height={alto} fill={c} />
    case 'laterales':
      return (
        <>
          <rect x="100" y="0" width="34" height={alto} fill={c} />
          <rect x={ancho - 134} y="0" width="34" height={alto} fill={c} />
        </>
      )
    case 'zigzag':
      return Array.from({ length: 7 }, (_, i) => (
        <polyline key={i} points={Array.from({ length: 12 }, (_, k) => `${k * 40},${30 + i * 66 + (k % 2 ? 26 : 0)}`).join(' ')}
          fill="none" stroke={c} strokeWidth="16" strokeLinejoin="miter" />
      ))
    case 'rayo':
      return <polygon points="0,170 170,120 140,200 400,120 400,190 230,240 260,170 0,250" fill={c} />
    case 'ondas':
      return Array.from({ length: 8 }, (_, i) => {
        const y = 20 + i * 56
        return <path key={i} d={`M-20 ${y} q 30 -24 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0`} fill="none" stroke={c} strokeWidth="12" />
      })
    case 'puntos':
      return Array.from({ length: 20 }, (_, f) =>
        Array.from({ length: 19 }, (_, k) => {
          const r = Math.max(0, 11 - f * 0.62)
          return r > 0.4 ? <circle key={`${f}-${k}`} cx={k * 22 + (f % 2 ? 11 : 0)} cy={f * 22 + 8} r={r} fill={c} /> : null
        })
      )
    case 'cuadros':
      return Array.from({ length: 9 }, (_, f) =>
        Array.from({ length: 8 }, (_, k) => ((f + k) % 2 ? <rect key={`${f}-${k}`} x={k * 50} y={f * 50} width="50" height="50" fill={c} /> : null))
      )
    case 'geometrico':
      return Array.from({ length: 8 }, (_, f) =>
        Array.from({ length: 8 }, (_, k) => (
          <polygon key={`${f}-${k}`} points={`${k * 56},${f * 60} ${k * 56 + 56},${f * 60} ${k * 56 + ((f + k) % 2 ? 0 : 56)},${f * 60 + 60}`} fill={c} opacity={(f * 3 + k) % 4 === 0 ? 1 : 0.55} />
        ))
      )
    case 'pinceladas':
      return PINCELADAS.map(([x1, y1, x2, y2, w], i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={c} strokeWidth={w} strokeLinecap="round" opacity={i % 3 ? 0.9 : 0.6} />
      ))
    case 'camuflaje':
      return CAMU.map(([cx, cy, rx, ry, rot], i) => (
        <ellipse key={i} cx={cx} cy={cy} rx={rx} ry={ry} transform={`rotate(${rot} ${cx} ${cy})`} fill={i % 2 ? c : `color-mix(in srgb, ${c} 50%, ${base})`} />
      ))
    case 'degrade':
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-deg`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={base} />
              <stop offset="1" stopColor={c} />
            </linearGradient>
          </defs>
          <rect width={ancho} height={alto} fill={`url(#${uid}-deg)`} />
        </>
      )
    // ───── Fútbol ─────
    case 'arosFinos':
      return Array.from({ length: 24 }, (_, i) => <rect key={i} x="0" y={i * 20 + 4} width={ancho} height="9" fill={c} />)
    case 'dobleFranja':
      return corto ? <rect x="0" y={alto - 40} width={ancho} height="12" fill={c} /> : (
        <>
          <rect x="0" y="128" width={ancho} height="30" fill={c} />
          <rect x="0" y="172" width={ancho} height="30" fill={c} />
        </>
      )
    case 'bandaInv':
      return <polygon points={`${ancho - 60},0 ${ancho - 150},0 40,${alto} 130,${alto}`} fill={c} />
    case 'bandaRibete':
      return (
        <>
          <polygon points={`46,0 164,0 ${ancho - 26},${alto} ${ancho - 144},${alto}`} fill={c3} />
          <polygon points={`60,0 150,0 ${ancho - 40},${alto} ${ancho - 130},${alto}`} fill={c} />
        </>
      )
    case 'chevron':
      return corto ? null : Array.from({ length: 4 }, (_, i) => (
        <polyline key={i} points={`-10,${70 + i * 86} ${m},${150 + i * 86} ${ancho + 10},${70 + i * 86}`} fill="none" stroke={c} strokeWidth="24" />
      ))
    case 'panelAncho':
      return corto ? null : <rect x={m - 78} y="0" width="156" height={alto} fill={c} />
    case 'cuarteado':
      return corto ? <rect x={m} y="0" width={m} height={alto} fill={c} /> : (
        <>
          <rect x="0" y="0" width={m} height="214" fill={c} />
          <rect x={m} y="214" width={m} height={alto} fill={c} />
        </>
      )
    case 'dameroFino':
      return Array.from({ length: Math.ceil(alto / 26) }, (_, f) =>
        Array.from({ length: Math.ceil(ancho / 26) }, (_, k) => ((f + k) % 2 ? <rect key={`${f}-${k}`} x={k * 26} y={f * 26} width="26" height="26" fill={c} /> : null))
      )
    case 'cruzNordica':
      return corto ? null : (
        <>
          <rect x="126" y="0" width="44" height={alto} fill={c} />
          <rect x="0" y="168" width={ancho} height="44" fill={c} />
        </>
      )
    case 'tresTiras': {
      if (corto) return [0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={14 + i * 13} y="20" width="7" height={alto} fill={c} />
          <rect x={ancho - 21 - i * 13} y="20" width="7" height={alto} fill={c} />
        </g>
      ))
      const lineas = [0, 1, 2].map((i) => <line key={i} x1={176 - i * 4} y1={40 + i * 13} x2={30} y2={124 + i * 13} stroke={c} strokeWidth="7" />)
      return (
        <>
          {lineas}
          <g transform={`translate(${ancho} 0) scale(-1 1)`}>{lineas}</g>
        </>
      )
    }
    case 'mitadHorizontal':
      return corto ? null : <path d={`M0 0 H${ancho} V176 Q${m} 196 0 176 Z`} fill={c} />
    case 'corteDiagonal':
      return <polygon points={`0,0 ${ancho},0 ${ancho},${alto * 0.28} 0,${alto * 0.78}`} fill={c} />
    case 'mosaico':
      return MOSAICO.map(([pts, o], i) => <polygon key={i} points={pts} fill={c} opacity={o} />)
    case 'topografico':
      return TOPO.map((d, i) => <path key={i} d={d} fill="none" stroke={c} strokeWidth={i % 4 === 0 ? 5 : 2.5} opacity={i % 4 === 0 ? 0.95 : 0.7} />)
    case 'escoces':
      return (
        <>
          {Array.from({ length: 5 }, (_, i) => <rect key={`v${i}`} x={i * 100 + 10} y="0" width="46" height={alto} fill={c} opacity=".55" />)}
          {Array.from({ length: 5 }, (_, i) => <rect key={`h${i}`} x="0" y={i * 100 + 10} width={ancho} height="46" fill={c} opacity=".55" />)}
          {Array.from({ length: 5 }, (_, i) => <rect key={`l${i}`} x={i * 100 + 76} y="0" width="5" height={alto} fill={c3} opacity=".55" />)}
          {Array.from({ length: 5 }, (_, i) => <rect key={`m${i}`} x="0" y={i * 100 + 76} width={ancho} height="5" fill={c3} opacity=".55" />)}
        </>
      )
    case 'pixel':
      return Array.from({ length: 22 }, (_, f) =>
        Array.from({ length: 20 }, (_, k) =>
          (f * 7 + k * 13 + ((f * k) % 5)) % 11 < 10 - f * 0.55 ? <rect key={`${f}-${k}`} x={k * 20} y={f * 20} width="20" height="20" fill={c} opacity={(f + k) % 3 ? 1 : 0.6} /> : null
        )
      )
    case 'bastonesDegrade':
    case 'arosDegrade':
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-fade`} x1="0" y1="0" x2={diseno === 'arosDegrade' ? 1 : 0} y2={diseno === 'arosDegrade' ? 0 : 1}>
              <stop offset="0" stopColor="#fff" />
              <stop offset=".85" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
            <mask id={`${uid}-mask`}><rect width={ancho} height={alto} fill={`url(#${uid}-fade)`} /></mask>
          </defs>
          <g mask={`url(#${uid}-mask)`}>
            {diseno === 'arosDegrade'
              ? Array.from({ length: 8 }, (_, i) => <rect key={i} x="0" y={i * 64 + 30} width={ancho} height="32" fill={c} />)
              : Array.from({ length: Math.ceil(ancho / 100) + 1 }, (_, i) => <rect key={i} x={m - 25 + (i - Math.ceil(ancho / 200)) * 100} y="0" width="50" height={alto} fill={c} />)}
          </g>
        </>
      )
    case 'rombos':
      return Array.from({ length: 7 }, (_, f) =>
        Array.from({ length: 8 }, (_, k) => {
          const cx = k * 60 + (f % 2 ? 30 : 0), cy = f * 80
          return <polygon key={`${f}-${k}`} points={`${cx},${cy - 40} ${cx + 30},${cy} ${cx},${cy + 40} ${cx - 30},${cy}`} fill={c} opacity={(f + k) % 2 ? 0.9 : 0.35} />
        })
      )
    case 'escamas':
      return Array.from({ length: 16 }, (_, f) =>
        Array.from({ length: 12 }, (_, k) => (
          <path key={`${f}-${k}`} d={`M${k * 40 - (f % 2 ? 20 : 0)} ${f * 30} a20 20 0 0 0 40 0`} fill="none" stroke={c} strokeWidth="4" opacity={1 - f * 0.045} />
        ))
      )
    default:
      return null
  }
}

function Sombras({ uid, ancho = 400, alto = 440 }) {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-sombra`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity=".24" />
          <stop offset=".22" stopColor="#000" stopOpacity="0" />
          <stop offset=".78" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".24" />
        </linearGradient>
        <linearGradient id={`${uid}-brillo`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".2" />
          <stop offset=".35" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width={ancho} height={alto} fill={`url(#${uid}-sombra)`} />
      <rect width={ancho} height={alto} fill={`url(#${uid}-brillo)`} />
    </>
  )
}

// ───────── Marca CELTA33 (el isotipo de la espada) ─────────
export function MarcaL3({ x, y, escala = 1, color = '#f5f5f2' }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${escala * 0.024}) translate(${-ISO_W / 2} ${-ISO_H / 2})`}>
      <path fill={color} fillRule="evenodd" d={P_ISO} />
    </g>
  )
}

// Nombre del equipo al pecho (recto o en arco, como en la NBA)
function NombreEquipo({ d, uid, y = 196 }) {
  const f = getFuenteEquipo(d.equipoFuente)
  const texto = d.equipoTexto.trim()
  if (!texto) return null
  const ancho = d.modelo === 'musculosa' ? 172 : 164
  const size = 44 * (d.equipoTam / 100)
  const estimado = size * f.ancho * texto.length
  const { cuerpo, cuello, numeros } = d.colores
  const estilo = { fontFamily: f.familia, fontSize: size, fontStyle: f.italica ? 'italic' : 'normal' }
  const ajuste = { textLength: Math.min(estimado, ancho), lengthAdjust: 'spacingAndGlyphs' }
  const capas = (contenido) => (
    <>
      <text {...ajuste} textAnchor="middle" style={estilo} fill={cuello} stroke={cuello} strokeWidth={size / 9} strokeLinejoin="round">{contenido(true)}</text>
      <text {...ajuste} textAnchor="middle" style={estilo} fill={numeros} stroke={cuerpo} strokeWidth={size / 30} paintOrder="stroke">{contenido(false)}</text>
    </>
  )
  if (d.equipoArco) {
    const curva = `M${200 - ancho / 2 - 10} ${y + 18} Q200 ${y - 34} ${200 + ancho / 2 + 10} ${y + 18}`
    return (
      <>
        <defs><path id={`${uid}-arco`} d={curva} /></defs>
        {capas(() => <textPath href={`#${uid}-arco`} startOffset="50%">{texto}</textPath>)}
      </>
    )
  }
  return <g transform={`translate(200 ${y + size * 0.35})`}>{capas(() => texto)}</g>
}

// Capucha, bolsillo y cordones del buzo
function DetallesBuzo({ d, vista }) {
  const { cuerpo, mangas, cuello } = d.colores
  if (vista === 'espalda') {
    return <path d="M146 54 Q146 6 200 4 Q254 6 254 54 Q200 78 146 54 Z" fill={mangas} stroke="rgba(0,0,0,.3)" strokeWidth="2" />
  }
  return (
    <>
      <path d="M140 62 Q138 8 200 4 Q262 8 260 62 Q236 44 200 84 Q164 44 140 62 Z" fill={mangas} stroke="rgba(0,0,0,.3)" strokeWidth="2" />
      <path d="M158 54 Q170 26 200 22 Q230 26 242 54 Q220 48 200 76 Q180 48 158 54 Z" fill="rgba(0,0,0,.35)" />
      <path d="M190 84 Q186 120 188 150 M210 84 Q214 120 212 150" stroke={cuello} strokeWidth="4" strokeLinecap="round" fill="none" />
      <circle cx="188" cy="152" r="4" fill={cuello} /><circle cx="212" cy="152" r="4" fill={cuello} />
      <path d="M136 298 H264 L284 372 H116 Z" fill={cuerpo} stroke="rgba(0,0,0,.35)" strokeWidth="2" />
      <path d="M136 298 L120 360 M264 298 L280 360" stroke="rgba(0,0,0,.25)" strokeWidth="2" />
    </>
  )
}


// ───────── Vista realista: pliegues, textura de tela, costuras y volumen ─────────
// La trama sigue siendo SVG (colores exactos); esto solo agrega la "foto" encima.
const COSTURAS = {
  corta: 'M108 56 L118 92 L116 128',
  larga: 'M108 56 L118 92 L114 150',
  buzo: 'M104 58 L112 96 L108 158',
  musculosa: '',
}
const DOBLADILLO = { corta: 'M116 376 Q200 388 284 376', larga: 'M116 376 Q200 388 284 376', musculosa: 'M100 376 Q200 388 300 376', buzo: '' }

export function RealismoDefs({ uid, semilla = 7 }) {
  return (
    <defs>
      {/* La trama se ondula apenas, como la tela puesta */}
      <filter id={`${uid}-pl`} x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.0045 0.011" numOctaves="1" seed={semilla} result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale="5" xChannelSelector="R" yChannelSelector="G" />
        <feGaussianBlur stdDeviation="0.55" />
      </filter>
      {/* Pliegues: trazos difuminados de luz y sombra */}
      <filter id={`${uid}-blur`} x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="7" />
      </filter>
      <filter id={`${uid}-blur3`} x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="11" />
      </filter>
      <filter id={`${uid}-blur2`} x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="3" />
      </filter>
      {/* Tejido tipo malla deportiva */}
      <pattern id={`${uid}-malla`} width="3.2" height="3.2" patternUnits="userSpaceOnUse">
        <circle cx="0.8" cy="0.8" r="0.55" fill="#000" />
        <circle cx="2.4" cy="2.4" r="0.55" fill="#000" />
      </pattern>
      <radialGradient id={`${uid}-axila`} cx=".5" cy=".5" r=".5">
        <stop offset="0" stopColor="#000" stopOpacity=".3" />
        <stop offset="1" stopColor="#000" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={`${uid}-caida`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#000" stopOpacity="0" />
        <stop offset=".72" stopColor="#000" stopOpacity="0" />
        <stop offset="1" stopColor="#000" stopOpacity=".18" />
      </linearGradient>
    </defs>
  )
}

// Pliegues dibujados a mano (lienzo 400 × 402)
const PLIEGUES_OSCUROS = [
  ['M128 150 Q162 205 148 278', 16], ['M272 150 Q238 210 252 282', 16],
  ['M150 318 Q162 356 154 396', 12], ['M238 312 Q248 352 242 396', 12], ['M196 300 Q204 344 198 396', 8],
  ['M118 200 Q124 260 118 330', 10], ['M282 200 Q276 262 284 330', 10],
]
const PLIEGUES_CLAROS = [
  ['M142 104 Q152 178 138 252', 26], ['M214 128 Q228 228 214 334', 30], ['M262 236 Q272 300 262 380', 20],
]
const PLIEGUES_MANGA = [['M62 112 Q84 100 104 112', 10, 'claro'], ['M76 144 Q94 134 112 140', 9, 'oscuro']]

function RealismoCapas({ uid, modelo }) {
  const costura = COSTURAS[modelo]
  const dobladillo = DOBLADILLO[modelo]
  const hilo = { fill: 'none', stroke: 'rgba(0,0,0,.3)', strokeWidth: 1.2, strokeDasharray: '3 2.4', strokeLinecap: 'round' }
  const traza = (lista, color, op) =>
    lista.map(([d, w], i) => <path key={i} d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" opacity={op} />)
  const mangas = modelo === 'corta'
  return (
    <>
      <g filter={`url(#${uid}-blur)`} style={{ mixBlendMode: 'multiply' }}>
        {traza(PLIEGUES_OSCUROS, '#000', 0.22)}
        {mangas && [0, 1].map((k) => (
          <path key={k} d={PLIEGUES_MANGA[1][0]} transform={k ? ESPEJO : undefined} fill="none" stroke="#000" strokeWidth={PLIEGUES_MANGA[1][1]} strokeLinecap="round" opacity=".2" />
        ))}
      </g>
      <g filter={`url(#${uid}-blur3)`} style={{ mixBlendMode: 'screen' }}>
        {traza(PLIEGUES_CLAROS, '#fff', 0.16)}
        {mangas && [0, 1].map((k) => (
          <path key={k} d={PLIEGUES_MANGA[0][0]} transform={k ? ESPEJO : undefined} fill="none" stroke="#fff" strokeWidth={PLIEGUES_MANGA[0][1]} strokeLinecap="round" opacity=".18" />
        ))}
      </g>
      {/* sombra del cuello sobre la tela */}
      <path d="M168 46 Q200 76 232 46" fill="none" stroke="#000" strokeWidth="7" opacity=".22" filter={`url(#${uid}-blur2)`} />
      <rect width="400" height="440" fill={`url(#${uid}-malla)`} opacity=".08" />
      <rect width="400" height="440" fill={`url(#${uid}-caida)`} />
      {modelo !== 'musculosa' && (
        <>
          <ellipse cx="118" cy="140" rx="30" ry="42" fill={`url(#${uid}-axila)`} />
          <ellipse cx="282" cy="140" rx="30" ry="42" fill={`url(#${uid}-axila)`} />
        </>
      )}
      {costura && (
        <>
          <path d={costura} {...hilo} />
          <path d={costura} {...hilo} transform={ESPEJO} />
        </>
      )}
      {dobladillo && <path d={dobladillo} {...hilo} />}
    </>
  )
}

// ───────── Camiseta ─────────
export function Camiseta({ d, vista = 'frente', uid, mini = false, real = !mini }) {
  const { cuerpo, diseno, mangas, cuello, numeros } = d.colores
  const forma = formaCon(d.modelo, d.cuelloTipo, mini ? 'frente' : vista)
  const conMangas = d.modelo !== 'musculosa'
  const esBuzo = d.modelo === 'buzo'
  const conEquipo = Boolean(d.equipoTexto?.trim())
  return (
    <svg viewBox="0 0 400 402" className={mini ? 'dis-mini' : 'dis-svg'} aria-hidden={mini || undefined}>
      <defs>
        <clipPath id={`${uid}-clip`}><path d={forma} /></clipPath>
        <clipPath id={`${uid}-escudo`}><path d="M0 0 H40 V24 Q40 42 20 52 Q0 42 0 24 Z" /></clipPath>
      </defs>
      {real && <RealismoDefs uid={uid} semilla={vista === 'espalda' ? 11 : 7} />}
      <g clipPath={`url(#${uid}-clip)`}>
        <g filter={real ? `url(#${uid}-pl)` : undefined}>
        <rect width="400" height="440" fill={cuerpo} />
        <Patron diseno={d.diseno} c={diseno} base={cuerpo} c3={numeros} uid={uid} franja={d.franja} />
        {conMangas && (
          <>
            <path d={MANGA[d.modelo]} fill={mangas} opacity={mangas === cuerpo ? 0 : 1} />
            <path d={MANGA[d.modelo]} fill={mangas} opacity={mangas === cuerpo ? 0 : 1} transform={ESPEJO} />
          </>
        )}
        {!mini && vista === 'frente' && (
          <>
            <g transform={`translate(${d.escudoPos.x - 20 * (d.escudoPos.tam / 100)} ${d.escudoPos.y - 26 * (d.escudoPos.tam / 100)}) scale(${d.escudoPos.tam / 100})`}>
              {d.escudo ? (
                <image href={d.escudo} x="0" y="0" width="40" height="52" preserveAspectRatio="xMidYMid meet" />
              ) : (
                <>
                  <path d="M0 0 H40 V24 Q40 42 20 52 Q0 42 0 24 Z" fill={numeros} opacity=".95" />
                  <path d="M7 7 H33 V24 Q33 36 20 43 Q7 36 7 24 Z" fill="none" stroke={cuerpo} strokeWidth="2" />
                </>
              )}
            </g>
            {!esBuzo && <MarcaL3 x={d.escudoPos.x < 200 ? 250 : 150} y={128} escala={0.85} color={numeros} />}
            {conEquipo && <NombreEquipo d={d} uid={uid} y={esBuzo ? 214 : 196} />}
            {d.sponsor && (
              <text x="200" y={conEquipo ? (esBuzo ? 282 : 338) : 236} textAnchor="middle" className="dis-sponsor" fill={numeros}
                style={conEquipo ? { fontSize: 26 } : undefined}
                textLength={d.sponsor.length > 9 ? (conEquipo ? 120 : 176) : undefined} lengthAdjust="spacingAndGlyphs">
                {d.sponsor.toUpperCase()}
              </text>
            )}
            {d.numero && d.numDonde.frente && !esBuzo && (
              <Numero texto={d.numero} x={conEquipo ? 200 : 200} y={conEquipo ? 274 : 290} size={(conEquipo ? 64 : 34) * (d.numEstilo.tamano / 100)} d={d} maxAncho={conEquipo ? 110 : 80} />
            )}
          </>
        )}
        {!mini && vista === 'espalda' && (
          <>
            {d.nombre && (
              <text x="200" y={126 + d.numEstilo.altura} textAnchor="middle" fill={numeros}
                style={{ fontFamily: getFuente(d.numEstilo.fuente).familia, fontWeight: getFuente(d.numEstilo.fuente).peso || 400, fontSize: 38, letterSpacing: '.05em' }}
                textLength={d.nombre.length * 38 * getFuente(d.numEstilo.fuente).ancho > 160 ? 160 : undefined} lengthAdjust="spacingAndGlyphs">
                {d.nombre.toUpperCase()}
              </text>
            )}
            {d.numDonde.espalda && <Numero texto={d.numero || '10'} x={200} y={250 + d.numEstilo.altura} size={170 * (d.numEstilo.tamano / 100)} d={d} maxAncho={158} />}
          </>
        )}
        {esBuzo && <rect x="0" y="372" width="400" height="30" fill={cuello} opacity=".9" />}
        </g>
        <Sombras uid={uid} />
        {real && <RealismoCapas uid={uid} modelo={d.modelo} />}
      </g>
      {esBuzo && !mini && <DetallesBuzo d={d} vista={vista} />}
      {esBuzo && mini && <path d="M140 62 Q138 8 200 4 Q262 8 260 62 Q236 44 200 84 Q164 44 140 62 Z" fill={mangas} />}
      {conMangas && (
        <>
          <path d={PUNO[d.modelo]} stroke={cuello} strokeWidth="9" strokeLinecap="round" />
          <path d={PUNO[d.modelo]} stroke={cuello} strokeWidth="9" strokeLinecap="round" transform={ESPEJO} />
        </>
      )}
      {d.modelo === 'musculosa' ? (
        <>
          <path d="M136 30 Q132 112 98 142" fill="none" stroke={cuello} strokeWidth="8" strokeLinecap="round" />
          <path d="M264 30 Q268 112 302 142" fill="none" stroke={cuello} strokeWidth="8" strokeLinecap="round" />
          <path d={vista === 'frente' ? escote('musculosa', d.cuelloTipo).ribete : 'M158 30 Q200 46 242 30'} fill="none" stroke={cuello} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        </>
      ) : esBuzo ? null : (
        <>
          <path d={vista === 'frente' ? escote(d.modelo, d.cuelloTipo).ribete : 'M165 38 Q200 48 235 38'} fill="none" stroke={cuello} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
          {d.cuelloTipo === 'polo' && vista === 'frente' && (
            <>
              <path d="M165 38 L150 60 L186 74 L200 50 Z" fill={cuello} stroke="rgba(0,0,0,.3)" strokeWidth="1.5" strokeLinejoin="round" />
              <path d="M235 38 L250 60 L214 74 L200 50 Z" fill={cuello} stroke="rgba(0,0,0,.3)" strokeWidth="1.5" strokeLinejoin="round" />
              <rect x="194" y="50" width="12" height="48" fill={cuello} opacity=".85" />
              <circle cx="200" cy="66" r="2.6" fill={cuerpo} /><circle cx="200" cy="84" r="2.6" fill={cuerpo} />
            </>
          )}
          {d.cuelloTipo === 'polo' && vista === 'espalda' && <path d="M165 38 Q200 30 235 38 L232 50 Q200 42 168 50 Z" fill={cuello} />}
        </>
      )}
      <path d={forma} fill="none" stroke="rgba(0,0,0,.35)" strokeWidth="2" />
    </svg>
  )
}

// ───────── Short (para el conjunto) ─────────
export function Short({ d, vista, uid, real = false }) {
  const { cuerpo, diseno, cuello, numeros } = d.colores
  if (d.modelo === 'buzo') {
    // Pantalón de abrigo (va con el buzo)
    return (
      <svg viewBox="0 0 300 320" className="dis-short dis-pantalon" aria-hidden="true">
        <defs><clipPath id={`${uid}-pclip`}><path d={PANTALON} /></clipPath></defs>
        <g clipPath={`url(#${uid}-pclip)`}>
          <rect width="300" height="320" fill={cuerpo} />
          <rect x="0" y="0" width="300" height="22" fill={cuello} />
          <rect x="0" y="288" width="300" height="24" fill={cuello} opacity=".9" />
          <polygon points="52,22 64,22 100,288 86,288" fill={diseno} />
          <polygon points="248,22 236,22 200,288 214,288" fill={diseno} />
          {vista === 'frente' && <MarcaL3 x={90} y={70} escala={0.75} color={numeros} />}
          <Sombras uid={`${uid}-p`} ancho={300} alto={320} />
        </g>
        <path d={PANTALON} fill="none" stroke="rgba(0,0,0,.35)" strokeWidth="2" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 300 210" className="dis-short" aria-hidden="true">
      <defs><clipPath id={`${uid}-sclip`}><path d={SHORT} /></clipPath></defs>
      {real && <RealismoDefs uid={`${uid}-r`} semilla={vista === 'espalda' ? 5 : 3} />}
      <g clipPath={`url(#${uid}-sclip)`}>
        <rect width="300" height="210" fill={cuerpo} />
        <Patron diseno={d.diseno} c={diseno} base={cuerpo} c3={numeros} uid={`${uid}-s`} ancho={300} alto={210} franja={d.franja} corto />
        <rect x="0" y="0" width="300" height="20" fill={cuello} />
        <polygon points="16,20 34,20 52,204 26,204" fill={diseno} opacity={d.diseno === 'liso' ? 1 : 0} />
        <polygon points="284,20 266,20 248,204 274,204" fill={diseno} opacity={d.diseno === 'liso' ? 1 : 0} />
        {vista === 'frente' && d.numero && d.numDonde.short && (
          <Numero texto={d.numero} x={80} y={156} size={38 * (d.numEstilo.tamano / 100)} d={d} maxAncho={70} />
        )}
        {vista === 'frente' && <MarcaL3 x={226} y={168} escala={0.75} color={numeros} />}
        <Sombras uid={`${uid}-s`} ancho={300} alto={210} />
        {real && (
          <>
            <g filter={`url(#${uid}-r-blur)`} style={{ mixBlendMode: 'multiply' }}>
              <g>
                <path d="M150 96 Q146 140 136 190" fill="none" stroke="#000" strokeWidth="12" opacity=".2" />
                <path d="M150 96 Q156 140 166 190" fill="none" stroke="#000" strokeWidth="12" opacity=".2" />
                <path d="M60 40 Q70 110 62 190" fill="none" stroke="#000" strokeWidth="10" opacity=".14" />
                <path d="M240 40 Q230 110 238 190" fill="none" stroke="#000" strokeWidth="10" opacity=".14" />
              </g>
            </g>
            <g filter={`url(#${uid}-r-blur3)`} style={{ mixBlendMode: 'screen' }}>
              <path d="M96 40 Q104 110 96 186" fill="none" stroke="#fff" strokeWidth="24" opacity=".16" />
              <path d="M206 40 Q214 110 206 186" fill="none" stroke="#fff" strokeWidth="24" opacity=".16" />
            </g>
            <rect width="300" height="210" fill={`url(#${uid}-r-malla)`} opacity=".08" />
            <path d="M14 186 Q72 198 134 188 M166 188 Q228 198 286 186" fill="none" stroke="rgba(0,0,0,.3)" strokeWidth="1.2" strokeDasharray="3 2.4" />
            <path d="M6 24 H294" fill="none" stroke="rgba(0,0,0,.3)" strokeWidth="1.2" strokeDasharray="3 2.4" />
          </>
        )}
      </g>
      <path d={SHORT} fill="none" stroke="rgba(0,0,0,.35)" strokeWidth="2" />
    </svg>
  )
}

// ───────── Medias (van con el conjunto de fútbol) ─────────
export function Medias({ d, uid, className = 'dis-medias' }) {
  const { cuerpo, diseno, cuello } = d.colores
  const MEDIA = 'M18 4 H62 V150 Q62 166 74 172 L96 182 Q108 190 102 204 Q98 212 84 210 L30 200 Q14 196 16 178 L18 150 Z'
  return (
    <svg viewBox="0 0 230 216" className={className} aria-hidden="true">
      <defs><clipPath id={`${uid}-mclip`}><path d={MEDIA} /></clipPath></defs>
      {[0, 1].map((i) => (
        <g key={i} transform={i ? 'translate(120 0)' : undefined}>
          <g clipPath={`url(#${uid}-mclip)`}>
            <rect width="120" height="216" fill={cuerpo} />
            <rect x="0" y="0" width="120" height="22" fill={cuello} />
            <rect x="0" y="40" width="120" height="10" fill={diseno} />
            <rect x="0" y="56" width="120" height="10" fill={diseno} />
            <path d="M0 196 Q60 168 120 196 V216 H0 Z" fill="rgba(0,0,0,.12)" />
            <rect x="0" y="0" width="16" height="216" fill="rgba(0,0,0,.14)" />
          </g>
          <path d={MEDIA} fill="none" stroke="rgba(0,0,0,.35)" strokeWidth="2" />
        </g>
      ))}
    </svg>
  )
}

function Paleta({ valor, onChange, etiqueta }) {
  return (
    <div className="dis-swatches">
      {PALETA.map((c) => (
        <button key={c.hex} type="button" className={valor === c.hex ? 'activo' : ''} style={{ background: c.hex }}
          onClick={() => onChange(c.hex)} aria-label={c.nombre} title={c.nombre} />
      ))}
      <label className="dis-custom" title="Otro color">
        <input type="color" value={valor} onChange={(e) => onChange(e.target.value)} aria-label={`Otro color para ${etiqueta}`} />
        <span>+</span>
      </label>
    </div>
  )
}

export const INICIAL = {
  modelo: 'corta',
  cuelloTipo: 'v',
  diseno: 'mosaico',
  colores: { cuerpo: '#151515', diseno: '#33d10a', mangas: '#151515', cuello: '#33d10a', numeros: '#f5f5f2' },
  equipoTexto: '',
  equipoFuente: 'chicago',
  equipoTam: 100,
  equipoArco: false,
  conjunto: true,
  franja: FRANJA,
  escudo: null,
  sponsor: 'Tu sponsor',
  nombre: 'TOMI',
  numero: '9',
  numEstilo: { fuente: 'bloque', tamano: 100, borde: 'contorno', altura: 0 },
  escudoPos: { x: 250, y: 132, tam: 100 },
  numDonde: { espalda: true, frente: true, short: true },
  medias: true,
  inspiracion: '',
}

const azar = (arr) => arr[Math.floor(Math.random() * arr.length)]

export default function Disenador() {
  const { diseno: disenoCompartido, setDiseno, plantilla, setPlantilla } = useDiseno()
  const [d, setD] = useState(INICIAL)
  const [paso, setPaso] = useState(0)
  const [zona, setZona] = useState('cuerpo')
  const [catDiseno, setCatDiseno] = useState('Clubes del mundo')
  const [vista, setVista] = useState('frente')
  const [region, setRegion] = useState(REGIONES[0])
  const [realista, setRealista] = useState(true)
  const [inclinacion, setInclinacion] = useState({ x: 0, y: 0 })
  useEffect(() => {
    if (document.getElementById('fuentes-numeros')) return
    const l = document.createElement('link')
    l.id = 'fuentes-numeros'
    l.rel = 'stylesheet'
    l.href = FUENTES_URL
    document.head.appendChild(l)
  }, [])
  const setNum = (k, v) => {
    setD((p) => ({ ...p, numEstilo: { ...p.numEstilo, [k]: v } }))
    setVista('espalda')
  }
  const setEscudo = (cambios) => {
    setD((p) => ({ ...p, escudoPos: { ...p.escudoPos, ...cambios } }))
    setVista('frente')
  }
  const set = (k, v) => setD((p) => ({ ...p, [k]: v }))
  const aplicarClub = (club) => {
    setD((p) => ({ ...p, diseno: club.diseno, cuelloTipo: p.modelo === 'musculosa' && club.cuelloTipo === 'polo' ? 'redondo' : club.cuelloTipo, colores: { ...club.colores }, inspiracion: club.nombre }))
    setVista('frente')
  }
  // Modelo elegido desde el catálogo o la vidriera
  useEffect(() => {
    if (!plantilla) return
    setD((p) => ({ ...p, ...plantilla, colores: { ...plantilla.colores } }))
    const cat = DISENOS.find((x) => x.id === plantilla.diseno)?.cat
    if (cat) setCatDiseno(plantilla.inspiracion && CLUBES_MUNDO.some((c) => c.nombre === plantilla.inspiracion) ? 'Clubes del mundo' : cat)
    setPaso(1)
    setVista('frente')
    setPlantilla(null)
    requestAnimationFrame(() => document.getElementById('disenador')?.scrollIntoView({ behavior: 'smooth' }))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [plantilla])
  const setColor = (z, v) =>
    setD((p) => {
      const colores = { ...p.colores, [z]: v }
      // Si las mangas iban igual que el cuerpo, que lo sigan
      if (z === 'cuerpo' && p.colores.mangas === p.colores.cuerpo) colores.mangas = v
      return { ...p, colores }
    })

  const conMangas = d.modelo !== 'musculosa'
  const zonas = ZONAS.filter((z) => (z.soloConMangas ? conMangas : true) && (z.id === 'diseno' ? d.diseno !== 'liso' || d.conjunto : true))

  const sorprendeme = () => {
    const [a, b, c] = [...PALETA].sort(() => Math.random() - 0.5)
    const nuevo = azar(DISENOS.filter((x) => x.id !== d.diseno && x.id !== 'liso'))
    setCatDiseno(nuevo.cat)
    setD((p) => ({
      ...p,
      diseno: nuevo.id,
      franja: { pos: Math.round(Math.random() * 100), grosor: 30 + Math.round(Math.random() * 60), angulo: Math.round((Math.random() - 0.5) * 50) },
      colores: { cuerpo: a.hex, diseno: b.hex, mangas: Math.random() > 0.6 ? b.hex : a.hex, cuello: c.hex, numeros: c.hex },
    }))
  }

  const subirEscudo = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const r = new FileReader()
    r.onload = () => {
      set('escudo', r.result)
      setVista('frente')
    }
    r.readAsDataURL(file)
  }

  // Inclinación 3D siguiendo el mouse
  const tarjeta = useRef(null)
  const onMove = (e) => {
    if (e.pointerType !== 'mouse') return
    const r = tarjeta.current.getBoundingClientRect()
    setInclinacion({ x: ((e.clientY - r.top) / r.height - 0.5) * -10, y: ((e.clientX - r.left) / r.width - 0.5) * 24 })
  }
  const inicioX = useRef(null)
  const girar = () => setVista((v) => (v === 'frente' ? 'espalda' : 'frente'))

  // Resumen del diseño (se usa en WhatsApp y en el cotizador)
  const resumen = useMemo(() => {
    const c = d.colores
    return [
      `Prenda: ${MODELOS.find((m) => m.id === d.modelo).nombre}${d.conjunto ? (d.modelo === 'buzo' ? ' + pantalón/short' : d.medias ? ' + short + medias' : ' + short') : ''}`,
      d.inspiracion ? `Inspiración: ${d.inspiracion}` : null,
      d.modelo !== 'buzo' ? `Cuello: ${CUELLOS.find((c) => c.id === d.cuelloTipo)?.nombre.replace('Cuello ', '')}` : null,
      d.equipoTexto.trim() ? `Nombre al pecho: ${d.equipoTexto.trim()} (estilo ${getFuenteEquipo(d.equipoFuente).nombre}, ${d.equipoArco ? 'en arco' : 'recto'})` : null,
      `Diseño: ${DISENOS.find((x) => x.id === d.diseno).nombre}${d.diseno === 'franja' ? ` (altura ${d.franja.pos}%, grosor ${d.franja.grosor}, inclinación ${d.franja.angulo}°)` : ''}`,
      `Cuerpo: ${nombreColor(c.cuerpo)}`,
      d.diseno !== 'liso' ? `Color del diseño: ${nombreColor(c.diseno)}` : null,
      conMangas ? `Mangas: ${nombreColor(c.mangas)}` : null,
      `Cuello y puños: ${nombreColor(c.cuello)}`,
      `Números y textos: ${nombreColor(c.numeros)}`,
      `Escudo: ${d.escudoPos.x === 200 ? 'al centro' : d.escudoPos.x < 200 ? 'lado derecho' : 'lado izquierdo (corazón)'}, tamaño ${d.escudoPos.tam}%`,
      `Número en: ${[d.numDonde.espalda && 'espalda', d.numDonde.frente && 'frente', d.conjunto && d.numDonde.short && 'short'].filter(Boolean).join(', ') || 'sin número'}`,
      `Tipografía del número: ${getFuente(d.numEstilo.fuente).nombre}, tamaño ${d.numEstilo.tamano}%, ${BORDES.find((b) => b.id === d.numEstilo.borde).nombre.toLowerCase()}`,
      d.sponsor && d.sponsor !== INICIAL.sponsor ? `Sponsor: ${d.sponsor}` : null,
    ].filter(Boolean)
  }, [d, conMangas])

  const waUrl = useMemo(() => {
    const lineas = [
      STORE.saludoDisenador || '¡Hola! Armé este diseño en la web y quiero presupuesto:',
      '',
      ...resumen.map((l) => `• ${l}`),
      d.nombre || d.numero ? `• Ejemplo de dorsal: ${[d.nombre, d.numero].filter(Boolean).join(' ')}` : null,
      d.escudo ? '• Escudo: lo cargué en la web, se los mando por acá' : '• Escudo: se los mando por acá',
      '📎 Les adjunto la imagen del diseño.',
      '',
      '¿Cuánto saldría? Somos ___ jugadores.',
    ].filter((l) => l !== null)
    return `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(lineas.join('\n'))}`
  }, [d, resumen])

  const generarImagen = (extra = {}) =>
    generarImagenDiseno({
      titulo: `${STORE.nombre} · Diseño de equipo`,
      resumen: [...resumen, ...(d.nombre || d.numero ? [`Dorsal: ${[d.nombre, d.numero].filter(Boolean).join(' ')}`] : [])],
      familias: [...new Set([getFuente(d.numEstilo.fuente).google, getFuenteEquipo(d.equipoFuente).google, 'Righteous'])].filter((f) => f && f !== 'Bebas Neue'),
      textos: `${`${d.nombre}${d.numero}${d.sponsor}`.toUpperCase()}${d.equipoTexto}${extra.plantel ? extra.plantel.map((j) => `${j.nombre}${j.numero}`).join('').toUpperCase() : ''}`,
      ...extra,
    })

  const datosParaCotizar = () => {
    const colores = [...new Set([d.colores.cuerpo, d.diseno !== 'liso' ? d.colores.diseno : null, d.colores.numeros].filter(Boolean).map(nombreColor))]
    return {
      d,
      resumen,
      prendas: [{ musculosa: 'Musculosas', corta: 'Camisetas', larga: 'Camisetas', buzo: 'Buzos' }[d.modelo], ...(d.conjunto ? [d.modelo === 'buzo' ? 'Pantalones' : 'Shorts'] : []), ...(d.conjunto && d.medias && d.modelo !== 'buzo' ? ['Medias'] : [])],
      colores: colores.join(', '),
      conNombres: Boolean(d.nombre || d.numero),
      equipo: d.equipoTexto.trim(),
      conEscudo: Boolean(d.escudo),
      generar: generarImagen,
    }
  }

  // Si ya pasó al cotizador y vuelve a editar, mantenemos el diseño actualizado
  useEffect(() => {
    if (disenoCompartido) setDiseno(datosParaCotizar())
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [d, resumen])

  const seguirACotizar = () => {
    setDiseno(datosParaCotizar())
    document.getElementById('cotizar')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const rotY = (vista === 'espalda' ? 180 : 0) + inclinacion.y

  return (
    <section className="disenador" id="disenador">
      <div className="container">
        <div className="dis-head">
          <p className="eyebrow">Diseñador online · 100% sublimado</p>
          <h2 className="section-title">Diseñá la camiseta de tu equipo</h2>
          <p className="dis-sub">Arrancá desde un club de cualquier parte del mundo o desde cero: elegí el modelo, el diseño y los colores, subí el escudo y cargá el plantel con nombres, números y talles. El presupuesto se arma solo.</p>
        </div>

        <div className="dis-grid">
          {/* ───── Vista previa ───── */}
          <div className="dis-preview">
            <div className="dis-vistas" role="group" aria-label="Vista">
              {['frente', 'espalda'].map((v) => (
                <button key={v} className={vista === v ? 'activo' : ''} onClick={() => setVista(v)}>
                  {v === 'frente' ? 'Frente' : 'Espalda'}
                </button>
              ))}
            </div>

            <div
              className="dis-escena"
              ref={tarjeta}
              onPointerMove={onMove}
              onPointerLeave={() => setInclinacion({ x: 0, y: 0 })}
              onTouchStart={(e) => (inicioX.current = e.touches[0].clientX)}
              onTouchEnd={(e) => {
                if (inicioX.current !== null && Math.abs(e.changedTouches[0].clientX - inicioX.current) > 40) girar()
                inicioX.current = null
              }}
              onDoubleClick={girar}
            >
              <div className="dis-tarjeta" style={{ transform: `rotateX(${inclinacion.x}deg) rotateY(${rotY}deg)` }}>
                <div className="dis-cara">
                  <Camiseta d={d} vista="frente" uid="cf" real={realista} />
                  {d.conjunto && (
                    <div className="dis-abajo">
                      <Short d={d} vista="frente" uid="sf" real={realista} />
                      {d.medias && d.modelo !== 'buzo' && <Medias d={d} uid="mf" />}
                    </div>
                  )}
                </div>
                <div className="dis-cara dis-dorso">
                  <Camiseta d={d} vista="espalda" uid="ce" real={realista} />
                  {d.conjunto && (
                    <div className="dis-abajo">
                      <Short d={d} vista="espalda" uid="se" real={realista} />
                      {d.medias && d.modelo !== 'buzo' && <Medias d={d} uid="me" />}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="dis-acciones">
              <button className="dis-azar" onClick={girar}>↻ Girar</button>
              <button className="dis-azar" onClick={sorprendeme}>🎲 Sorprendeme</button>
              <button className={'dis-azar' + (realista ? ' on' : '')} onClick={() => setRealista((r) => !r)} aria-pressed={realista}>{realista ? '✨ Vista realista' : '◻ Vista plana'}</button>
            </div>
          </div>

          {/* ───── Panel de pasos ───── */}
          <div className="dis-panel">
            <ol className="dis-pasos">
              {PASOS.map((p, i) => (
                <li key={p}>
                  <button className={paso === i ? 'activo' : i < paso ? 'hecho' : ''} onClick={() => setPaso(i)}>
                    <span>{i < paso ? '✓' : i + 1}</span>
                    {p}
                  </button>
                </li>
              ))}
            </ol>

            <div className="dis-paso" key={paso}>
              {paso === 0 && (
                <>
                  <div className="dis-opciones">
                    {MODELOS.map((m) => (
                      <button key={m.id} className={d.modelo === m.id ? 'activo' : ''}
                        onClick={() => setD((p) => ({ ...p, modelo: m.id, cuelloTipo: m.id === 'musculosa' && p.cuelloTipo === 'polo' ? 'v' : p.cuelloTipo }))}>
                        <Camiseta d={{ ...d, modelo: m.id }} uid={`m-${m.id}`} mini />
                        {m.nombre}
                      </button>
                    ))}
                  </div>
                  {d.modelo !== 'buzo' && (
                    <div className="dis-cuellos">
                      <span className="dis-label">Tipo de cuello</span>
                      <div className="dis-chips">
                        {CUELLOS.filter((c) => !c.soloConMangas || conMangas).map((c) => (
                          <button key={c.id} className={`chip ${d.cuelloTipo === c.id ? 'active' : ''}`}
                            onClick={() => { set('cuelloTipo', c.id); setVista('frente') }}>{c.nombre}</button>
                        ))}
                      </div>
                    </div>
                  )}
                  <label className="dis-switch">
                    <input type="checkbox" checked={d.conjunto} onChange={(e) => set('conjunto', e.target.checked)} />
                    <span className="dis-switch-ui" />
                    {d.modelo === 'buzo' ? 'Con pantalón / short' : 'Conjunto con short'}
                  </label>
                  {d.conjunto && d.modelo !== 'buzo' && (
                    <label className="dis-switch">
                      <input type="checkbox" checked={d.medias} onChange={(e) => set('medias', e.target.checked)} />
                      <span className="dis-switch-ui" />
                      Con medias al tono
                    </label>
                  )}
                </>
              )}

              {paso === 1 && (
                <>
                  <div className="dis-cats" role="tablist">
                    {CATEGORIAS_DISENO.map((cat) => (
                      <button key={cat} role="tab" aria-selected={catDiseno === cat} className={`chip ${catDiseno === cat ? 'active' : ''}`} onClick={() => setCatDiseno(cat)}>
                        {cat}
                      </button>
                    ))}
                  </div>
                  {catDiseno === 'Clubes del mundo' ? (
                    <>
                      <p className="dis-nota">Elegí un club como punto de partida y después cambiale lo que quieras. Son solo colores y diseño, sin escudos oficiales.</p>
                      <div className="dis-regiones" role="tablist">
                        {REGIONES.map((r) => (
                          <button key={r} type="button" className={region === r ? 'on' : ''} onClick={() => setRegion(r)}>{r}</button>
                        ))}
                      </div>
                      <div className="dis-disenos dis-clubes">
                        {CLUBES_MUNDO.filter((c) => c.region === region).map((c) => (
                          <button key={c.id} className={d.inspiracion === c.nombre && d.diseno === c.diseno ? 'activo' : ''} onClick={() => aplicarClub(c)} title={`Inspirada en ${c.nombre}`}>
                            <Camiseta d={{ ...d, diseno: c.diseno, cuelloTipo: d.modelo === 'musculosa' && c.cuelloTipo === 'polo' ? 'redondo' : c.cuelloTipo, colores: c.colores }} uid={`k-${c.id}`} mini />
                            <span>{c.nombre}</span>
                          </button>
                        ))}
                      </div>
                    </>
                  ) : (
                  <div className="dis-disenos">
                    {DISENOS.filter((x) => x.cat === catDiseno).map((x) => (
                      <button key={x.id} className={d.diseno === x.id ? 'activo' : ''} onClick={() => set('diseno', x.id)} title={x.nombre}>
                        <Camiseta d={{ ...d, diseno: x.id }} uid={`p-${x.id}`} mini />
                        <span>{x.nombre}</span>
                      </button>
                    ))}
                  </div>
                  )}
                  {d.diseno === 'franja' && (
                    <div className="dis-sliders">
                      {[
                        ['pos', 'Altura', 0, 100, 1, (v) => (v < 34 ? 'Arriba' : v > 66 ? 'Abajo' : 'Al medio')],
                        ['grosor', 'Grosor', 14, 110, 1, (v) => `${v}`],
                        ['angulo', 'Inclinación', -35, 35, 1, (v) => `${v}°`],
                      ].map(([k, label, min, max, step, fmt]) => (
                        <label key={k} className="dis-slider">
                          <span>{label} <small>{fmt(d.franja[k])}</small></span>
                          <input type="range" min={min} max={max} step={step} value={d.franja[k]}
                            onChange={(e) => set('franja', { ...d.franja, [k]: Number(e.target.value) })} />
                        </label>
                      ))}
                    </div>
                  )}
                </>
              )}

              {paso === 2 && (
                <>
                  <div className="dis-zonas" role="tablist">
                    {zonas.map((z) => (
                      <button key={z.id} role="tab" aria-selected={zona === z.id} className={zona === z.id ? 'activo' : ''} onClick={() => setZona(z.id)}>
                        <i style={{ background: d.colores[z.id] }} />
                        {z.nombre}
                      </button>
                    ))}
                  </div>
                  <p className="dis-label">
                    {zonas.find((z) => z.id === zona)?.nombre ?? 'Cuerpo'} <small>{nombreColor(d.colores[zona])}</small>
                  </p>
                  <Paleta valor={d.colores[zona]} onChange={(v) => setColor(zona, v)} etiqueta={zona} />
                </>
              )}

              {paso === 3 && (
                <>
                  <div className="dis-equipo">
                    <label className="field">
                      <span>Nombre del equipo (pecho)</span>
                      <input value={d.equipoTexto} onChange={(e) => set('equipoTexto', e.target.value.slice(0, 14))} placeholder="Ej: Tempestad" onFocus={() => setVista('frente')} />
                    </label>
                    <span className="dis-label">Tipografía estilo NBA</span>
                    <div className="dis-fuentes-equipo">
                      {FUENTES_EQUIPO.map((f) => (
                        <button key={f.id} className={d.equipoFuente === f.id ? 'activo' : ''} onClick={() => { set('equipoFuente', f.id); setVista('frente') }}>
                          <b style={{ fontFamily: f.familia, fontStyle: f.italica ? 'italic' : 'normal' }}>{(d.equipoTexto.trim() || 'Equipo').slice(0, 9)}</b>
                          <small>Estilo {f.nombre}</small>
                        </button>
                      ))}
                    </div>
                    <div className="dis-num-fila dos">
                      <label className="dis-slider">
                        <span>Tamaño <small>{d.equipoTam}%</small></span>
                        <input type="range" min="70" max="130" value={d.equipoTam} onChange={(e) => { set('equipoTam', Number(e.target.value)); setVista('frente') }} />
                      </label>
                      <div className="dis-chips">
                        {[[false, 'Recto'], [true, 'En arco']].map(([v, n]) => (
                          <button key={n} className={`chip ${d.equipoArco === v ? 'active' : ''}`} onClick={() => { set('equipoArco', v); setVista('frente') }}>{n}</button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="dis-escudo">
                    <div className="dis-escudo-prev">
                      {d.escudo ? <img src={d.escudo} alt="Tu escudo" /> : <span>Sin escudo</span>}
                    </div>
                    <div>
                      <label className="btn btn-primary dis-subir">
                        {d.escudo ? 'Cambiar escudo' : 'Subir escudo o logo'}
                        <input type="file" accept="image/*" onChange={subirEscudo} />
                      </label>
                      {d.escudo && <button className="link" onClick={() => set('escudo', null)}>Quitar</button>}
                      <p className="dis-ayuda">PNG con fondo transparente queda mejor. No se guarda en ningún lado: solo lo ves vos.</p>
                    </div>
                  </div>
                  <div className="dis-escudo-pos">
                    <span className="dis-label">Posición del escudo</span>
                    <div className="dis-chips">
                      {[['Derecha', 150], ['Centro', 200], ['Izquierda', 250]].map(([n, x]) => (
                        <button key={n} className={`chip ${d.escudoPos.x === x ? 'active' : ''}`} onClick={() => setEscudo({ x })}>{n}</button>
                      ))}
                    </div>
                    <div className="dis-num-fila dos">
                      <label className="dis-slider">
                        <span>Altura <small>{d.escudoPos.y < 125 ? 'Arriba' : d.escudoPos.y > 160 ? 'Abajo' : 'Al pecho'}</small></span>
                        <input type="range" min="100" max="200" value={d.escudoPos.y} onChange={(e) => setEscudo({ y: Number(e.target.value) })} />
                      </label>
                      <label className="dis-slider">
                        <span>Tamaño <small>{d.escudoPos.tam}%</small></span>
                        <input type="range" min="60" max="180" value={d.escudoPos.tam} onChange={(e) => setEscudo({ tam: Number(e.target.value) })} />
                      </label>
                    </div>
                  </div>

                  <div className="dis-textos">
                    <label className="field">
                      <span>Sponsor (frente)</span>
                      <input value={d.sponsor} onChange={(e) => set('sponsor', e.target.value.slice(0, 16))} placeholder="Ej: Aratech" onFocus={() => setVista('frente')} />
                    </label>
                    <label className="field">
                      <span>Nombre (espalda)</span>
                      <input value={d.nombre} onChange={(e) => set('nombre', e.target.value.slice(0, 12))} placeholder="Ej: NICO" onFocus={() => setVista('espalda')} />
                    </label>
                    <label className="field">
                      <span>Número</span>
                      <input value={d.numero} inputMode="numeric" onChange={(e) => set('numero', e.target.value.replace(/\D/g, '').slice(0, 2))} placeholder="10" onFocus={() => setVista('espalda')} />
                    </label>
                  </div>

                  <div className="dis-num">
                    <span className="dis-label">¿Dónde va el número?</span>
                    <div className="dis-chips">
                      {[['espalda', 'Espalda'], ['frente', 'Frente'], ...(d.conjunto ? [['short', 'Short']] : [])].map(([k, n]) => (
                        <button key={k} className={`chip ${d.numDonde[k] ? 'active' : ''}`} aria-pressed={d.numDonde[k]}
                          onClick={() => {
                            setD((p) => ({ ...p, numDonde: { ...p.numDonde, [k]: !p.numDonde[k] } }))
                            setVista(k === 'espalda' ? 'espalda' : 'frente')
                          }}>
                          {d.numDonde[k] ? '✓ ' : ''}{n}
                        </button>
                      ))}
                    </div>
                    <span className="dis-label">Estilo del número</span>
                    <div className="dis-fuentes">
                      {FUENTES_NUM.map((f) => (
                        <button key={f.id} className={d.numEstilo.fuente === f.id ? 'activo' : ''} onClick={() => setNum('fuente', f.id)}>
                          <b style={{ fontFamily: f.familia, fontWeight: f.peso || 400 }}>{d.numero || '10'}</b>
                          <small>{f.nombre}</small>
                        </button>
                      ))}
                    </div>
                    <div className="dis-num-fila">
                      <label className="dis-slider">
                        <span>Tamaño <small>{d.numEstilo.tamano}%</small></span>
                        <input type="range" min="70" max="130" value={d.numEstilo.tamano} onChange={(e) => setNum('tamano', Number(e.target.value))} />
                      </label>
                      <label className="dis-slider">
                        <span>Altura <small>{d.numEstilo.altura < -10 ? 'Más arriba' : d.numEstilo.altura > 10 ? 'Más abajo' : 'Al medio'}</small></span>
                        <input type="range" min="-40" max="50" value={d.numEstilo.altura} onChange={(e) => setNum('altura', Number(e.target.value))} />
                      </label>
                      <div className="dis-chips">
                        {BORDES.map((b) => (
                          <button key={b.id} className={`chip ${d.numEstilo.borde === b.id ? 'active' : ''}`} onClick={() => setNum('borde', b.id)}>{b.nombre}</button>
                        ))}
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>

            <div className="dis-nav">
              {paso > 0 && <button className="dis-azar" onClick={() => setPaso(paso - 1)}>← Atrás</button>}
              {paso < PASOS.length - 1 ? (
                <button className="btn btn-primary" onClick={() => setPaso(paso + 1)}>Siguiente: {PASOS[paso + 1]} →</button>
              ) : (
                <button className="btn btn-primary" onClick={seguirACotizar}>Listo: cargar el plantel →</button>
              )}
            </div>
            {paso === PASOS.length - 1 && (
              <p className="dis-nota">
                ¿Solo querés consultar? <EnviarDiseno waUrl={waUrl} generar={generarImagen}>Mandá el diseño directo por WhatsApp</EnviarDiseno>.
                <br />Es una vista previa: el diseño final lo arma nuestro equipo con tu escudo y sponsors reales.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
