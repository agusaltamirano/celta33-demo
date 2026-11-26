import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

// Antes de abrir WhatsApp genera la imagen del diseño para que el cliente la adjunte.
// (WhatsApp no deja adjuntar archivos desde un link, así que la guardamos o la compartimos.)
export default function EnviarDiseno({ waUrl, generar, nombreArchivo = 'mi-diseno.png', className, children }) {
  const [abierto, setAbierto] = useState(false)
  const [imagen, setImagen] = useState(null) // { blob, url }
  const [error, setError] = useState(false)
  const [guardada, setGuardada] = useState(false)

  const abrir = async (e) => {
    e.preventDefault()
    setAbierto(true)
    setError(false)
    setGuardada(false)
    try {
      setImagen(await generar())
    } catch (err) {
      console.error('imagen', err)
      setError(true)
    }
  }

  useEffect(() => {
    if (!abierto) return
    const onKey = (e) => e.key === 'Escape' && setAbierto(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [abierto])

  const archivo = imagen ? new File([imagen.blob], nombreArchivo, { type: 'image/png' }) : null
  const puedeCompartir = archivo && navigator.canShare?.({ files: [archivo] })

  const guardar = () => {
    const a = document.createElement('a')
    a.href = imagen.url
    a.download = nombreArchivo
    a.click()
    setGuardada(true)
  }

  const compartir = async () => {
    try {
      await navigator.share({ files: [archivo], title: 'Mi diseño' })
    } catch {
      /* el usuario canceló */
    }
  }

  return (
    <>
      <a className={className} href={waUrl} onClick={abrir}>{children}</a>

      {abierto && createPortal(
        <div className="overlay envio" onClick={() => setAbierto(false)}>
          <div className="envio-modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label="Enviar diseño">
            <button className="close" onClick={() => setAbierto(false)} aria-label="Cerrar">×</button>
            <h3>Tu diseño está listo</h3>
            <div className="envio-prev">
              {imagen ? <img src={imagen.url} alt="Imagen del diseño" /> : error ? <p>No pudimos generar la imagen, pero podés mandar el pedido igual.</p> : <p className="cargando">Armando la imagen…</p>}
            </div>
            <ol className="envio-pasos">
              <li className={guardada ? 'hecho' : ''}>
                <span>1</span>
                <div>
                  <strong>Guardá la imagen</strong>
                  <small>Así el que hace el conjunto tiene todo el diseño.</small>
                </div>
                <div className="envio-btns">
                  <button className="btn btn-primary" onClick={guardar} disabled={!imagen}>{guardada ? '✓ Guardada' : 'Guardar imagen'}</button>
                  {puedeCompartir && <button className="btn btn-ghost" onClick={compartir}>Compartir</button>}
                </div>
              </li>
              <li>
                <span>2</span>
                <div>
                  <strong>Abrí WhatsApp y adjuntala</strong>
                  <small>El pedido ya va escrito: solo sumá la imagen desde 📎.</small>
                </div>
                <a className="btn btn-wa" href={waUrl} target="_blank" rel="noopener noreferrer">Abrir WhatsApp</a>
              </li>
            </ol>
          </div>
        </div>,
        document.body
      )}
    </>
  )
}
