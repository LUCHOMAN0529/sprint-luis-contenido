import { esPendiente } from '../data/pendiente.js'

/** Muestra el valor, o un aviso visible si aún es PENDIENTE (dato sin confirmar). */
export default function Pendiente({ texto }) {
  if (esPendiente(texto)) {
    return (
      <span className="pendiente" title="Dato pendiente por confirmar">
        {texto}
      </span>
    )
  }
  return <>{texto}</>
}
