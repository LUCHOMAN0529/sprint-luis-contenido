import { avales, agruparPorTipo, TITULOS_TIPO } from '../../data/avales'
import { esPendiente } from '../../data/pendiente'
import { Valor } from '../Pendiente'
import '../secciones.css'
import s from './Avales.module.css'

export default function Avales() {
  const grupos = agruparPorTipo(avales)
  return (
    <section id="avales" className={s.seccion} aria-labelledby="avales-titulo">
      <h2 id="avales-titulo">Avales y aliados</h2>
      {grupos.map((g) => (
        <div key={g.tipo} className={s.grupo}>
          <h3>{TITULOS_TIPO[g.tipo]}</h3>
          <ul className={s.logos}>
            {g.items.map((a) => {
              const contenido = a.logo ? (
                <img src={a.logo} alt={a.nombre} className={s.logo} loading="lazy" />
              ) : (
                <span className={s.nombre}><Valor texto={a.nombre} /></span>
              )
              return (
                <li key={a.id}>
                  {esPendiente(a.url) ? (
                    contenido
                  ) : (
                    <a href={a.url} target="_blank" rel="noopener noreferrer" aria-label={`${a.nombre} (abre en otra pestaña)`}>
                      {contenido}
                    </a>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </section>
  )
}
