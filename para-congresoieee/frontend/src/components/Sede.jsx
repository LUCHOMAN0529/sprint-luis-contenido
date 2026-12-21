import { sede } from '../data/sede.js'
import { esPendiente } from '../data/pendiente.js'
import HudFrame from './HudFrame.jsx'
import Pendiente from './Pendiente.jsx'
import Seccion from './Seccion.jsx'
import { ArrowIcon } from './Icons.jsx'

/** HU-06. Maps, Waze y el mapa se activan solos cuando hay `busquedaMapa`. */
export default function Sede() {
  const destino = encodeURIComponent(sede.busquedaMapa)
  const hayMapa = !esPendiente(sede.busquedaMapa)

  return (
    <Seccion id="sede" etiqueta="Lugar" titulo="Sede y cómo llegar">
      <div className="sede">
        <div className="sede__datos">
          <h3 className="sede__nombre">
            <Pendiente texto={sede.nombre} />
          </h3>
          <p className="sede__direccion">
            <Pendiente texto={sede.direccion} />, <Pendiente texto={sede.ciudad} />
            <br />
            <Pendiente texto={sede.direccionCalle} />
          </p>
          {(sede.horario.length > 0 || sede.aforo != null) && (
            <dl className="sede__ficha">
              {sede.horario.length > 0 && (
                <>
                  <dt>Horario</dt>
                  <dd>De {sede.horario.join(' y de ')}</dd>
                </>
              )}
              {sede.aforo != null && (
                <>
                  <dt>Aforo máximo</dt>
                  <dd>{sede.aforo} personas</dd>
                </>
              )}
            </dl>
          )}
          <div className="seccion__acciones">
            <a
              className="btn btn--primary"
              href={hayMapa ? `https://www.google.com/maps/dir/?api=1&destination=${destino}` : undefined}
              aria-disabled={!hayMapa}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="btn__label">Cómo llegar · Maps</span>
              <span className="btn__icon">
                <ArrowIcon />
              </span>
            </a>
            <a
              className="btn btn--ghost"
              href={hayMapa ? `https://waze.com/ul?q=${destino}&navigate=yes` : undefined}
              aria-disabled={!hayMapa}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="btn__label">Abrir en Waze</span>
            </a>
          </div>
          <ul className="sede__indicaciones">
            {sede.indicaciones.map((i) => (
              <li key={i.titulo}>
                <strong>{i.titulo}:</strong> <Pendiente texto={i.texto} />
              </li>
            ))}
          </ul>
        </div>
        <HudFrame className="sede__mapa">
          {hayMapa ? (
            <iframe
              title={`Mapa de ${sede.nombre}`}
              src={`https://www.google.com/maps?q=${destino}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          ) : (
            <span className="pendiente">El mapa aparece cuando se confirme la dirección.</span>
          )}
        </HudFrame>
      </div>
    </Seccion>
  )
}
