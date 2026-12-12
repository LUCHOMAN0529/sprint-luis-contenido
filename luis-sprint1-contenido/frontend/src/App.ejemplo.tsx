// Vista previa local de las secciones de Luis. NO reemplaza App.tsx del equipo:
// en App.tsx solo se agregan los imports y las etiquetas (ver LEEME).
import Sede from './sections/Sede/Sede'
import Conferencistas from './sections/Conferencistas/Conferencistas'
import Avales from './sections/Avales/Avales'
import FechasClave from './sections/FechasClave/FechasClave'
import Reglas from './sections/Reglas/Reglas'

export default function AppEjemplo() {
  return (
    <main>
      <FechasClave />
      <Conferencistas />
      <Reglas />
      <Sede />
      <Avales />
    </main>
  )
}
