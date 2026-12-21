import { reglas, ENLACE_GUIA_AUTORES, PDF_REGLAS } from '../../data/reglas.js'
import { esPendiente } from '../../data/pendiente.js'
import { Valor } from '../Pendiente.jsx'
import '../secciones.css'
import s from './Reglas.module.css'

export default function Reglas() {
  return (
    <section id="reglas" className="seccion-contenido" aria-labelledby="reglas-titulo">
      <div className="seccion-contenido__interior">
        <p className="seccion-contenido__etiqueta">Convocatoria</p>
        <h2 id="reglas-titulo">Reglas de participación</h2>
        <div className={s.bloques}>
          {reglas.map((b) => (
            <div key={b.titulo} className={s.bloque}>
              <h3>{b.titulo}</h3>
              <ul>
                {b.puntos.map((p, i) => (
                  <li key={i}>
                    <Valor texto={p} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className={s.acciones}>
          <a className="btn btn--ghost" href={ENLACE_GUIA_AUTORES}>
            <span className="btn__label">Plantilla y guía para autores</span>
          </a>
          {esPendiente(PDF_REGLAS) ? (
            <span className="dato-pendiente">PDF de reglas pendiente</span>
          ) : (
            <a className="btn btn--primary" href={PDF_REGLAS} download>
              <span className="btn__label">Descargar reglas (PDF)</span>
            </a>
          )}
        </div>
      </div>
    </section>
  )
}
