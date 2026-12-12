import { reglas, ENLACE_GUIA_AUTORES, PDF_REGLAS } from '../../data/reglas'
import { esPendiente } from '../../data/pendiente'
import { Valor } from '../Pendiente'
import '../secciones.css'
import s from './Reglas.module.css'

export default function Reglas() {
  return (
    <section id="reglas" className={s.seccion} aria-labelledby="reglas-titulo">
      <h2 id="reglas-titulo">Reglas de participación</h2>
      {reglas.map((b) => (
        <div key={b.titulo} className={s.bloque}>
          <h3>{b.titulo}</h3>
          <ul>
            {b.puntos.map((p, i) => (
              <li key={i}><Valor texto={p} /></li>
            ))}
          </ul>
        </div>
      ))}
      <div className={s.acciones}>
        <a href={ENLACE_GUIA_AUTORES}>Plantilla y guía para autores</a>
        {esPendiente(PDF_REGLAS) ? (
          <span className="dato-pendiente">PDF de reglas pendiente</span>
        ) : (
          <a href={PDF_REGLAS} download>Descargar reglas (PDF)</a>
        )}
      </div>
    </section>
  )
}
