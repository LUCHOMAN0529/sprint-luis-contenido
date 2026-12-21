// Marca para datos que aún no han llegado. No inventar datos del congreso:
// cualquier texto que empiece por "PENDIENTE" se muestra como aviso en pantalla.
export const PENDIENTE = 'PENDIENTE'

/** @param {string | undefined | null} valor */
export function esPendiente(valor) {
  return !valor || valor.trim().toUpperCase().startsWith(PENDIENTE)
}
