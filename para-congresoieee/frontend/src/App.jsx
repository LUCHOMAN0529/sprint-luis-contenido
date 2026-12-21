import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import FechasClave from './sections/FechasClave/FechasClave.jsx'
import Reglas from './sections/Reglas/Reglas.jsx'
import Conferencistas from './sections/Conferencistas/Conferencistas.jsx'
import Sede from './sections/Sede/Sede.jsx'
import Avales from './sections/Avales/Avales.jsx'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <Navbar />
      <main id="contenido" tabIndex={-1}>
        <Hero />
        <FechasClave />
        <Reglas />
        <Conferencistas />
        <Sede />
        <Avales />
      </main>
    </>
  )
}
