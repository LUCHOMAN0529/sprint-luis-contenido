import { esPendiente } from '../data/pendiente'

/** Muestra el valor, o un aviso visible si aún es PENDIENTE. */
export function Valor({ texto }: { texto: string }) {
  if (esPendiente(texto)) {
    return <span className="dato-pendiente" title="Dato pendiente por confirmar">{texto}</span>
  }
  return <>{texto}</>
}
