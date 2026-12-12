import { fechasClave, calcularEstados, formatearFecha, hoyEnColombia } from '../../data/fechas'
import '../secciones.css'
import s from './FechasClave.module.css'

type Props = {
  /** Solo para pruebas: simula otra fecha de hoy ('AAAA-MM-DD'). */
  hoy?: string
}

const ETIQUETA = { vencida: 'Cerrada', proxima: 'Próxima', futura: '', pendiente: 'Por definir' } as const

export default function FechasClave({ hoy = hoyEnColombia() }: Props) {
  const estados = calcularEstados(fechasClave, hoy)
  return (
    <section id="fechas" className={s.seccion} aria-labelledby="fechas-titulo">
      <h2 id="fechas-titulo">Fechas clave</h2>
      <ol className={s.linea}>
        {fechasClave.map((f) => {
          const estado = estados[f.id]
          return (
            <li key={f.id} className={`${s.item} ${s[estado]}`} aria-current={estado === 'proxima' ? 'step' : undefined}>
              <span className={s.titulo}>{f.titulo}</span>
              <span className={s.fecha}>
                {formatearFecha(f.fecha)}
                {f.fechaFin && f.fechaFin !== f.fecha && f.fecha !== 'PENDIENTE' ? ` al ${formatearFecha(f.fechaFin)}` : ''}
              </span>
              {ETIQUETA[estado] && <span className={s.etiqueta}>{ETIQUETA[estado]}</span>}
            </li>
          )
        })}
      </ol>
    </section>
  )
}
