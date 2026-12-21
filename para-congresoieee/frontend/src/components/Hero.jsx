import { useRef } from 'react'
import { congreso } from '../data/congreso.js'
import { useReducedMotion } from '../hooks/useReducedMotion.js'
import ParticleField from './ParticleField.jsx'
import HeroVisual from './HeroVisual.jsx'
import HudFrame from './HudFrame.jsx'
import ScrambleText from './ScrambleText.jsx'
import Countdown from './Countdown.jsx'
import InfoBox from './InfoBox.jsx'
import { ArrowIcon, CrosshairIcon, GlobeIcon } from './Icons.jsx'

export default function Hero() {
  const heroRef = useRef(null)
  const coreRef = useRef(null)
  const reduced = useReducedMotion()
  const pending = useRef(0)

  // Parallax sutil + luz que sigue al cursor (solo con ratón)
  const onPointerMove = (e) => {
    if (e.pointerType !== 'mouse' || reduced) return
    const { clientX, clientY } = e
    cancelAnimationFrame(pending.current)
    pending.current = requestAnimationFrame(() => {
      const el = heroRef.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const x = (clientX - r.left) / r.width
      const y = (clientY - r.top) / r.height
      el.style.setProperty('--mx', `${(x * 100).toFixed(2)}%`)
      el.style.setProperty('--my', `${(y * 100).toFixed(2)}%`)
      el.style.setProperty('--px', ((x - 0.5) * 2).toFixed(3))
      el.style.setProperty('--py', ((y - 0.5) * 2).toFixed(3))
    })
  }

  return (
    <section
      id="inicio"
      ref={heroRef}
      className="hero"
      aria-labelledby="hero-title"
      onPointerMove={onPointerMove}
    >
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__grid" />
        <div className="hero__grid hero__grid--spot" />
        <div className="hero__light hero__light--a" />
        <div className="hero__light hero__light--b" />
        <div className="hero__light hero__light--c" />
        <div className="hero__scan" />
        <div className="hero__vignette" />
        <div className="hero__noise" />
      </div>

      {!reduced && <ParticleField hostRef={heroRef} targetRef={coreRef} />}

      <div className="hero__stage">
        <HudFrame className="hero__bracket hero__bracket--left">
          <span className="hero__kicker">// 3 pilares</span>
          {congreso.pilares.map((p) => (
            <span key={p}>{p}.</span>
          ))}
        </HudFrame>

        <HeroVisual ref={coreRef} reduced={reduced} />

        <HudFrame className="hero__bracket hero__bracket--right">
          <span className="hero__kicker">// fecha</span>
          <span>{congreso.fechaTexto}.</span>
          <span>{congreso.dias}.</span>
          <span>Inauguración {congreso.inauguracion} (UTC−5).</span>
        </HudFrame>
      </div>

      <div className="hero__title">
        <p className="hero__eyebrow">
          <span className="sr-only">
            {congreso.edicion} · {congreso.anio}
          </span>
          <ScrambleText text={`${congreso.edicion} · ${congreso.anio}`} delay={150} replayOnHover />
        </p>
        <h1 id="hero-title" className="hero__h1">
          <span className="sr-only">{congreso.nombre}</span>
          <span className="hero__h1-line" aria-hidden="true">
            <ScrambleText text="TECNOLOGÍAS" delay={350} duration={1000} />
          </span>{' '}
          <span className="hero__h1-line hero__h1-line--accent" aria-hidden="true">
            <ScrambleText text="CONVERGENTES" delay={520} duration={1100} />
          </span>
        </h1>
        <p className="hero__subtitle">{congreso.subtitulo}</p>
        <p className="hero__meta">
          <span>{congreso.fechaTexto}</span>
          <span className="hero__meta-dot" aria-hidden="true" />
          <span>{congreso.ciudad}</span>
        </p>
      </div>

      <div className="hero__bottom">
        <InfoBox
          className="hero__info hero__info--left"
          icon={<GlobeIcon />}
          label="1.ª ed."
          lines={[
            `${congreso.cifras.dias} ${congreso.cifras.dias === 1 ? 'día' : 'días'} · ${congreso.cifras.capitulos} capítulos.`,
            'Memorias con ISBN + DOI.',
            'Pregrado y posgrado.',
          ]}
        />

        <div className="hero__action">
          <Countdown iso={congreso.fechaISO} hora={congreso.inauguracion} />
          <div className="hero__ctas">
            <a className="btn btn--primary" href="#tarifas">
              <span className="btn__label">Preinscríbete</span>
              <span className="btn__icon" aria-hidden="true">
                <ArrowIcon />
              </span>
            </a>
            <a className="btn btn--ghost" href="#convocatoria">
              <span className="btn__label">Ver convocatoria</span>
            </a>
          </div>
        </div>

        <InfoBox
          className="hero__info hero__info--right"
          icon={<CrosshairIcon />}
          label="Sede"
          lines={[congreso.sede, congreso.ciudad, congreso.coordenadas]}
        />
      </div>
    </section>
  )
}
