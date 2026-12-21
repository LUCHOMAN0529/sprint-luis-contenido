// HU-10 Reglas de participación.
// Fuente: Paquete Webmasters, datos-del-congreso.md. El texto final de la
// convocatoria lo aprueba el Comité científico; lo que falta sigue PENDIENTE.

/** @typedef {{ titulo: string, puntos: string[] }} BloqueRegla */

/** @type {BloqueRegla[]} */
export const reglas = [
  {
    titulo: 'Quién puede postular',
    puntos: [
      'Para postular un trabajo o póster hay que haber pagado la inscripción completa (preventa o tarifa tardía).',
      'Si el trabajo es rechazado, la inscripción sigue vigente y no hay reembolso por el rechazo.',
    ],
  },
  {
    titulo: 'Tipos de trabajo y formato',
    puntos: [
      'Trabajos y pósteres.',
      'Resumen extendido de 2 a 4 páginas.',
      'Las memorias se publican con ISBN y DOI de la Editorial de la Universidad Simón Bolívar.',
      'PENDIENTE: idioma de los trabajos y número máximo de autores (Comité científico).',
    ],
  },
  {
    titulo: 'Revisión',
    puntos: [
      'Los trabajos se revisan en orden de llegada; los que llegan antes del 28 de marzo de 2027 tienen prioridad.',
      'Cada trabajo lo evalúan al menos 2 profesores, en doble ciego, y responden en menos de una semana.',
    ],
  },
  {
    titulo: 'Reconocimientos',
    puntos: ['Best Pitch y Best Student Poster.'],
  },
]

/** Ancla de la sección de plantilla y guía para autores (HU-11, Andrés). */
export const ENLACE_GUIA_AUTORES = '#guia-autores'

/** PDF descargable: poner el archivo en frontend/public/ y escribir su ruta, por ejemplo '/reglas-participacion.pdf'. */
export const PDF_REGLAS = 'PENDIENTE'
