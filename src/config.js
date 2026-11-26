// No hace falta editar este archivo: la configuración de cada cliente está en tienda.config.js
import { TIENDA, CATEGORIAS, ENVIOS } from './tienda.config'

// Acepta el número en cualquier formato argentino y lo pasa al que pide WhatsApp (549 + área + número).
// Ej: "11 2345-6789", "011 15 2345-6789", "+54 9 11 2345 6789" -> "5491123456789"
export function normalizarWhatsApp(valor) {
  let n = String(valor).replace(/\D/g, '')
  if (n.startsWith('00')) n = n.slice(2)
  if (n.startsWith('0')) n = n.slice(1)
  // Quitar el 15 de celulares escritos como "11 15 2345-6789"
  const m = /^(\d{2,4})15(\d{6,8})$/.exec(n)
  if (m && (m[1] + m[2]).length === 10) n = m[1] + m[2]
  if (n.length === 10) n = '549' + n
  if (n.length === 12 && n.startsWith('54') && !n.startsWith('549')) n = '549' + n.slice(2)
  return n
}

export const STORE = {
  ...TIENDA,
  // Las variables de entorno (Amplify / Vercel) tienen prioridad si existen
  whatsapp: normalizarWhatsApp(import.meta.env.VITE_WHATSAPP_NUMBER || TIENDA.whatsapp),
  instagram: (import.meta.env.VITE_INSTAGRAM || TIENDA.instagram || '').replace(/^@/, ''),
  stockCsvUrl: import.meta.env.VITE_STOCK_CSV_URL || TIENDA.stockCsvUrl || '',
}

export { CATEGORIAS, ENVIOS }

// Envío que tiene "gratis desde" (si hay alguno)
export const ENVIO_GRATIS = ENVIOS.find((e) => e.gratisDesde) ?? null
export const ENVIO_GRATIS_DESDE = ENVIO_GRATIS?.gratisDesde ?? null
