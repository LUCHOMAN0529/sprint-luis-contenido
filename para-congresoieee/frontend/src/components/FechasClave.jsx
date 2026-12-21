import { fechasClave, calcularEstados, formatearRango, hoyEnColombia } from '../data/fechas.js'
import Seccion from './Seccion.jsx'

const ETIQUETA = { vencida: 'Cerrada', proxima: 'Próxima', futura: '', pendiente: '' }

/** HU-09. `hoy` solo sirve para probar otra fecha ('AAAA-MM-DD'). */
export default function FechasClave({ hoy = hoyEnColombia() }) {
  const estados = calcularEstados(fechasClave, hoy)
  return (
    <Seccion id="fechas" etiqueta="Convocatoria" titulo="Fechas clave">
      <ol className="fechas">
        {fechasClave.map((f) => {
          const estado = estados[f.id]
          return (
            <li
              key={f.id}
              className={`fechas__item fechas__item--${estado}`}
              aria-current={estado === 'proxima' ? 'step' : undefined}
            >
              <span className="fechas__titulo">{f.titulo}</span>
              <span className="fechas__fecha">{formatearRango(f.fecha, f.fechaFin)}</span>
              {ETIQUETA[estado] && <span className="fechas__tag">{ETIQUETA[estado]}</span>}
            </li>
          )
        })}
      </ol>
    </Seccion>
  )
}
