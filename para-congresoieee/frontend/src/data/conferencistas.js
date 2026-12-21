// HU-07 Conferencistas invitados. Para agregar uno, añade un objeto a la lista;
// no hay que tocar el componente. Foto: archivo en src/assets/conferencistas/
// importado arriba, o una URL. Sin foto se muestra una silueta.
//
// Estado (Paquete Webmasters): cada capítulo solicita un ponente DLP en
// diciembre de 2026; aún no hay ninguno confirmado.

/**
 * @typedef {Object} Conferencista
 * @property {string} id
 * @property {string} nombre
 * @property {string} cargo
 * @property {string} institucion
 * @property {string} pais
 * @property {string} tema
 * @property {string} biografia Máximo 80 palabras.
 * @property {string} [foto]
 */

/** @type {Conferencista[]} */
export const conferencistas = [
  {
    id: 'ejemplo-1',
    nombre: 'PENDIENTE: ponente por confirmar',
    cargo: 'PENDIENTE: cargo',
    institucion: 'PENDIENTE: institución',
    pais: 'PENDIENTE',
    tema: 'PENDIENTE: título de la conferencia',
    biografia: 'PENDIENTE: biografía corta, máximo 80 palabras.',
  },
]

export const MAX_PALABRAS_BIO = 80

/** @param {string} texto */
export function contarPalabras(texto) {
  return texto.trim().split(/\s+/).filter(Boolean).length
}
