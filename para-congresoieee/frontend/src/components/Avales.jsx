import { avales, agruparPorTipo, TITULOS_TIPO } from '../data/avales.js'
import { esPendiente } from '../data/pendiente.js'
import Pendiente from './Pendiente.jsx'
import Seccion from './Seccion.jsx'

/** HU-08. Logos de terceros en su propia franja, nunca junto al logo del congreso. */
export default function Avales() {
  const grupos = agruparPorTipo(avales)
  return (
    <Seccion id="avales" etiqueta="Respaldo" titulo="Avales y aliados">
      {grupos.map((g) => (
        <div key={g.tipo} className="avales__grupo">
          <h3 className="avales__titulo">{TITULOS_TIPO[g.tipo]}</h3>
          <ul className="avales__lista">
            {g.items.map((a) => {
              const contenido = a.logo ? (
                <img src={a.logo} alt={a.nombre} className="avales__logo" loading="lazy" />
              ) : (
                <span className="avales__nombre">
                  <Pendiente texto={a.nombre} />
                </span>
              )
              return (
                <li key={a.id}>
                  {esPendiente(a.url) ? (
                    contenido
                  ) : (
                    <a
                      className="avales__link"
                      href={a.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${a.nombre} (abre en otra pestaña)`}
                    >
                      {contenido}
                    </a>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </Seccion>
  )
}
