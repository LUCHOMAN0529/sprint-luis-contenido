import { useState } from 'react'
import { conferencistas } from '../data/conferencistas.js'
import HudFrame from './HudFrame.jsx'
import Pendiente from './Pendiente.jsx'
import Seccion from './Seccion.jsx'

// Silueta para quien no tenga foto (o si la foto no carga).
const FOTO_GENERICA =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#0b2346"/><circle cx="50" cy="38" r="18" fill="#3d5f8a"/><ellipse cx="50" cy="88" rx="32" ry="24" fill="#3d5f8a"/></svg>',
  )

function Ponente({ c }) {
  const [abierta, setAbierta] = useState(false)
  const idBio = `bio-${c.id}`
  return (
    <HudFrame as="article" className="ponente">
      <img
        className="ponente__foto"
        src={c.foto || FOTO_GENERICA}
        alt={`Foto de ${c.nombre}`}
        loading="lazy"
        onError={(e) => {
          e.currentTarget.src = FOTO_GENERICA
        }}
      />
      <h3 className="ponente__nombre">
        <Pendiente texto={c.nombre} />
      </h3>
      <p className="ponente__cargo">
        <Pendiente texto={c.cargo} />, <Pendiente texto={c.institucion} /> (<Pendiente texto={c.pais} />)
      </p>
      <p className="ponente__tema">
        <Pendiente texto={c.tema} />
      </p>
      <button
        type="button"
        className="ponente__toggle"
        aria-expanded={abierta}
        aria-controls={idBio}
        onClick={() => setAbierta((v) => !v)}
      >
        {abierta ? 'Ocultar biografía' : 'Ver biografía'}
      </button>
      <p id={idBio} className="ponente__bio" hidden={!abierta}>
        <Pendiente texto={c.biografia} />
      </p>
    </HudFrame>
  )
}

/** HU-07. Para agregar un ponente basta añadirlo en src/data/conferencistas.js. */
export default function Conferencistas() {
  return (
    <Seccion id="conferencistas" etiqueta="Ponentes" titulo="Conferencistas invitados">
      {conferencistas.length === 0 ? (
        <HudFrame className="ponentes__pronto">
          <p className="ponentes__pronto-texto">Próximamente anunciaremos a los conferencistas invitados.</p>
        </HudFrame>
      ) : (
        <div className="ponentes">
          {conferencistas.map((c) => (
            <Ponente key={c.id} c={c} />
          ))}
        </div>
      )}
    </Seccion>
  )
}
