// HU-06 Sede y cómo llegar.
// Fuente: Paquete Webmasters, 04_Contenido/datos-del-congreso.md (28 nov 2026).
// Actualización del equipo (21 dic 2026): Auditorio Jorge Artel, aforo 200,
// jornada de 8:00 a. m. a 12:00 m. y de 2:00 p. m. a 5:00 p. m.
// El auditorio queda en el tercer piso de la Sede 3 de la Universidad Simón Bolívar,
// Carrera 59 # 58-135 (documento de espacios de la Universidad; confirmado el piso por el equipo).
// Buses: rutas reportadas en la zona de la Universidad (consulta del equipo, 21 dic 2026).
// Quien viene de otra ciudad llega en carro: basta con la dirección.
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
