// HU-08 Avales y aliados.
// Fuente: Paquete Webmasters, datos-del-congreso.md y guia-de-marca.md.
// Logos: carpeta "Logos" del Drive de la Rama (compartida con el equipo web),
// recortados y pasados a WebP (menos de 30 KB cada uno) en src/assets/avales/.
// Son versiones a color, por eso se muestran sobre una tarjeta clara.
// Falta que la Presidencia de la Rama confirme el permiso de uso en la web.
// Regla de marca: van en esta franja aparte, nunca pegados al logo del congreso.

import logoRama from '../assets/avales/rama.webp'
import logoUnisimon from '../assets/avales/unisimon.webp'
import logoEmbs from '../assets/avales/embs.webp'
import logoCis from '../assets/avales/cis.webp'
import logoRas from '../assets/avales/ras.webp'
import logoEds from '../assets/avales/eds.webp'
import logoNpss from '../assets/avales/npss.webp'
import logoComputer from '../assets/avales/computer.webp'
import logoSsit from '../assets/avales/ssit.webp'
import logoWie from '../assets/avales/wie.webp'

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
  { id: 'rama', nombre: 'Rama Estudiantil IEEE Universidad Simón Bolívar', tipo: 'organizador', url: 'PENDIENTE', logo: logoRama },
  { id: 'unisimon', nombre: 'Universidad Simón Bolívar', tipo: 'organizador', url: 'https://www.unisimon.edu.co', logo: logoUnisimon },
  { id: 'embs', nombre: 'IEEE Engineering in Medicine and Biology Society (EMBS)', tipo: 'aval', url: 'https://www.embs.org', logo: logoEmbs },
  { id: 'cis', nombre: 'IEEE Computational Intelligence Society (CIS)', tipo: 'aval', url: 'https://cis.ieee.org', logo: logoCis },
  { id: 'ras', nombre: 'IEEE Robotics and Automation Society (RAS)', tipo: 'aval', url: 'https://www.ieee-ras.org', logo: logoRas },
  { id: 'eds', nombre: 'IEEE Electron Devices Society (EDS)', tipo: 'aval', url: 'https://eds.ieee.org', logo: logoEds },
  { id: 'npss', nombre: 'IEEE Nuclear and Plasma Sciences Society (NPSS)', tipo: 'aval', url: 'https://ieee-npss.org', logo: logoNpss },
  { id: 'computer', nombre: 'IEEE Computer Society', tipo: 'aval', url: 'https://www.computer.org', logo: logoComputer },
  { id: 'ssit', nombre: 'IEEE Society on Social Implications of Technology (SSIT)', tipo: 'aval', url: 'https://technologyandsociety.org', logo: logoSsit },
  { id: 'wie', nombre: 'IEEE Women in Engineering (WIE)', tipo: 'aval', url: 'https://wie.ieee.org', logo: logoWie },
  // Patrocinadores: aún no hay. Agregar con tipo 'patrocinador' cuando se confirmen.
]

/** @param {Aval[]} lista */
export function agruparPorTipo(lista) {
  return ORDEN_TIPOS.map((tipo) => ({ tipo, items: lista.filter((a) => a.tipo === tipo) })).filter(
    (g) => g.items.length > 0,
  )
}
