// HU-06 Sede y cómo llegar.
// Fuente: Paquete Webmasters, 04_Contenido/datos-del-congreso.md (28 nov 2026).
// Actualización del equipo (21 dic 2026): Auditorio Jorge Artel, aforo 200,
// jornada de 8:00 a. m. a 12:00 m. y de 2:00 p. m. a 5:00 p. m.
// El auditorio queda en la Sede 3 de la Universidad Simón Bolívar.
// Faltan la dirección de calle (para Maps y Waze) y lo de cómo llegar (Logística).
export type Sede = {
  nombre: string
  direccion: string
  direccionCalle: string
  ciudad: string
  /** Jornadas del día, por ejemplo '8:00 a. m. a 12:00 m.'. */
  horario: string[]
  /** Aforo máximo permitido (personas). */
  aforo: number | null
  /** Texto que se busca en Google Maps y Waze, por ejemplo "nombre de la sede, dirección, ciudad". */
  busquedaMapa: string
  indicaciones: { titulo: string; texto: string }[]
}

export const sede: Sede = {
  nombre: 'Auditorio Jorge Artel',
  direccion: 'Sede 3 de la Universidad Simón Bolívar',
  /** Dirección de calle de la Sede 3, para el mapa. */
  direccionCalle: 'PENDIENTE: dirección de la Sede 3 (calle y número)',
  ciudad: 'Barranquilla, Colombia',
  horario: ['8:00 a. m. a 12:00 m.', '2:00 p. m. a 5:00 p. m.'],
  aforo: 200,
  busquedaMapa: 'PENDIENTE',
  indicaciones: [
    { titulo: 'Transporte público', texto: 'PENDIENTE: rutas o estaciones cercanas' },
    { titulo: 'Parqueadero', texto: 'PENDIENTE: dónde parquear y costo' },
    { titulo: 'Accesibilidad', texto: 'PENDIENTE: accesos para personas con movilidad reducida' },
  ],
}
