// Marca para datos que aún no han llegado. No inventar datos del congreso:
// cualquier texto que empiece por "PENDIENTE" se muestra como aviso en pantalla.
export const PENDIENTE = 'PENDIENTE'

export function esPendiente(valor: string | undefined | null): boolean {
  return !valor || valor.trim().toUpperCase().startsWith(PENDIENTE)
}
