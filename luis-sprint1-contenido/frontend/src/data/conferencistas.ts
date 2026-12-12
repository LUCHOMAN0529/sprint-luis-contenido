// HU-07 Conferencistas invitados. Para agregar uno, añade un objeto a la lista;
// no hay que tocar el componente. Foto: archivo en src/assets/conferencistas/
// importado arriba, o una URL. Sin foto se muestra una imagen genérica.
//
// Estado (Paquete Webmasters, 28 nov 2026): cada capítulo solicita un ponente
// DLP en diciembre de 2026; aún no hay ninguno confirmado. Se publican "cuando
// se pueda" con foto, biografía y título de la conferencia.
export type Conferencista = {
  id: string
  nombre: string
  cargo: string
  institucion: string
  pais: string
  tema: string
  /** Máximo 80 palabras. */
  biografia: string
  foto?: string
}

export const conferencistas: Conferencista[] = [
  {
    id: 'ejemplo-1',
    nombre: 'PENDIENTE: ponente por confirmar',
    cargo: 'PENDIENTE: cargo',
    institucion: 'PENDIENTE: institución',
    pais: 'PENDIENTE',
    tema: 'PENDIENTE: título de la conferencia',
    biografia: 'PENDIENTE: biografía corta, máximo 80 palabras.',
  },
]

export const MAX_PALABRAS_BIO = 80

export function contarPalabras(texto: string): number {
  return texto.trim().split(/\s+/).filter(Boolean).length
}
