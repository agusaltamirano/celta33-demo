import { useEffect, useState } from 'react'
import { STORE } from '../config'
import Logo, { Isotipo } from './Logo'
import { Camiseta, Short, Medias, INICIAL, CLUBES_MUNDO } from './Disenador'
import { useDiseno } from '../context/DisenoContext'

const wa = (txt) => `https://wa.me/${STORE.whatsapp}${txt ? `?text=${encodeURIComponent(txt)}` : ''}`

const Icono = {
  wa: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.6 11.6 0 0 0 4.4 3.9c1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.5-.3Z" /></svg>
  ),
  ig: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4ZM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4ZM21.9 7c-.1-1.6-.4-3-1.6-4.3S17.6 1.1 16 1 8 .9 8 1C6.4 1.1 5 1.4 3.7 2.7S1.1 5.4 1 7s-.1 8.4 0 10c.1 1.6.4 3 1.7 4.3S6.4 22.9 8 23s8.4.1 10 0c1.6-.1 3-.4 4.3-1.7S22.9 18.6 23 17s.1-8.4-1.1-10Zm-2.1 12.7a3.3 3.3 0 0 1-1.8 1.8c-1.3.5-4.3.4-5.8.4s-4.5.1-5.8-.4a3.3 3.3 0 0 1-1.8-1.8c-.5-1.3-.4-4.3-.4-5.7s-.1-4.4.4-5.7a3.3 3.3 0 0 1 1.8-1.8C6.7 4 9.7 4.1 11.2 4.1s4.5-.1 5.8.4a3.3 3.3 0 0 1 1.8 1.8c.5 1.3.4 4.3.4 5.7s.1 4.4-.4 5.7Z" /></svg>
  ),
}

// ───────── Barra superior + encabezado ─────────
export function Header() {
  const [chico, setChico] = useState(false)
  useEffect(() => {
    const f = () => setChico(window.scrollY > 120)
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  return (
    <>
      <div className="demo-cinta">
        Demo hecha para <b>Celta33</b> · por Agustín Altamirano
      </div>
      <div className="topbar">
        <span>Diseños 100% personalizados</span>
        <span>Sublimado total</span>
        <span>La Plata · envíos a todo el país</span>
      </div>
      <header className={'eh' + (chico ? ' chico' : '')}>
        <div className="container eh-in">
          <a className="eh-wa" href={wa()} target="_blank" rel="noopener noreferrer">{Icono.wa}<span>{STORE.whatsappVisible}</span></a>
          <a href="#inicio" className="eh-logo" aria-label="Celta33 — inicio"><Logo /></a>
          <div className="eh-redes">
            <a href={`https://instagram.com/${STORE.instagram}`} target="_blank" rel="noopener noreferrer" aria-label="Instagram">{Icono.ig}</a>
          </div>
        </div>
        <nav className="eh-nav" aria-label="Secciones">
          <a href="#disenador">Diseñador</a>
          <a href="#catalogo">Catálogo</a>
          <a href="#trabajos">Clientes</a>
          <a href="#tienda-club">Tienda del club</a>
          <a href="#contacto">Contacto</a>
        </nav>
      </header>
    </>
  )
}

// ───────── Hero con vidriera de camisetas ─────────
const club = (id) => CLUBES_MUNDO.find((c) => c.id === id)
const VIDRIERA = [
  { titulo: 'Diseño Celta · Mosaico', d: { diseno: 'mosaico', cuelloTipo: 'v', colores: { cuerpo: '#151515', diseno: '#33d10a', mangas: '#151515', cuello: '#33d10a', numeros: '#f5f5f2' } }, nombre: 'CELTA', numero: '33' },
  { titulo: 'Inspirada en Estudiantes', base: club('estudiantes'), nombre: 'VERÓN', numero: '11' },
  { titulo: 'Inspirada en Gimnasia', base: club('gimnasia'), nombre: 'PIPA', numero: '9' },
  { titulo: 'Inspirada en el Celtic', base: club('celtic'), nombre: 'LARSSON', numero: '7' },
  { titulo: 'Inspirada en Peñarol', base: club('penarol'), nombre: 'SPENCER', numero: '10' },
  { titulo: 'Diseño Celta · Topográfico', d: { diseno: 'topografico', cuelloTipo: 'redondo', colores: { cuerpo: '#16213e', diseno: '#4fb3e8', mangas: '#16213e', cuello: '#4fb3e8', numeros: '#f5f5f2' } }, nombre: 'TU NOMBRE', numero: '5' },
  { titulo: 'Inspirada en Croacia', base: club('croacia'), nombre: 'MODRIC', numero: '10' },
]
const armar = (v) => {
  const b = v.base ? { diseno: v.base.diseno, cuelloTipo: v.base.cuelloTipo, colores: v.base.colores, inspiracion: v.base.nombre } : v.d
  return { ...INICIAL, ...b, nombre: v.nombre, numero: v.numero, sponsor: '', conjunto: true, medias: true }
}

export function Hero() {
  const [i, setI] = useState(0)
  const [vista, setVista] = useState('frente')
  const { setPlantilla } = useDiseno()
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % VIDRIERA.length), 3400)
    return () => clearInterval(t)
  }, [])
  useEffect(() => {
    const t = setTimeout(() => setVista('espalda'), 1700)
    setVista('frente')
    return () => clearTimeout(t)
  }, [i])
  const it = VIDRIERA[i]
  const d = armar(it)
  const ir = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  return (
    <section className="ehero" id="inicio">
      <div className="ehero-fondo" aria-hidden="true">
        <Isotipo color="#0f2a0a" className="ehero-iso" />
        <div className="ehero-cancha" />
      </div>
      <div className="container ehero-in">
        <div className="ehero-txt">
          <p className="ehero-tag"><span /> Nuevo · Diseñá online</p>
          <h1>Tu camiseta.<br /><em>Tus colores.</em></h1>
          <p className="ehero-sub">
            Diseñá la camiseta de tu equipo en la web, inspirada en <b>clubes de todo el mundo</b> o desde cero.
            Subí el escudo, cargá el plantel y el pedido nos llega por WhatsApp con la imagen del diseño. <b>100% sublimado.</b>
          </p>
          <div className="ehero-caminos">
            <button type="button" className="camino rojo" onClick={() => ir('disenador')}>
              <small>Diseñador online</small>
              <strong>Armá tu camiseta</strong>
              <span>Nombres, números y talles de todo el plantel</span>
              <i aria-hidden="true">→</i>
            </button>
            <button type="button" className="camino" onClick={() => ir('catalogo')}>
              <small>Catálogo</small>
              <strong>Elegí un modelo</strong>
              <span>Y personalizalo a tu gusto</span>
              <i aria-hidden="true">→</i>
            </button>
          </div>
          <ul className="ehero-para">
            <li>Primera</li><li>Femenino</li><li>Infantiles</li><li>Fútbol 5</li><li>Veteranos</li>
          </ul>
        </div>
        <div className="ehero-vidriera" aria-live="polite">
          <div className="ehero-aro" aria-hidden="true" />
          <button type="button" className="ehero-kit" key={i} onClick={() => setPlantilla({ ...armar(it), nombre: 'TOMI', numero: '9', sponsor: 'Tu sponsor' })} title="Personalizar esta camiseta">
            <div className={'ehero-giro' + (vista === 'espalda' ? ' dorso' : '')}>
              <div className="ehero-cara"><Camiseta d={d} vista="frente" uid={`hf${i}`} /></div>
              <div className="ehero-cara ehero-dorso"><Camiseta d={d} vista="espalda" uid={`he${i}`} /></div>
            </div>
            <div className="ehero-abajo">
              <Short d={d} vista="frente" uid={`hs${i}`} real />
              <Medias d={d} uid={`hm${i}`} className="ehero-medias" />
            </div>
          </button>
          <div className="ehero-etiqueta" key={'e' + i}>
            <span />
            {it.titulo}
            <em>Personalizar →</em>
          </div>
          <div className="ehero-dots" role="tablist" aria-label="Ejemplos">
            {VIDRIERA.map((v, k) => (
              <button key={k} type="button" className={k === i ? 'on' : ''} onClick={() => setI(k)} aria-label={v.titulo} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// ───────── Catálogo de modelos (se cargan en el diseñador) ─────────
const C = (diseno, cuerpo, dis, cuello, numeros, mangas = cuerpo, cuelloTipo = 'v') => ({ diseno, cuelloTipo, colores: { cuerpo, diseno: dis, mangas, cuello, numeros } })
const CATALOGO = [
  { n: '01', nombre: 'Mosaico', ...C('mosaico', '#151515', '#33d10a', '#33d10a', '#f5f5f2') },
  { n: '02', nombre: 'Topográfico', ...C('topografico', '#16213e', '#4fb3e8', '#4fb3e8', '#f5f5f2', '#16213e', 'redondo') },
  { n: '03', nombre: 'Escocés', ...C('escoces', '#1f7a3f', '#151515', '#f5f5f2', '#f5f5f2', '#1f7a3f', 'polo') },
  { n: '04', nombre: 'Banda', ...C('bandaRibete', '#f5f5f2', '#d62828', '#151515', '#151515') },
  { n: '05', nombre: 'Chevrón', ...C('chevron', '#7a1f2b', '#c9a227', '#c9a227', '#c9a227', '#7a1f2b', 'redondo') },
  { n: '06', nombre: 'Pixel', ...C('pixel', '#6a3fb5', '#f08ab4', '#f08ab4', '#f5f5f2') },
  { n: '07', nombre: 'Degradé', ...C('bastonesDegrade', '#f5f5f2', '#1d3fa8', '#1d3fa8', '#1d3fa8', '#f5f5f2', 'redondo') },
  { n: '08', nombre: 'Cuarteado', ...C('cuarteado', '#151515', '#f5c518', '#f5c518', '#f5f5f2', '#151515', 'polo') },
  { n: '09', nombre: 'Rombos', ...C('rombos', '#1d3fa8', '#4fb3e8', '#f5f5f2', '#f5f5f2') },
  { n: '10', nombre: 'Escamas', ...C('escamas', '#151515', '#c9a227', '#c9a227', '#c9a227', '#151515', 'redondo') },
  { n: '11', nombre: 'Aros', ...C('arosDegrade', '#d62828', '#151515', '#151515', '#f5f5f2') },
  { n: '12', nombre: 'Retro', ...C('tresTiras', '#16213e', '#f5f5f2', '#f5f5f2', '#f5f5f2', '#16213e', 'polo') },
]

export function Catalogo() {
  const { setPlantilla } = useDiseno()
  return (
    <section className="cat" id="catalogo">
      <div className="container">
        <div className="cat-head">
          <div>
            <p className="eyebrow">Catálogo Celta33</p>
            <h2 className="section-title">Elegí un modelo y hacelo tuyo</h2>
          </div>
          <p className="cat-lead">Tocá cualquier diseño y se abre en el diseñador: le cambiás colores, escudo, nombres y números en segundos.</p>
        </div>
        <div className="cat-grid">
          {CATALOGO.map((m) => {
            const d = { ...INICIAL, ...m, nombre: '', numero: '', sponsor: '', medias: true }
            return (
              <button key={m.n} type="button" className="cat-item" onClick={() => setPlantilla({ ...d, nombre: 'TOMI', numero: '9', sponsor: 'Tu sponsor', inspiracion: `Catálogo · Diseño ${m.n}` })}>
                <span className="cat-num">Diseño {m.n}</span>
                <div className="cat-kit">
                  <Camiseta d={d} uid={`cat-${m.n}`} mini />
                  <Short d={d} vista="frente" uid={`cats-${m.n}`} />
                </div>
                <strong>{m.nombre}</strong>
                <em>Personalizar →</em>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// ───────── Trabajos y clientes (fotos de su Instagram) ─────────
const FOTOS = [
  { src: '/img/femenino.jpg', titulo: 'Femenino', detalle: 'Equipos que juegan con Celta33' },
  { src: '/img/infantiles.jpg', titulo: 'Infantiles', detalle: 'Escuelitas y categorías menores' },
  { src: '/img/femenino-infantil.jpg', titulo: 'Femenino infantil', detalle: 'Conjuntos completos sublimados' },
  { src: '/img/partido.jpg', titulo: 'Torneos', detalle: 'Conjuntos para ligas y torneos' },
  { src: '/img/diseno12.jpg', titulo: 'Diseño 12', detalle: 'Del catálogo de Celta33' },
]
export function Trabajos() {
  const [abierta, setAbierta] = useState(null)
  return (
    <section className="trab" id="trabajos">
      <div className="container">
        <div className="cat-head">
          <div>
            <p className="eyebrow light">Clientes</p>
            <h2 className="section-title light">En la cancha, con Celta33</h2>
          </div>
          <a className="btn trab-ig" href={`https://instagram.com/${STORE.instagram}`} target="_blank" rel="noopener noreferrer">{Icono.ig} Ver más en Instagram</a>
        </div>
        <div className="trab-grid">
          {FOTOS.map((f, i) => (
            <button key={f.src} type="button" className={'trab-foto' + (i === 0 ? ' grande' : '')} onClick={() => setAbierta(f)}>
              <img src={f.src} alt={f.titulo} loading="lazy" />
              <span><strong>{f.titulo}</strong><small>{f.detalle}</small></span>
            </button>
          ))}
        </div>
      </div>
      {abierta && (
        <div className="trab-visor" onClick={() => setAbierta(null)} role="dialog" aria-label={abierta.titulo}>
          <img src={abierta.src} alt={abierta.titulo} />
          <button type="button" aria-label="Cerrar">✕</button>
        </div>
      )}
    </section>
  )
}

// ───────── Cómo funciona ─────────
export function ComoFunciona() {
  const pasos = [
    ['Diseña', 'El equipo arma su camiseta en la web: elige un club de inspiración o un modelo del catálogo, cambia colores y sube el escudo.'],
    ['Carga el plantel', 'Nombres, números y talles de cada jugador. La web calcula el presupuesto con sus precios y descuentos por cantidad.'],
    ['Les llega a ustedes', 'El pedido entra por WhatsApp, ya escrito y con la imagen del diseño y la lista del plantel. Sin idas y vueltas.'],
    ['A sublimar', 'Revisan, confirman, seña y a producción. Menos tiempo respondiendo mensajes, más tiempo vendiendo.'],
  ]
  return (
    <section className="como" id="como">
      <div className="container">
        <p className="eyebrow">Cómo funciona</p>
        <h2 className="section-title">Del escudo al pedido en 2 minutos</h2>
        <ol className="como-pasos">
          {pasos.map(([t, d], i) => (
            <li key={t}>
              <span className="como-num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

// ───────── Qué incluye la web ─────────
export function EnTuWeb() {
  const dMock = { ...INICIAL, diseno: 'mosaico', nombre: '', numero: '', sponsor: '' }
  return (
    <section className="tuweb" id="tu-web">
      <div className="container tuweb-in">
        <div className="tuweb-txt">
          <p className="eyebrow light">Para Celta33</p>
          <h2 className="section-title light">Su web, con su estilo</h2>
          <p>Una web propia con el diseñador, el catálogo y la tienda de cada club. Con sus colores, sus modelos y sus precios, y lista para compartir desde Instagram.</p>
          <ul className="tuweb-lista">
            <li><b>Precios y modelos editables.</b> Cambian la lista y el presupuesto se actualiza solo.</li>
            <li><b>Pedidos ordenados.</b> Cada consulta llega con el diseño, los colores, el plantel con talles y la imagen.</li>
            <li><b>Crece con ustedes.</b> Se le puede sumar pago online, sorteos, catálogo de pecheras y banderas, y lo que necesiten.</li>
          </ul>
        </div>
        <div className="tuweb-mock" aria-hidden="true">
          <div className="mock-barra">
            <i /><i /><i />
            <span>celta33.com.ar</span>
          </div>
          <div className="mock-top">Diseños 100% personalizados · La Plata</div>
          <div className="mock-head">
            <Logo tinta="#111" className="mock-logo" />
            <div className="mock-nav">
              <span>Inicio</span><span>Catálogo</span>
              <span className="mock-nuevo">Diseñá tu camiseta<em>Nuevo</em></span>
              <span>Clientes</span>
            </div>
          </div>
          <div className="mock-hero">
            <div>
              <small>Fútbol · sublimado</small>
              <strong>Tu camiseta. Tus colores.</strong>
              <div className="mock-btns">
                <span>Ver catálogo</span>
                <span className="mock-cta">Diseñá tu camiseta →</span>
              </div>
            </div>
            <div className="mock-svg"><Camiseta d={dMock} uid="mock" mini /></div>
          </div>
          <div className="mock-cursor" />
        </div>
      </div>
    </section>
  )
}

// ───────── Pie ─────────
export function Footer() {
  return (
    <footer className="ef" id="contacto">
      <div className="container ef-in">
        <div>
          <Logo className="ef-logo" />
          <p>Indumentaria deportiva 100% personalizada y sublimada. Precio y calidad garantizados.</p>
        </div>
        <div>
          <h3>Dónde estamos</h3>
          <p>{STORE.direccion}<br />{STORE.horario}.</p>
        </div>
        <div>
          <h3>Contacto</h3>
          <p>
            <a href={wa('¡Hola Celta33! Quiero hacer una consulta.')} target="_blank" rel="noopener noreferrer">WhatsApp {STORE.whatsappVisible}</a><br />
            <a href={`https://instagram.com/${STORE.instagram}`} target="_blank" rel="noopener noreferrer">@{STORE.instagram}</a>
          </p>
        </div>
      </div>
      <div className="container ef-legal">
        <span>© {new Date().getFullYear()} Celta33 Indumentaria · La Plata</span>
        <span>Demo por Agustín Altamirano · Analista en Sistemas</span>
      </div>
    </footer>
  )
}

export function WhatsFlotante() {
  return (
    <a className="wa-flot" href={wa('¡Hola Celta33! Quiero hacer una consulta.')} target="_blank" rel="noopener noreferrer" aria-label="Escribinos por WhatsApp">
      {Icono.wa}
    </a>
  )
}
