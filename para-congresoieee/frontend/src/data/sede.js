// HU-06 Sede y cómo llegar.
// Datos del equipo (21 dic 2026): Auditorio Jorge Artel, aforo 200,
// jornada de 8:00 a. m. a 12:00 m. y de 2:00 p. m. a 5:00 p. m.
// La dirección exacta y lo de cómo llegar siguen PENDIENTE (Logística).

/**
 * @typedef {Object} Sede
 * @property {string} nombre
 * @property {string} direccion
 * @property {string} ciudad
 * @property {string[]} horario  Jornadas, por ejemplo '8:00 a. m. a 12:00 m.'
 * @property {number | null} aforo Aforo máximo permitido (personas)
 * @property {string} busquedaMapa Texto que se busca en Google Maps y Waze: "sede, dirección, ciudad"
 * @property {{ titulo: string, texto: string }[]} indicaciones
 */

/** @type {Sede} */
export const sede = {
  nombre: 'Auditorio Jorge Artel',
  direccion: 'PENDIENTE: dirección exacta del auditorio',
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
