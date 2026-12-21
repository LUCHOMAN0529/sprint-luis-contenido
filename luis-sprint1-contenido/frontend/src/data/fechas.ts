// HU-09 Fechas clave. Única fuente de fechas del sitio: la cuenta regresiva de
// Adam (HU-02) debe importar FECHA_INICIO_EVENTO desde aquí.
// Formato de fecha: 'AAAA-MM-DD' (hora de Colombia).
export type FechaClave = {
  id: string
  titulo: string
  /** 'AAAA-MM-DD' o 'PENDIENTE' */
  fecha: string
  /** Para un rango, por ejemplo los días del evento. */
  fechaFin?: string
}

// Fuente: Paquete Webmasters, datos-del-congreso.md (28 nov 2026).
// Actualización del equipo (21 dic 2026): el congreso pasa al 19 de agosto de 2027, un solo día.
// OJO: el Paquete Webmasters del 4 dic 2026 dice 26 al 28 de agosto; el equipo decidió usar el 19 de agosto.
export const fechasClave: FechaClave[] = [
  { id: 'apertura', titulo: 'Apertura de la convocatoria (propuesta: febrero de 2027)', fecha: 'PENDIENTE' },
  { id: 'inicio-revision', titulo: 'Empieza la revisión y la notificación continua', fecha: '2027-03-14' },
  { id: 'prioridad', titulo: 'Fecha de prioridad: los trabajos entregados antes se revisan primero', fecha: '2027-03-28' },
  { id: 'cierre-preventa', titulo: 'Cierra la preventa de inscripciones', fecha: '2027-04-30' },
  { id: 'cierre-envios', titulo: 'Último día para postular trabajos (11:59 p. m., hora de Colombia)', fecha: '2027-05-01' },
  { id: 'notificacion', titulo: 'Última notificación', fecha: '2027-05-08' },
  { id: 'evento', titulo: 'Congreso', fecha: '2027-08-19' },
]

/** Inicio del congreso, para la cuenta regresiva de Adam (HU-02): 19 ago 2027, 8:00 a. m., hora de Colombia. */
export const INAUGURACION = '2027-08-19T08:00:00-05:00'

export const FECHA_INICIO_EVENTO = fechasClave.find((f) => f.id === 'evento')?.fecha ?? 'PENDIENTE'

export type EstadoFecha = 'vencida' | 'proxima' | 'futura' | 'pendiente'

const ES_FECHA = /^\d{4}-\d{2}-\d{2}$/

/** Convierte 'AAAA-MM-DD' en un número comparable (AAAAMMDD). */
function aNumero(iso: string): number {
  return Number(iso.replaceAll('-', ''))
}

/** Fecha de hoy en Colombia como 'AAAA-MM-DD'. */
export function hoyEnColombia(ahora: Date = new Date()): string {
  return ahora.toLocaleDateString('en-CA', { timeZone: 'America/Bogota' })
}

/**
 * Estado de cada fecha respecto a hoy: las pasadas quedan "vencida", la
 * primera que no ha pasado es "proxima" y las demás "futura".
 * Una fecha cuenta como vencida a partir del día siguiente.
 */
export function calcularEstados(lista: FechaClave[], hoy: string): Record<string, EstadoFecha> {
  const estados: Record<string, EstadoFecha> = {}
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

/**
 * Rango legible: '2027-06-16' a '2027-06-18' → '16 al 18 de junio de 2027'.
 * Si cambian el mes o el año se escribe completo cada extremo.
 */
export function formatearRango(inicio: string, fin?: string, idioma = 'es-CO'): string {
  if (!fin || fin === inicio || !ES_FECHA.test(inicio) || !ES_FECHA.test(fin)) return formatearFecha(inicio, idioma)
  const [ai, mi, di] = inicio.split('-').map(Number)
  const [af, mf] = fin.split('-').map(Number)
  if (ai === af && mi === mf) return `${di} al ${formatearFecha(fin, idioma)}`
  return `${formatearFecha(inicio, idioma)} al ${formatearFecha(fin, idioma)}`
}

/** '2027-06-16' → '16 de junio de 2027'. */
export function formatearFecha(iso: string, idioma = 'es-CO'): string {
  if (!ES_FECHA.test(iso)) return 'Por definir'
  const [a, m, d] = iso.split('-').map(Number)
  return new Date(Date.UTC(a, m - 1, d)).toLocaleDateString(idioma, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })
}
