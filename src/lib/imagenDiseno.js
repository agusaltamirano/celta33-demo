// Arma una imagen PNG con el diseño completo (frente, espalda, short y resumen)
// a partir de las camisetas que ya están dibujadas en el configurador.

const FUENTE_DISPLAY = "'Bebas Neue', Impact, 'Arial Narrow', sans-serif"

const aBase64 = (buf) => {
  let bin = ''
  const bytes = new Uint8Array(buf)
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000))
  return btoa(bin)
}

// Descarga las tipografías usadas (solo los caracteres necesarios) y las embebe en la imagen
async function fuentesEmbebidas(familias, texto) {
  try {
    const q = familias.map((f) => `family=${f.replace(/ /g, '+')}${f === 'Teko' ? ':wght@600' : ''}`).join('&')
    const css = await (await fetch(`https://fonts.googleapis.com/css2?${q}&text=${encodeURIComponent(texto)}`)).text()
    const urls = [...css.matchAll(/url\((https:[^)]+)\)/g)].map((m) => m[1])
    let salida = css
    for (const u of urls) {
      const buf = await (await fetch(u)).arrayBuffer()
      salida = salida.replace(u, `data:font/woff2;base64,${aBase64(buf)}`)
    }
    return salida
  } catch {
    return '' // sin internet: se usa una letra de reemplazo
  }
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function prepararSvg(el, x, y, w) {
  const c = el.cloneNode(true)
  const [, , vw, vh] = c.getAttribute('viewBox').split(' ').map(Number)
  c.removeAttribute('class')
  c.setAttribute('x', x)
  c.setAttribute('y', y)
  c.setAttribute('width', w)
  c.setAttribute('height', (w * vh) / vw)
  return c.outerHTML.replaceAll('var(--display)', FUENTE_DISPLAY)
}

export async function generarImagenDiseno({ titulo, resumen, familias = [], textos = '', plantel = null, totales = '' }) {
  const frente = document.querySelector('.dis-cara:not(.dis-dorso) .dis-svg')
  const espalda = document.querySelector('.dis-dorso .dis-svg')
  if (!frente || !espalda) throw new Error('No encontré el diseño')
  const shortF = document.querySelector('.dis-cara:not(.dis-dorso) .dis-short')
  const shortE = document.querySelector('.dis-dorso .dis-short')
  const mediasF = document.querySelector('.dis-cara:not(.dis-dorso) .dis-medias')
  const mediasE = document.querySelector('.dis-dorso .dis-medias')

  const W = 1700
  const filas = plantel ? Math.ceil(plantel.length / 3) : 0
  const altoPlantel = plantel ? 150 + filas * 40 : 0
  const H = 1040 + altoPlantel
  const css = await fuentesEmbebidas(['Bebas Neue', ...familias], `P${textos}0123456789`)
  // Plantel: tres columnas con número, nombre y talle
  let tablaPlantel = ''
  if (plantel) {
    const y0 = 1040
    const colW = (W - 80) / 3
    tablaPlantel += `<rect x="40" y="${y0}" width="${W - 80}" height="${altoPlantel - 30}" rx="24" fill="#fff"/>`
    tablaPlantel += `<text x="70" y="${y0 + 56}" class="l">PLANTEL · ${plantel.length} JUGADORES</text>`
    if (totales) tablaPlantel += `<text x="${W - 70}" y="${y0 + 56}" class="s" text-anchor="end">${esc(totales)}</text>`
    plantel.forEach((j, i) => {
      const col = Math.floor(i / filas), fila = i % filas
      const x = 70 + col * colW, y = y0 + 110 + fila * 40
      tablaPlantel += `<text x="${x}" y="${y}" class="pn">${esc(j.numero ? '#' + j.numero : '#—')}</text>`
      tablaPlantel += `<text x="${x + 80}" y="${y}" class="r">${esc((j.nombre || 'sin nombre').toUpperCase())}</text>`
      tablaPlantel += `<text x="${x + colW - 60}" y="${y}" class="pt" text-anchor="end">${esc(j.talle)}</text>`
    })
  }
  // Resumen en renglones que entren en el panel (máx. ~40 caracteres)
  let y = 232
  const lineas = resumen
    .map((l) => {
      const [k, ...v] = l.split(': ')
      const palabras = `${k}: ${v.join(': ')}`.split(' ')
      const renglones = ['']
      for (const p of palabras) {
        if ((renglones.at(-1) + ' ' + p).trim().length > 40) renglones.push(p)
        else renglones[renglones.length - 1] = (renglones.at(-1) + ' ' + p).trim()
      }
      const bloque = renglones
        .map((r, i) => {
          const txt = i === 0 ? r.replace(`${k}:`, '').trim() : r
          const linea = i === 0
            ? `<text x="1170" y="${y}" class="r"><tspan class="k">${esc(k)}:</tspan> ${esc(txt)}</text>`
            : `<text x="1190" y="${y}" class="r">${esc(txt)}</text>`
          y += 32
          return linea
        })
        .join('')
      y += 8
      return bloque
    })
    .join('')

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<style>${css}
text{font-family:${FUENTE_DISPLAY}}
.dis-logo{font-size:34px;font-style:italic;font-weight:700}
.dis-sponsor{font-size:40px;letter-spacing:.02em}
.t{font:700 54px ${FUENTE_DISPLAY};letter-spacing:.02em}
.s{font:500 22px Arial,Helvetica,sans-serif;fill:#666}
.l{font:700 22px Arial,Helvetica,sans-serif;letter-spacing:.12em;fill:#888}
.r{font:400 23px Arial,Helvetica,sans-serif;fill:#222}
.k{font-weight:700}
.pn{font:700 26px ${FUENTE_DISPLAY};fill:#111}
.pt{font:700 22px Arial,Helvetica,sans-serif;fill:#0a8f8c}
</style>
<rect width="${W}" height="${H}" fill="#f2f2f0"/>
<rect x="1140" y="120" width="520" height="${1040 - 160}" rx="24" fill="#fff"/>
<text x="40" y="78" class="t">${esc(titulo)}</text>
<text x="1170" y="180" class="l">DETALLE DEL DISEÑO</text>
<text x="300" y="1000" class="l" text-anchor="middle">FRENTE</text>
<text x="840" y="1000" class="l" text-anchor="middle">ESPALDA</text>
${prepararSvg(frente, 40, 110, 520)}
${prepararSvg(espalda, 580, 110, 520)}
${shortF ? prepararSvg(shortF, mediasF ? 70 : 140, 640, mediasF ? 300 : 320) : ''}
${shortE ? prepararSvg(shortE, mediasE ? 610 : 680, 640, mediasE ? 300 : 320) : ''}
${mediasF ? prepararSvg(mediasF, 390, 690, 150) : ''}
${mediasE ? prepararSvg(mediasE, 930, 690, 150) : ''}
${lineas}
<text x="1170" y="${1040 - 64}" class="s">Diseño armado en la web · vista previa</text>
${tablaPlantel}
</svg>`

  const img = new Image()
  img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)
  await img.decode()
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  canvas.getContext('2d').drawImage(img, 0, 0)
  const blob = await new Promise((r) => canvas.toBlob(r, 'image/png'))
  return { blob, url: URL.createObjectURL(blob) }
}
