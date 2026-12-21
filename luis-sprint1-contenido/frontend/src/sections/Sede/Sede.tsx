import { sede } from '../../data/sede'
import { esPendiente } from '../../data/pendiente'
import { Valor } from '../Pendiente'
import '../secciones.css'
import s from './Sede.module.css'

export default function Sede() {
  const destino = encodeURIComponent(sede.busquedaMapa)
  const hayMapa = !esPendiente(sede.busquedaMapa)

  return (
    <section id="sede" className={s.seccion} aria-labelledby="sede-titulo">
      <h2 id="sede-titulo">Sede y cómo llegar</h2>
      <div className={s.contenido}>
        <div className={s.datos}>
          <h3><Valor texto={sede.nombre} /></h3>
          <p>
            <Valor texto={sede.direccion} />, <Valor texto={sede.ciudad} />
            <br />
            <Valor texto={sede.direccionCalle} />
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
              className={s.boton}
              href={hayMapa ? `https://www.google.com/maps/dir/?api=1&destination=${destino}` : undefined}
              aria-disabled={!hayMapa}
              target="_blank"
              rel="noopener noreferrer"
            >
              Cómo llegar (Google Maps)
            </a>
            <a
              className={s.botonSecundario}
              href={hayMapa ? `https://waze.com/ul?q=${destino}&navigate=yes` : undefined}
              aria-disabled={!hayMapa}
              target="_blank"
              rel="noopener noreferrer"
            >
              Abrir en Waze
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
            <p className="dato-pendiente">El mapa aparece cuando se confirme la dirección.</p>
          )}
        </div>
      </div>
    </section>
  )
}
