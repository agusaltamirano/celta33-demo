import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { TIENDA } from './src/tienda.config.js'

// Completa el <head> de index.html (título, descripción, color y fuentes) con los datos de tienda.config.js
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const familia = (f) => f.trim().replace(/\s+/g, '+') + ':wght@400;500;600;700'

function datosDeLaTienda() {
  return {
    name: 'datos-de-la-tienda',
    transformIndexHtml(html) {
      const fuentes = [...new Set([TIENDA.fuentes?.titulos, TIENDA.fuentes?.texto].filter(Boolean))]
      const fontsUrl = `https://fonts.googleapis.com/css2?${fuentes.map((f) => 'family=' + familia(f)).join('&')}&display=swap`
      return html
        .replaceAll('%NOMBRE%', esc(TIENDA.nombre))
        .replaceAll('%DESCRIPCION%', esc(TIENDA.descripcion))
        .replaceAll('%COLOR%', esc(TIENDA.colores?.primario || '#1f2a44'))
        .replaceAll('%IMAGEN%', esc(TIENDA.hero?.imagen || ''))
        .replaceAll('%FUENTES%', fontsUrl)
    },
  }
}

export default defineConfig({
  plugins: [react(), datosDeLaTienda()],
})
