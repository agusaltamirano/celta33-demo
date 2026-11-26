export const money = (n) =>
  !n ? '' : new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(n)

export const totalStock = (p) => p.talles.reduce((acc, t) => acc + (p.stock[t] || 0), 0)

export const tallesDisponibles = (p) => p.talles.filter((t) => (p.stock[t] || 0) > 0)
