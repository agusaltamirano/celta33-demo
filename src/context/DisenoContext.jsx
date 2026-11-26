import { createContext, useContext, useState } from 'react'

// Comparte el diseño armado en el configurador con el cotizador,
// y permite cargar un modelo del catálogo en el configurador.
const DisenoContext = createContext({ diseno: null, setDiseno: () => {}, plantilla: null, setPlantilla: () => {} })

export function DisenoProvider({ children }) {
  const [diseno, setDiseno] = useState(null)
  const [plantilla, setPlantilla] = useState(null)
  return <DisenoContext.Provider value={{ diseno, setDiseno, plantilla, setPlantilla }}>{children}</DisenoContext.Provider>
}

export const useDiseno = () => useContext(DisenoContext)
