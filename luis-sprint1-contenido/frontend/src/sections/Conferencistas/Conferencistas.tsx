import { useState } from 'react'
import { conferencistas, type Conferencista } from '../../data/conferencistas'
import { Valor } from '../Pendiente'
import '../secciones.css'
import s from './Conferencistas.module.css'

// Silueta genérica para quien no tenga foto (o si la foto no carga).
const FOTO_GENERICA =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#dfe6ee"/><circle cx="50" cy="38" r="18" fill="#9aabbd"/><ellipse cx="50" cy="88" rx="32" ry="24" fill="#9aabbd"/></svg>',
  )

function Tarjeta({ c }: { c: Conferencista }) {
  const [abierta, setAbierta] = useState(false)
  const idBio = `bio-${c.id}`
  return (
    <article className={s.tarjeta}>
      <img
        className={s.foto}
        src={c.foto || FOTO_GENERICA}
        alt={`Foto de ${c.nombre}`}
        loading="lazy"
        onError={(e) => {
          e.currentTarget.src = FOTO_GENERICA
        }}
      />
      <h3><Valor texto={c.nombre} /></h3>
      <p className={s.cargo}>
        <Valor texto={c.cargo} />, <Valor texto={c.institucion} /> (<Valor texto={c.pais} />)
      </p>
      <p className={s.tema}><Valor texto={c.tema} /></p>
      <button
        type="button"
        className={s.botonBio}
        aria-expanded={abierta}
        aria-controls={idBio}
        onClick={() => setAbierta((v) => !v)}
      >
        {abierta ? 'Ocultar biografía' : 'Ver biografía'}
      </button>
      <p id={idBio} className={s.bio} hidden={!abierta}>
        <Valor texto={c.biografia} />
      </p>
    </article>
  )
}

export default function Conferencistas() {
  return (
    <section id="conferencistas" className={s.seccion} aria-labelledby="conf-titulo">
      <h2 id="conf-titulo">Conferencistas invitados</h2>
      <div className={s.rejilla}>
        {conferencistas.map((c) => (
          <Tarjeta key={c.id} c={c} />
        ))}
      </div>
    </section>
  )
}
