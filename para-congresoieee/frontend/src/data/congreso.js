// Única fuente de verdad del congreso: cambia aquí fechas y textos.
// (En el proyecto real esto vive en src/data/congreso.js → fechaISO)

export const congreso = {
  edicion: 'I Congreso Internacional',
  anio: 2027,
  nombre: 'Tecnologías Convergentes',
  subtitulo: 'y Diseño Responsable para la Vida, la Salud y el Bienestar Humano',

  // Inauguración: jueves 19 de agosto de 2027, 8:00 a. m., hora de Colombia (UTC−5).
  // Un solo día, confirmado por el equipo el 21 dic 2026 (el paquete del 4 dic decía 26 al 28).
  fechaISO: '2027-08-19T08:00:00-05:00',
  fechaTexto: '19 de agosto de 2027',
  dias: 'Jueves 19',
  inauguracion: '8:00 a. m.',

  ciudad: 'Barranquilla, Colombia',
  sede: 'Universidad Simón Bolívar',
  coordenadas: '10°59′N · 74°48′W',

  pilares: ['Salud, vida y bienestar', 'Convergencia tecnológica', 'Diseño ético y responsable'],
  cifras: { dias: 1, capitulos: 8, profesores: 10 },
}

export const navLinks = [
  { id: 'congreso', label: 'El congreso', href: '#congreso' },
  { id: 'convocatoria', label: 'Convocatoria', href: '#convocatoria' },
  { id: 'programa', label: 'Programa', href: '#programa' },
  { id: 'tarifas', label: 'Tarifas', href: '#tarifas' },
  { id: 'preguntas', label: 'Preguntas', href: '#preguntas' },
]
