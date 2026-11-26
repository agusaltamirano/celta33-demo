import { useEffect, useMemo, useState } from 'react'
import { STORE } from '../config'
import { Camiseta, INICIAL } from './Disenador'

// ════════════════════════════════════════════════════════════════
//  Tienda oficial de cada club: preventas con nombre y número
//  (los clubes son de ejemplo)
// ════════════════════════════════════════════════════════════════

const CLUBES = [
  {
    id: 'los-pinos',
    nombre: 'Club Atlético Los Pinos',
    corto: 'Los Pinos',
    siglas: 'CALP',
    producto: 'Camiseta Homenaje Guerreros del 96',
    detalle: 'Edición limitada en homenaje al plantel campeón. Sublimada, con escudo bordado.',
    precio: 42000,
    meta: 150,
    reservadas: 112,
    cierre: '15 de diciembre',
    d: {
      diseno: 'bandaRibete',
      colores: { cuerpo: '#16213e', diseno: '#f5c518', mangas: '#16213e', cuello: '#f5c518', numeros: '#f5f5f2' },
      sponsor: 'Tu sponsor',
      numEstilo: { fuente: 'clasica', tamano: 100, borde: 'ninguno', altura: 0 },
    },
    color: '#f5c518',
  },
  {
    id: 'ribera',
    nombre: 'Deportivo Ribera',
    corto: 'Ribera',
    siglas: 'DR',
    producto: 'Camiseta Titular 2027',
    detalle: 'La nueva titular del club. Sublimada, liviana y de secado rápido.',
    precio: 38000,
    meta: 200,
    reservadas: 64,
    cierre: '20 de diciembre',
    d: {
      diseno: 'escoces',
      colores: { cuerpo: '#1f7a3f', diseno: '#151515', mangas: '#1f7a3f', cuello: '#f5f5f2', numeros: '#f5f5f2' },
      sponsor: 'Tu sponsor',
      numEstilo: { fuente: 'bloque', tamano: 100, borde: 'contorno', altura: 0 },
    },
    color: '#1f7a3f',
  },
]

const TALLES = ['8', '10', '12', '14', 'S', 'M', 'L', 'XL', 'XXL']
const EXTRA_PERSONALIZADA = 3000
const money = (n) => '$' + Math.round(n).toLocaleString('es-AR')

export default function TiendaClub() {
  const [clubId, setClubId] = useState(CLUBES[0].id)
  const club = CLUBES.find((c) => c.id === clubId)
  const [vista, setVista] = useState('espalda')
  const [talle, setTalle] = useState('M')
  const [nombre, setNombre] = useState('')
  const [numero, setNumero] = useState('')
  const [cant, setCant] = useState(1)
  const [copiado, setCopiado] = useState(false)

  useEffect(() => {
    setNombre('')
    setNumero('')
    setVista('espalda')
  }, [clubId])

  const personalizada = Boolean(nombre.trim() || numero.trim())
  const unitario = club.precio + (personalizada ? EXTRA_PERSONALIZADA : 0)
  const pct = Math.round((club.reservadas / club.meta) * 100)

  const d = useMemo(
    () => ({
      ...INICIAL,
      modelo: 'corta',
      cuelloTipo: 'v',
      conjunto: false,
      equipoTexto: '',
      escudoPos: { x: 250, y: 132, tam: 100 },
      numDonde: { espalda: true, frente: true, short: false },
      ...club.d,
      nombre: nombre.trim().toUpperCase() || 'TU NOMBRE',
      numero: numero.trim() || '96',
    }),
    [club, nombre, numero]
  )

  const link = `celta33.com.ar/club/${club.id}`
  const copiar = async () => {
    try {
      await navigator.clipboard.writeText('https://' + link)
    } catch {
      /* sin permiso para copiar */
    }
    setCopiado(true)
    setTimeout(() => setCopiado(false), 1800)
  }

  const waUrl = useMemo(() => {
    const lineas = [
      `¡Hola Celta33! Quiero reservar en la tienda de ${club.nombre}:`,
      '',
      `• ${club.producto}`,
      `• Talle ${talle} x${cant}`,
      personalizada ? `• Con nombre "${nombre.trim().toUpperCase() || '—'}" y número ${numero.trim() || '—'}` : '• Sin personalizar',
      `• ${money(unitario)} c/u → *${money(unitario * cant)}*`,
      '',
      '¿Cómo sigo con la seña?',
    ]
    return `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(lineas.join('\n'))}`
  }, [club, talle, cant, nombre, numero, personalizada, unitario])

  return (
    <section className="tc" id="tienda-club">
      <div className="container">
        <div className="tc-head">
          <div>
            <p className="eyebrow light">Tienda oficial de cada club</p>
            <h2 className="section-title light">Preventas sin planillas</h2>
            <p className="tc-lead">Cada club que visten tiene su propia página. Los socios e hinchas eligen talle, nombre y número, y reservan. Ustedes reciben todo ordenado.</p>
          </div>
          <div className="tc-clubes" role="tablist" aria-label="Clubes de ejemplo">
            {CLUBES.map((c) => (
              <button key={c.id} type="button" role="tab" aria-selected={c.id === clubId} className={c.id === clubId ? 'on' : ''} onClick={() => setClubId(c.id)}>
                <span className="tc-escudo" style={{ '--c': c.color }}>{c.siglas}</span>
                {c.corto}
              </button>
            ))}
          </div>
        </div>

        <div className="tc-tienda" key={club.id}>
          <div className="tc-foto">
            <span className="tc-badge">Preventa</span>
            <div className="tc-vistas">
              <button type="button" className={vista === 'frente' ? 'on' : ''} onClick={() => setVista('frente')}>Frente</button>
              <button type="button" className={vista === 'espalda' ? 'on' : ''} onClick={() => setVista('espalda')}>Espalda</button>
            </div>
            <div className="tc-camiseta" key={vista}>
              <Camiseta d={d} vista={vista} uid={`tc-${club.id}`} />
            </div>
            <div className="tc-link">
              <span>🔗 {link}</span>
              <button type="button" onClick={copiar}>{copiado ? '✓ Copiado' : 'Copiar link para los socios'}</button>
            </div>
          </div>

          <div className="tc-info">
            <small className="tc-club">{club.nombre}</small>
            <h3>{club.producto}</h3>
            <p>{club.detalle}</p>
            <div className="tc-precio">
              {money(unitario)}
              {personalizada && <em>incluye nombre y número (+{money(EXTRA_PERSONALIZADA)})</em>}
            </div>

            <div className="tc-meta">
              <div className="tc-barra"><i style={{ width: `${pct}%` }} /></div>
              <p><b>{club.reservadas}</b> de {club.meta} reservadas · cierra el {club.cierre}</p>
            </div>

            <h4>Talle</h4>
            <div className="tc-talles">
              {TALLES.map((t) => (
                <button key={t} type="button" className={t === talle ? 'on' : ''} onClick={() => setTalle(t)}>{t}</button>
              ))}
            </div>

            <h4>Personalizala <span>(opcional)</span></h4>
            <div className="tc-perso">
              <input
                value={nombre}
                onChange={(e) => { setNombre(e.target.value.slice(0, 12)); setVista('espalda') }}
                placeholder="Nombre"
              />
              <input
                value={numero}
                inputMode="numeric"
                onChange={(e) => { setNumero(e.target.value.replace(/\D/g, '').slice(0, 2)); setVista('espalda') }}
                placeholder="N°"
              />
            </div>

            <div className="tc-comprar">
              <div className="tc-cant">
                <button type="button" onClick={() => setCant(Math.max(1, cant - 1))} aria-label="Menos">−</button>
                <span>{cant}</span>
                <button type="button" onClick={() => setCant(cant + 1)} aria-label="Más">+</button>
              </div>
              <a className="btn btn-rojo" href={waUrl} target="_blank" rel="noopener noreferrer">
                Reservar · {money(unitario * cant)}
              </a>
            </div>
            <small className="tc-nota">Seña del 50% para confirmar. Retiro en el club o envío. Cuando tengan la compra online, el pago entra directo desde acá.</small>
          </div>
        </div>
      </div>
    </section>
  )
}
