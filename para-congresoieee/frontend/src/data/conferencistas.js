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

/**
 * Lista vacía a propósito: los ponentes llegan el próximo mes. Mientras esté vacía,
 * la sección muestra «Próximamente». Ejemplo de cómo se agrega uno:
 *
 *   { id: 'apellido-nombre', nombre: 'Nombre Apellido', cargo: 'Cargo',
 *     institucion: 'Institución', pais: 'País', tema: 'Título de la conferencia',
 *     biografia: 'Máximo 80 palabras.', foto: fotoImportada },
 *
 * @type {Conferencista[]}
 */
export const conferencistas = []

export const MAX_PALABRAS_BIO = 80

/** @param {string} texto */
export function contarPalabras(texto) {
  return texto.trim().split(/\s+/).filter(Boolean).length
}
