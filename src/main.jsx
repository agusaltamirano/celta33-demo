import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { STORE } from './config'
import './styles.css'
import './eme.css'

const root = document.documentElement
const { colores = {}, fuentes = {} } = STORE
if (colores.primario) root.style.setProperty('--primario', colores.primario)
if (colores.fondo) root.style.setProperty('--fondo', colores.fondo)
if (colores.texto) root.style.setProperty('--texto', colores.texto)
if (STORE.acento) root.style.setProperty('--marca', STORE.acento)
if (fuentes.titulos) root.style.setProperty('--font-titulos', `'${fuentes.titulos}'`)
if (fuentes.texto) root.style.setProperty('--font-texto', `'${fuentes.texto}'`)

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
