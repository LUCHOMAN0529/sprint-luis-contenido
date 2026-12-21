// HU-09 Fechas clave de la convocatoria.
// Fuente: Paquete Webmasters, 04_Contenido/datos-del-congreso.md.
// Las fechas del congreso NO se escriben aquí: se toman de congreso.js
// (la misma que usa la cuenta regresiva del hero), para no tener dos fechas distintas.
import { congreso } from './congreso.js'

/**
 * @typedef {Object} FechaClave
 * @property {string} id
 * @property {string} titulo
 * @property {string} fecha     'AAAA-MM-DD' (hora de Colombia) o 'PENDIENTE'
 * @property {string} [fechaFin] Para un rango, por ejemplo los días del congreso.
 */

const ES_FECHA = /^\d{4}-\d{2}-\d{2}$/

/** '2027-08-26' + 2 → '2027-08-28' */
function sumarDias(iso, dias) {
  const [a, m, d] = iso.split('-').map(Number)
  return new Date(Date.UTC(a, m - 1, d + dias)).toISOString().slice(0, 10)
}

export const INICIO_EVENTO = congreso.fechaISO.slice(0, 10)
export const FIN_EVENTO =
  congreso.cifras?.dias > 1 ? sumarDias(INICIO_EVENTO, congreso.cifras.dias - 1) : undefined

/** Inauguración (para quien la necesite; la cuenta regresiva ya usa congreso.fechaISO). */
export const INAUGURACION = congreso.fechaISO

/** @type {FechaClave[]} */
export const fechasClave = [
  { id: 'apertura', titulo: 'Apertura de la convocatoria (propuesta: febrero de 2027)', fecha: 'PENDIENTE' },
  { id: 'inicio-revision', titulo: 'Empieza la revisión y la notificación continua', fecha: '2027-03-14' },
  { id: 'prioridad', titulo: 'Fecha de prioridad: los trabajos entregados antes se revisan primero', fecha: '2027-03-28' },
  { id: 'cierre-preventa', titulo: 'Cierra la preventa de inscripciones', fecha: '2027-04-30' },
  { id: 'cierre-envios', titulo: 'Último día para postular trabajos (11:59 p. m., hora de Colombia)', fecha: '2027-05-01' },
  { id: 'notificacion', titulo: 'Última notificación', fecha: '2027-05-08' },
  { id: 'evento', titulo: 'Congreso', fecha: INICIO_EVENTO, fechaFin: FIN_EVENTO },
]

/** @typedef {'vencida' | 'proxima' | 'futura' | 'pendiente'} EstadoFecha */

/** Convierte 'AAAA-MM-DD' en un número comparable (AAAAMMDD). */
function aNumero(iso) {
  return Number(iso.replaceAll('-', ''))
}

/** Fecha de hoy en Colombia como 'AAAA-MM-DD'. */
export function hoyEnColombia(ahora = new Date()) {
  return ahora.toLocaleDateString('en-CA', { timeZone: 'America/Bogota' })
}

/**
 * Estado de cada fecha respecto a hoy: las pasadas quedan "vencida", la
 * primera que no ha pasado es "proxima" y las demás "futura".
 * Una fecha cuenta como vencida a partir del día siguiente.
 * @param {FechaClave[]} lista
 * @param {string} hoy 'AAAA-MM-DD'
 * @returns {Record<string, EstadoFecha>}
 */
export function calcularEstados(lista, hoy) {
  const estados = {}
  const hoyN = aNumero(hoy)
  let proximaAsignada = false
  const ordenadas = [...lista].sort((a, b) => {
    const va = ES_FECHA.test(a.fecha) ? aNumero(a.fecha) : Infinity
    const vb = ES_FECHA.test(b.fecha) ? aNumero(b.fecha) : Infinity
    return va - vb
  })
  for (const f of ordenadas) {
    if (!ES_FECHA.test(f.fecha)) {
      estados[f.id] = 'pendiente'
      continue
    }
    const fin = f.fechaFin && ES_FECHA.test(f.fechaFin) ? f.fechaFin : f.fecha
    if (aNumero(fin) < hoyN) {
      estados[f.id] = 'vencida'
    } else if (!proximaAsignada) {
      estados[f.id] = 'proxima'
      proximaAsignada = true
    } else {
      estados[f.id] = 'futura'
    }
  }
  return estados
}

/** '2027-08-26' → '26 de agosto de 2027'. */
export function formatearFecha(iso, idioma = 'es-CO') {
  if (!ES_FECHA.test(iso)) return 'Por definir'
  const [a, m, d] = iso.split('-').map(Number)
  return new Date(Date.UTC(a, m - 1, d)).toLocaleDateString(idioma, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

/**
 * Rango legible: '2027-08-26' a '2027-08-28' → '26 al 28 de agosto de 2027'.
 * Si cambian el mes o el año se escribe completo cada extremo.
 */
export function formatearRango(inicio, fin, idioma = 'es-CO') {
  if (!fin || fin === inicio || !ES_FECHA.test(inicio) || !ES_FECHA.test(fin)) return formatearFecha(inicio, idioma)
  const [ai, mi, di] = inicio.split('-').map(Number)
  const [af, mf] = fin.split('-').map(Number)
  if (ai === af && mi === mf) return `${di} al ${formatearFecha(fin, idioma)}`
  return `${formatearFecha(inicio, idioma)} al ${formatearFecha(fin, idioma)}`
}
