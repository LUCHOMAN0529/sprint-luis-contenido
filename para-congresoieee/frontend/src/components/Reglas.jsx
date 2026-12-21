import { reglas, ENLACE_GUIA_AUTORES, PDF_REGLAS } from '../data/reglas.js'
import { esPendiente } from '../data/pendiente.js'
import HudFrame from './HudFrame.jsx'
import Pendiente from './Pendiente.jsx'
import Seccion from './Seccion.jsx'
import { ArrowIcon } from './Icons.jsx'

/** HU-10 Reglas de participación. */
export default function Reglas() {
  return (
    <Seccion id="reglas" etiqueta="Convocatoria" titulo="Reglas de participación">
      <div className="reglas">
        {reglas.map((b) => (
          <HudFrame key={b.titulo} className="reglas__bloque">
            <h3 className="reglas__titulo">{b.titulo}</h3>
            <ul className="reglas__lista">
              {b.puntos.map((p, i) => (
                <li key={i}>
                  <Pendiente texto={p} />
                </li>
              ))}
            </ul>
          </HudFrame>
        ))}
      </div>
      <div className="seccion__acciones">
        <a className="btn btn--ghost" href={ENLACE_GUIA_AUTORES}>
          <span className="btn__label">Plantilla y guía para autores</span>
          <span className="btn__icon">
            <ArrowIcon />
          </span>
        </a>
        {esPendiente(PDF_REGLAS) ? (
          <span className="pendiente">PDF de reglas pendiente</span>
        ) : (
          <a className="btn btn--primary" href={PDF_REGLAS} download>
            <span className="btn__label">Descargar reglas (PDF)</span>
            <span className="btn__icon">
              <ArrowIcon />
            </span>
          </a>
        )}
      </div>
    </Seccion>
  )
}
