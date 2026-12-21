/** Envoltura común de las secciones de contenido: etiqueta tipo HUD + título. */
export default function Seccion({ id, etiqueta, titulo, className = '', children }) {
  const idTitulo = `${id}-titulo`
  return (
    <section id={id} className={`seccion ${className}`} aria-labelledby={idTitulo}>
      <div className="seccion__inner">
        <p className="seccion__kicker">// {etiqueta}</p>
        <h2 id={idTitulo} className="seccion__title">
          {titulo}
        </h2>
        {children}
      </div>
    </section>
  )
}
