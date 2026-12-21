import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import FechasClave from './components/FechasClave.jsx'
import Reglas from './components/Reglas.jsx'
import Conferencistas from './components/Conferencistas.jsx'
import Sede from './components/Sede.jsx'
import Avales from './components/Avales.jsx'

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
