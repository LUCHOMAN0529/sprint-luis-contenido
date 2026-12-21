// HU-08 Avales y aliados.
// Fuente: Paquete Webmasters, datos-del-congreso.md y guia-de-marca.md.
// Los logos de la Rama, la Universidad y las Sociedades están en el archivo de la
// Rama (no vienen en el paquete) y falta confirmar el permiso de uso de cada uno
// (Presidencia de la Rama). Logos en SVG o WebP, menos de 100 KB, en src/assets/avales/.
// Regla de marca: van en esta franja aparte, nunca pegados al logo del congreso.

/** @typedef {'aval' | 'organizador' | 'patrocinador' | 'aliado'} TipoAval */

/**
 * @typedef {Object} Aval
 * @property {string} id
 * @property {string} nombre
 * @property {TipoAval} tipo
 * @property {string} url
 * @property {string} [logo] Ruta del logo importado o URL. Sin logo se muestra el nombre.
 */

/** @type {Record<TipoAval, string>} */
export const TITULOS_TIPO = {
  organizador: 'Organiza',
  aval: 'Capítulos participantes',
  patrocinador: 'Patrocinan',
  aliado: 'Aliados',
}

/** Orden en que se muestran los grupos. @type {TipoAval[]} */
export const ORDEN_TIPOS = ['organizador', 'aval', 'patrocinador', 'aliado']

/** @type {Aval[]} */
export const avales = [
  { id: 'rama', nombre: 'Rama Estudiantil IEEE Universidad Simón Bolívar', tipo: 'organizador', url: 'PENDIENTE' },
  { id: 'unisimon', nombre: 'Universidad Simón Bolívar', tipo: 'organizador', url: 'https://www.unisimon.edu.co' },
  { id: 'embs', nombre: 'IEEE Engineering in Medicine and Biology Society (EMBS)', tipo: 'aval', url: 'https://www.embs.org' },
  { id: 'cis', nombre: 'IEEE Computational Intelligence Society (CIS)', tipo: 'aval', url: 'https://cis.ieee.org' },
  { id: 'ras', nombre: 'IEEE Robotics and Automation Society (RAS)', tipo: 'aval', url: 'https://www.ieee-ras.org' },
  { id: 'eds', nombre: 'IEEE Electron Devices Society (EDS)', tipo: 'aval', url: 'https://eds.ieee.org' },
  { id: 'npss', nombre: 'IEEE Nuclear and Plasma Sciences Society (NPSS)', tipo: 'aval', url: 'https://ieee-npss.org' },
  { id: 'computer', nombre: 'IEEE Computer Society', tipo: 'aval', url: 'https://www.computer.org' },
  { id: 'ssit', nombre: 'IEEE Society on Social Implications of Technology (SSIT)', tipo: 'aval', url: 'https://technologyandsociety.org' },
  { id: 'wie', nombre: 'IEEE Women in Engineering (WIE)', tipo: 'aval', url: 'https://wie.ieee.org' },
  // Patrocinadores: aún no hay. Agregar con tipo 'patrocinador' cuando se confirmen.
]

/** @param {Aval[]} lista */
export function agruparPorTipo(lista) {
  return ORDEN_TIPOS.map((tipo) => ({ tipo, items: lista.filter((a) => a.tipo === tipo) })).filter(
    (g) => g.items.length > 0,
  )
}
