// HU-06 Sede y cómo llegar.
// Fuente: Paquete Webmasters, 04_Contenido/datos-del-congreso.md (28 nov 2026).
// La sede (auditorios de la Universidad Simón Bolívar) está solicitada pero SIN
// confirmación formal: no se publica hasta que Logística la confirme, por eso sigue PENDIENTE.
export type Sede = {
  nombre: string
  direccion: string
  ciudad: string
  /** Texto que se busca en Google Maps y Waze, por ejemplo "nombre de la sede, dirección, ciudad". */
  busquedaMapa: string
  indicaciones: { titulo: string; texto: string }[]
}

export const sede: Sede = {
  nombre: 'PENDIENTE: sede por confirmar (Logística)',
  direccion: 'PENDIENTE: dirección exacta de los salones',
  ciudad: 'Barranquilla, Colombia',
  busquedaMapa: 'PENDIENTE',
  indicaciones: [
    { titulo: 'Transporte público', texto: 'PENDIENTE: rutas o estaciones cercanas' },
    { titulo: 'Parqueadero', texto: 'PENDIENTE: dónde parquear y costo' },
    { titulo: 'Accesibilidad', texto: 'PENDIENTE: accesos para personas con movilidad reducida' },
  ],
}
