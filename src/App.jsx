import { Header, Hero, Catalogo, Trabajos, ComoFunciona, EnTuWeb, Footer, WhatsFlotante } from './components/Secciones'
import Disenador from './components/Disenador'
import Cotizador from './components/Cotizador'
import { DisenoProvider } from './context/DisenoContext'
import TiendaClub from './components/TiendaClub'

export default function App() {
  return (
    <DisenoProvider>
      <Header />
      <main>
        <Hero />
        <Disenador />
        <Cotizador />
        <Catalogo />
        <Trabajos />
        <TiendaClub />
        <ComoFunciona />
        <EnTuWeb />
      </main>
      <Footer />
      <WhatsFlotante />
    </DisenoProvider>
  )
}
