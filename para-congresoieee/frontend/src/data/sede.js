// HU-06 Sede y cómo llegar.
// Datos del equipo (21 dic 2026): Auditorio Jorge Artel, aforo 200,
// jornada de 8:00 a. m. a 12:00 m. y de 2:00 p. m. a 5:00 p. m.
// El auditorio queda en el tercer piso de la Sede 3 de la Universidad Simón Bolívar,
// Carrera 59 # 58-135 (documento de espacios de la Universidad; confirmado el piso por el equipo).
// Buses: rutas reportadas en la zona de la Universidad (consulta del equipo, 21 dic 2026).
// Quien viene de otra ciudad llega en carro: basta con la dirección.

/**
 * @typedef {Object} Sede
 * @property {string} nombre
 * @property {string} direccion
 * @property {string} direccionCalle Calle y número, por ejemplo para el mapa
 * @property {string} ciudad
 * @property {string[]} horario  Jornadas, por ejemplo '8:00 a. m. a 12:00 m.'
 * @property {number | null} aforo Aforo máximo permitido (personas)
 * @property {string} busquedaMapa Texto que se busca en Google Maps y Waze: "sede, dirección, ciudad"
 * @property {{ titulo: string, texto: string }[]} indicaciones
 */

/** @type {Sede} */
export const sede = {
  nombre: 'Auditorio Jorge Artel',
  direccion: 'Sede 3 de la Universidad Simón Bolívar, tercer piso',
  /** Dirección de calle de la Sede 3, para el mapa. */
  direccionCalle: 'Carrera 59 # 58-135',
  ciudad: 'Barranquilla, Colombia',
  horario: ['8:00 a. m. a 12:00 m.', '2:00 p. m. a 5:00 p. m.'],
  aforo: 200,
  busquedaMapa: 'Universidad Simón Bolívar Sede 3, Carrera 59 # 58-135, Barranquilla, Colombia',
  indicaciones: [
    { titulo: 'Para llegar al auditorio', texto: 'Al pasar la entrada sigue derecho, gira a la derecha y continúa hasta el ascensor. El auditorio está en el tercer piso.' },
    { titulo: 'Accesibilidad', texto: 'Hay rampas y ascensor hasta el tercer piso.' },
    { titulo: 'Parqueadero', texto: 'La sede no tiene parqueadero para asistentes.' },
    { titulo: 'Buses que pasan cerca', texto: 'Alimentador de Transmetro A8-3 Prado y buses B18, C12, C13 y C14.' },
  ],
}
