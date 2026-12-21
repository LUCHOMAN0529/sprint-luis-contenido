import { fechasClave, calcularEstados, formatearRango, hoyEnColombia } from '../../data/fechas.js'
import '../secciones.css'
import s from './FechasClave.module.css'

const ETIQUETA = { vencida: 'Cerrada', proxima: 'Próxima', futura: '', pendiente: '' }

/** @param {{ hoy?: string }} props  hoy: solo para pruebas, simula otra fecha ('AAAA-MM-DD'). */
export default function FechasClave({ hoy = hoyEnColombia() }) {
  const estados = calcularEstados(fechasClave, hoy)
  return (
    <section id="fechas" className="seccion-contenido" aria-labelledby="fechas-titulo">
      <div className="seccion-contenido__interior">
        <p className="seccion-contenido__etiqueta">Convocatoria</p>
        <h2 id="fechas-titulo">Fechas clave</h2>
        <ol className={s.linea}>
          {fechasClave.map((f) => {
            const estado = estados[f.id]
            return (
              <li key={f.id} className={`${s.item} ${s[estado]}`} aria-current={estado === 'proxima' ? 'step' : undefined}>
                <span className={s.titulo}>{f.titulo}</span>
                <span className={s.fecha}>{formatearRango(f.fecha, f.fechaFin)}</span>
                {ETIQUETA[estado] && <span className={s.etiqueta}>{ETIQUETA[estado]}</span>}
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
