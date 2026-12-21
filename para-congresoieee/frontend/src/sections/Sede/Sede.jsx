import { sede } from '../../data/sede.js'
import { esPendiente } from '../../data/pendiente.js'
import { Valor } from '../Pendiente.jsx'
import '../secciones.css'
import s from './Sede.module.css'

export default function Sede() {
  const destino = encodeURIComponent(sede.busquedaMapa)
  const hayMapa = !esPendiente(sede.busquedaMapa)

  return (
    <section id="sede" className="seccion-contenido" aria-labelledby="sede-titulo">
      <div className="seccion-contenido__interior">
        <p className="seccion-contenido__etiqueta">Lugar</p>
        <h2 id="sede-titulo">Sede y cómo llegar</h2>
        <div className={s.contenido}>
          <div>
            <h3>
              <Valor texto={sede.nombre} />
            </h3>
            <p>
              <Valor texto={sede.direccion} />, <Valor texto={sede.ciudad} />
            </p>
            {(sede.horario.length > 0 || sede.aforo != null) && (
              <dl className={s.ficha}>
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
            <div className={s.botones}>
              <a
                className="btn btn--primary"
                href={hayMapa ? `https://www.google.com/maps/dir/?api=1&destination=${destino}` : undefined}
                aria-disabled={!hayMapa}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="btn__label">Cómo llegar · Maps</span>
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
            <ul className={s.indicaciones}>
              {sede.indicaciones.map((i) => (
                <li key={i.titulo}>
                  <strong>{i.titulo}:</strong> <Valor texto={i.texto} />
                </li>
              ))}
            </ul>
          </div>
          <div className={s.mapa}>
            {hayMapa ? (
              <iframe
                title={`Mapa de ${sede.nombre}`}
                src={`https://www.google.com/maps?q=${destino}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <p className={s.mapaVacio}>
                <span className="dato-pendiente">El mapa aparece cuando se confirme la dirección.</span>
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
