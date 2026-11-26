import { useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import { STORE } from '../config'
import { COTIZADOR, PRECIOS_EJEMPLO, TABLA_TALLES } from '../tienda.config'
import { useDiseno } from '../context/DisenoContext'
import { Camiseta } from './Disenador'
import EnviarDiseno from './EnviarDiseno'

const vacio = Object.fromEntries(COTIZADOR.talles.map((t) => [t, 0]))
const pesos = (n) => '$' + Math.round(n).toLocaleString('es-AR')
let sigId = 1
const jugador = (nombre = '', numero = '', talle = 'M') => ({ id: sigId++, nombre, numero, talle })
const PLANTEL_INICIAL = [
  jugador('Nico', '10', 'M'), jugador('Tomi', '7', 'L'), jugador('Fran', '23', 'XL'),
  jugador('', '', 'M'), jugador('', '', 'M'),
]

// "NICO 10 M" / "10 - Nico - M" / "Nico, 10, XL": busca número, talle y el resto es el nombre
function leerLista(texto) {
  return texto
    .split(/\n+/)
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => {
      const partes = l.split(/[\s,;\-–|·]+/).filter(Boolean)
      let numero = '', talle = 'M'
      const resto = []
      for (const p of partes) {
        const t = COTIZADOR.talles.find((x) => x === p.toUpperCase())
        if (t) talle = t
        else if (!numero && /^\d{1,2}$/.test(p)) numero = p
        else resto.push(p)
      }
      return jugador(resto.join(' ').slice(0, 14), numero, talle)
    })
}

function TablaTalles({ onClose }) {
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [onClose])
  return createPortal(
    <div className="overlay envio" onClick={onClose}>
      <div className="envio-modal tabla-talles" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label="Tabla de talles">
        <button className="close" onClick={onClose} aria-label="Cerrar">×</button>
        <h3>Tabla de talles</h3>
        <p className="mini">Medidas de la prenda en centímetros.</p>
        <table>
          <thead><tr><th>Talle</th><th>Ancho</th><th>Largo</th></tr></thead>
          <tbody>
            {TABLA_TALLES.map(([t, a, l]) => <tr key={t}><td>{t}</td><td>{a} cm</td><td>{l} cm</td></tr>)}
          </tbody>
        </table>
        <p className="mini">Tip: medí una remera que te quede bien, apoyada en una mesa, de axila a axila (ancho) y del hombro al ruedo (largo).</p>
      </div>
    </div>,
    document.body
  )
}

export default function Cotizador() {
  const { diseno, setDiseno } = useDiseno()
  const [prendas, setPrendas] = useState(['Camisetas', 'Shorts', 'Medias'])
  const [combo, setCombo] = useState(null)
  const [paraQuien, setParaQuien] = useState(COTIZADOR.paraQuien[0])
  const [equipo, setEquipo] = useState('')
  const [modo, setModo] = useState('plantel') // 'plantel' | 'talles'
  const [plantel, setPlantel] = useState(PLANTEL_INICIAL)
  const [pegar, setPegar] = useState(null)
  const [talles, setTalles] = useState(vacio)
  const [logo, setLogo] = useState('Sí, lo mando por WhatsApp')
  const [ideas, setIdeas] = useState([])
  const [colores, setColores] = useState('')
  const [fecha, setFecha] = useState('')
  const [localidad, setLocalidad] = useState('')
  const [comentarios, setComentarios] = useState('')
  const [verTalles, setVerTalles] = useState(false)

  // Cuando llega un diseño del configurador, completamos lo que ya sabemos
  useEffect(() => {
    if (!diseno) return
    setPrendas(diseno.prendas.filter((p) => COTIZADOR.prendas.includes(p)))
    setCombo(null)
    setColores(diseno.colores)
    if (diseno.conEscudo) setLogo('Sí, lo mando por WhatsApp')
    if (diseno.equipo) setEquipo((e) => e || diseno.equipo)
  }, [diseno])

  // Combos elegidos desde la sección de combos
  useEffect(() => {
    const elegir = (e) => {
      setPrendas(e.detail.prendas)
      setCombo(e.detail)
      document.getElementById('cotizar')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    window.addEventListener('elegir-combo', elegir)
    return () => window.removeEventListener('elegir-combo', elegir)
  }, [])

  const cargados = useMemo(() => plantel.filter((j) => j.nombre.trim() || j.numero), [plantel])
  const porTalle = useMemo(() => {
    if (modo === 'talles') return talles
    const t = { ...vacio }
    plantel.forEach((j) => (t[j.talle] += 1))
    return t
  }, [modo, talles, plantel])
  const cantidad = useMemo(() => Object.values(porTalle).reduce((a, b) => a + b, 0), [porTalle])
  const repetidos = useMemo(() => {
    const vistos = {}
    plantel.forEach((j) => j.numero && (vistos[j.numero] = (vistos[j.numero] || 0) + 1))
    return Object.keys(vistos).filter((n) => vistos[n] > 1)
  }, [plantel])

  const porJugador = (p) => (combo?.cant?.[p] && prendas.includes(p) ? combo.cant[p] : 1)
  const estimado = useMemo(() => prendas.reduce((tot, p) => tot + (PRECIOS_EJEMPLO[p] || 0) * porJugador(p) * cantidad, 0), [prendas, cantidad, combo]) // eslint-disable-line react-hooks/exhaustive-deps
  const faltan = Math.max(0, COTIZADOR.pedidoMinimo - cantidad)
  const listo = prendas.length > 0 && cantidad > 0

  const toggle = (p) => { setCombo(null); setPrendas((ps) => (ps.includes(p) ? ps.filter((x) => x !== p) : [...ps, p])) }
  const sumar = (t, d) => setTalles((s) => ({ ...s, [t]: Math.max(0, s[t] + d) }))
  const escribir = (t, v) => setTalles((s) => ({ ...s, [t]: Math.max(0, parseInt(v, 10) || 0) }))
  const editar = (id, k, v) => setPlantel((ps) => ps.map((j) => (j.id === id ? { ...j, [k]: v } : j)))
  const agregar = (n = 1) => setPlantel((ps) => [...ps, ...Array.from({ length: n }, () => jugador('', '', ps.at(-1)?.talle || 'M'))])
  const quitar = (id) => setPlantel((ps) => ps.filter((j) => j.id !== id))
  const importar = () => {
    const nuevos = leerLista(pegar || '')
    if (nuevos.length) setPlantel((ps) => [...ps.filter((j) => j.nombre.trim() || j.numero), ...nuevos])
    setPegar(null)
  }
  const subirIdeas = (e) => {
    const files = [...(e.target.files || [])].slice(0, 4 - ideas.length)
    files.forEach((f) => {
      const r = new FileReader()
      r.onload = () => setIdeas((xs) => [...xs, r.result].slice(0, 4))
      r.readAsDataURL(f)
    })
    e.target.value = ''
  }

  const detalleTalles = COTIZADOR.talles.filter((t) => porTalle[t] > 0).map((t) => `${t}: ${porTalle[t]}`).join(' · ')

  const waUrl = useMemo(() => {
    const fechaTxt = fecha ? fecha.split('-').reverse().join('/') : null
    const lineasPlantel = modo === 'plantel'
      ? ['', `*Plantel (${plantel.length}):*`, ...plantel.map((j) => `   ${j.numero ? `#${j.numero}` : '#—'} · ${j.nombre.trim().toUpperCase() || 'sin nombre'} · ${j.talle}`), '']
      : []
    const msg = [
      STORE.saludoCotizacion || '¡Hola! Quiero pedir presupuesto:',
      '',
      combo ? `• ${combo.nota || `${combo.nombre}: ${combo.detalle}`}` : null,
      `• Prendas: ${prendas.join(', ')}`,
      ...(diseno ? ['', '*Diseño armado en la web:*', ...diseno.resumen.map((l) => `   ${l}`), '   📎 Les adjunto la imagen del diseño.', ''] : []),
      `• Para: ${paraQuien}${equipo.trim() ? ` — ${equipo.trim()}` : ''}`,
      `• Cantidad: ${cantidad} (${detalleTalles})`,
      ...lineasPlantel,
      `• Escudo/logo: ${logo}`,
      ideas.length ? `• 📎 Les mando ${ideas.length} ${ideas.length === 1 ? 'imagen' : 'imágenes'} de referencia con la idea` : null,
      colores.trim() ? `• Colores: ${colores.trim()}` : null,
      fechaTxt ? `• Lo necesitamos para: ${fechaTxt}` : null,
      localidad.trim() ? `• Envío a: ${localidad.trim()}` : null,
      comentarios.trim() ? `• Comentarios: ${comentarios.trim()}` : null,
      estimado ? `• Estimado de la web: ${pesos(estimado)}` : null,
    ]
      .filter((l) => l !== null)
      .join('\n')
    return `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(msg)}`
  }, [combo, prendas, paraQuien, equipo, modo, plantel, cantidad, detalleTalles, logo, ideas, colores, fecha, localidad, comentarios, diseno, estimado])

  const generarConPlantel = () => diseno.generar(modo === 'plantel' ? { plantel, totales: detalleTalles } : { totales: detalleTalles })

  return (
    <section className="cotizar" id="cotizar">
      <div className="container cotizar-inner">
        <div className="cotizar-intro">
          <p className="eyebrow light">Presupuesto sin cargo</p>
          <h2 className="section-title light">Cotizá tu equipo</h2>
          <p>Cargá el plantel con nombre, número y talle de cada jugador y te llega todo ordenado por WhatsApp. Sin planillas, sin audios, sin errores de talle.</p>
          <ul className="cotizar-datos">
            <li><b>{COTIZADOR.pedidoMinimo}</b> unidades de pedido mínimo</li>
            <li><b>30</b> días de producción</li>
            <li><b>50%</b> de seña para arrancar</li>
          </ul>
        </div>

        <form className="cotizar-form" onSubmit={(e) => e.preventDefault()}>
          {diseno ? (
            <div className="cot-diseno">
              <div className="cot-diseno-prev">
                <Camiseta d={diseno.d} uid="cot-diseno" mini />
              </div>
              <div className="cot-diseno-info">
                <strong>Tu diseño</strong>
                <span>{diseno.resumen.slice(0, 2).join(' · ')}</span>
                <span className="cot-diseno-links">
                  <a href="#disenador" onClick={(e) => { e.preventDefault(); document.getElementById('disenador')?.scrollIntoView({ behavior: 'smooth' }) }}>Editar diseño</a>
                  <button type="button" onClick={() => setDiseno(null)}>Quitar</button>
                </span>
              </div>
              <span className="cot-diseno-ok">✓ Ya completamos prendas y colores. Ahora cargá el plantel.</span>
            </div>
          ) : (
            <a className="cot-sin-diseno" href="#disenador" onClick={(e) => { e.preventDefault(); document.getElementById('disenador')?.scrollIntoView({ behavior: 'smooth' }) }}>
              🎨 ¿Todavía no tenés diseño? <strong>Armalo en el configurador</strong>
            </a>
          )}

          <fieldset>
            <legend><span>1</span>¿Qué necesitan?</legend>
            {combo && <p className="cot-combo">📦 {combo.nombre}: {combo.detalle} <button type="button" onClick={() => setCombo(null)}>Quitar</button></p>}
            <div className="pick-grid">
              {COTIZADOR.prendas.map((p) => (
                <label key={p} className={prendas.includes(p) ? 'checked' : ''}>
                  <input type="checkbox" checked={prendas.includes(p)} onChange={() => toggle(p)} />
                  {p}
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend><span>2</span>¿Para quién es?</legend>
            <div className="pick-grid">
              {COTIZADOR.paraQuien.map((p) => (
                <label key={p} className={paraQuien === p ? 'checked' : ''}>
                  <input type="radio" name="para" checked={paraQuien === p} onChange={() => setParaQuien(p)} />
                  {p}
                </label>
              ))}
            </div>
            <label className="field">
              <span>Nombre del equipo</span>
              <input value={equipo} onChange={(e) => setEquipo(e.target.value)} placeholder="Ej: Club Atlético Tempestad" maxLength={60} />
            </label>
          </fieldset>

          <fieldset>
            <legend className="legend-con-accion">
              <span>3</span>Plantel y talles
              <button type="button" className="link-talles" onClick={() => setVerTalles(true)}>📏 Tabla de talles</button>
            </legend>
            <div className="modo-toggle" role="tablist">
              <button type="button" role="tab" aria-selected={modo === 'plantel'} className={modo === 'plantel' ? 'activo' : ''} onClick={() => setModo('plantel')}>Jugador por jugador</button>
              <button type="button" role="tab" aria-selected={modo === 'talles'} className={modo === 'talles' ? 'activo' : ''} onClick={() => setModo('talles')}>Solo cantidades</button>
            </div>

            {modo === 'plantel' ? (
              <>
                <div className="plantel">
                  <div className="plantel-head"><span>N°</span><span>Nombre en la espalda</span><span>Talle</span><span /></div>
                  {plantel.map((j, i) => (
                    <div key={j.id} className={`plantel-fila ${repetidos.includes(j.numero) ? 'repetido' : ''}`}>
                      <input className="p-num" inputMode="numeric" value={j.numero} placeholder={String(i + 1)} aria-label={`Número del jugador ${i + 1}`}
                        onChange={(e) => editar(j.id, 'numero', e.target.value.replace(/\D/g, '').slice(0, 2))} />
                      <input className="p-nombre" value={j.nombre} placeholder="Nombre (opcional)" aria-label={`Nombre del jugador ${i + 1}`}
                        onChange={(e) => editar(j.id, 'nombre', e.target.value.slice(0, 14))} />
                      <select className="p-talle" value={j.talle} onChange={(e) => editar(j.id, 'talle', e.target.value)} aria-label={`Talle del jugador ${i + 1}`}>
                        {COTIZADOR.talles.map((t) => <option key={t}>{t}</option>)}
                      </select>
                      <button type="button" className="p-quitar" onClick={() => quitar(j.id)} aria-label={`Quitar jugador ${i + 1}`}>×</button>
                    </div>
                  ))}
                </div>
                {repetidos.length > 0 && <p className="aviso">⚠️ Número repetido: {repetidos.join(', ')}</p>}
                <div className="plantel-acciones">
                  <button type="button" className="chip" onClick={() => agregar(1)}>+ Jugador</button>
                  <button type="button" className="chip" onClick={() => agregar(5)}>+ 5 jugadores</button>
                  <button type="button" className="chip" onClick={() => setPegar(pegar === null ? '' : null)}>📋 Pegar lista</button>
                </div>
                {pegar !== null && (
                  <div className="plantel-pegar">
                    <textarea rows={5} value={pegar} onChange={(e) => setPegar(e.target.value)} autoFocus
                      placeholder={'Pegá la lista del grupo, un jugador por renglón:\nNico 10 M\nTomi 7 L\nFran 23 XL'} />
                    <button type="button" className="btn btn-primary" onClick={importar}>Agregar al plantel</button>
                  </div>
                )}
                <div className="plantel-resumen">
                  {COTIZADOR.talles.filter((t) => porTalle[t] > 0).map((t) => <span key={t}><b>{porTalle[t]}</b> {t}</span>)}
                </div>
              </>
            ) : (
              <div className="talles-grid">
                {COTIZADOR.talles.map((t) => (
                  <div key={t} className="talle">
                    <label htmlFor={`t-${t}`}>{t}</label>
                    <div className="qty">
                      <button type="button" onClick={() => sumar(t, -1)} disabled={!talles[t]} aria-label={`Restar talle ${t}`}>−</button>
                      <input id={`t-${t}`} inputMode="numeric" value={talles[t]} onChange={(e) => escribir(t, e.target.value)} />
                      <button type="button" onClick={() => sumar(t, 1)} aria-label={`Sumar talle ${t}`}>+</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
            <p className="total-unidades">
              Total: <strong>{cantidad}</strong> {cantidad === 1 ? 'jugador' : 'jugadores'}
              {modo === 'plantel' && cargados.length < plantel.length && <small> · {plantel.length - cargados.length} sin nombre ni número</small>}
              {faltan > 0 && cantidad > 0 && <small className="aviso-min"> · Pedido mínimo {COTIZADOR.pedidoMinimo}: faltan {faltan}</small>}
            </p>
          </fieldset>

          <fieldset>
            <legend><span>4</span>Personalización</legend>
            <p className="mini">¿Tienen escudo o logo?</p>
            <div className="pick-grid">
              {['Sí, lo mando por WhatsApp', 'No, necesitamos diseño'].map((v) => (
                <label key={v} className={logo === v ? 'checked' : ''}>
                  <input type="radio" name="logo" checked={logo === v} onChange={() => setLogo(v)} />
                  {v}
                </label>
              ))}
            </div>
            <div className="ideas">
              <p className="mini">¿Ya tienen una idea? Subí fotos, capturas o algo hecho con IA (opcional)</p>
              <div className="ideas-fila">
                {ideas.map((src, i) => (
                  <div key={i} className="idea">
                    <img src={src} alt={`Referencia ${i + 1}`} />
                    <button type="button" onClick={() => setIdeas((xs) => xs.filter((_, k) => k !== i))} aria-label="Quitar imagen">×</button>
                  </div>
                ))}
                {ideas.length < 4 && (
                  <label className="idea idea-subir">
                    <input type="file" accept="image/*" multiple onChange={subirIdeas} />
                    <span>＋<small>Subir idea</small></span>
                  </label>
                )}
              </div>
            </div>
            <label className="field">
              <span>Colores</span>
              <input value={colores} onChange={(e) => setColores(e.target.value)} placeholder="Ej: negro, celeste y blanco" maxLength={60} />
            </label>
          </fieldset>

          <fieldset>
            <legend><span>5</span>Entrega</legend>
            <div className="two-col">
              <label className="field">
                <span>¿Para cuándo lo necesitan?</span>
                <input type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} />
              </label>
              <label className="field">
                <span>Localidad (para el envío)</span>
                <input value={localidad} onChange={(e) => setLocalidad(e.target.value)} placeholder="Ej: La Plata, Bs. As." maxLength={60} />
              </label>
            </div>
            <label className="field">
              <span>Comentarios (opcional)</span>
              <textarea value={comentarios} onChange={(e) => setComentarios(e.target.value)} rows={3} maxLength={400} placeholder="Ej: queremos titular y alternativa, el escudo va grande en el pecho…" />
            </label>
          </fieldset>

          {listo && (
            <div className="estimado">
              <div>
                <small>Presupuesto estimado</small>
                <strong>{pesos(estimado)}</strong>
                <span>{prendas.map((p) => `${cantidad * porJugador(p)} × ${p.toLowerCase()}`).join(' + ')}</span>
              </div>
              <div className="estimado-sena">
                <small>Seña para arrancar (50%)</small>
                <strong>{pesos(estimado / 2)}</strong>
                <span>El resto, contra entrega</span>
              </div>
              <p className="estimado-nota">Precios de ejemplo para la demo: Celta33 carga su lista y el estimado se calcula solo. El precio final lo confirma el equipo.</p>
            </div>
          )}

          <div className="cotizar-cta">
            {listo ? (
              diseno ? (
                <EnviarDiseno className="btn btn-wa btn-block" waUrl={waUrl} generar={generarConPlantel}>Pedir presupuesto por WhatsApp</EnviarDiseno>
              ) : (
                <a className="btn btn-wa btn-block" href={waUrl} target="_blank" rel="noopener noreferrer">Pedir presupuesto por WhatsApp</a>
              )
            ) : (
              <button type="button" className="btn btn-wa btn-block" disabled>Pedir presupuesto por WhatsApp</button>
            )}
            <p className="fine">{listo ? 'Te llega el pedido armado, con el plantel completo. Sin compromiso.' : 'Elegí al menos una prenda y cargá el plantel.'}</p>
          </div>
        </form>
      </div>
      {verTalles && <TablaTalles onClose={() => setVerTalles(false)} />}
    </section>
  )
}
