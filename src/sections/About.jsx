import { useEffect, useRef } from 'react'
import { contact, measures, tr } from '../data'
import { useLang } from '../i18n'
import { gsap, ScrollTrigger } from '../scroll'
import { reducedMotion } from '../flash'

const WORD = 'ANAVOIG'.split('')

// As letras de ANAVOIG trocam de lugar com o scroll e formam GIOVANA.
function NameSwap() {
  const box = useRef()
  useEffect(() => {
    const letters = [...box.current.querySelectorAll('.av-swap-l')]
    const n = letters.length
    const set = (p) => {
      const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2
      letters.forEach((el, i) => {
        const dx = (n - 1 - 2 * i) * e // posição i vai para n-1-i (em "slots")
        const arc = Math.sin(e * Math.PI) * (i % 2 ? 0.55 : -0.55) * (Math.abs(n - 1 - 2 * i) / (n - 1))
        el.style.transform = `translate(calc(${dx} * var(--slot)), calc(${arc} * var(--slot)))`
      })
      box.current.style.setProperty('--p', e.toFixed(3))
    }
    if (reducedMotion()) { set(1); return }
    set(0)
    const st = ScrollTrigger.create({
      trigger: box.current,
      start: 'top 85%',
      end: 'top 25%',
      scrub: true,
      onUpdate: (self) => set(self.progress),
    })
    return () => st.kill()
  }, [])
  return (
    <div className="av-swap" ref={box} aria-label="ANAVOIG → GIOVANA">
      {WORD.map((l, i) => (
        <span key={i} className="av-swap-slot"><span className="av-swap-l">{l}</span></span>
      ))}
    </div>
  )
}

export default function About() {
  const { T, lang } = useLang()
  return (
    <section className="av-about av-light" id="sobre">
      <div className="av-wrap">
        <p className="av-label rv">{T.about.label}</p>
        <NameSwap />
        <div className="av-about-grid">
          <h2 className="av-about-title rv">
            {T.about.title[0]} <em>{T.about.title[1]}</em> {T.about.title[2]}
          </h2>
          <div className="av-about-body rv">
            {T.about.body.map((p, i) => <p key={i}>{p}</p>)}
            <p className="av-agency">
              <span>{T.about.agency}</span>
              <a href={contact.agency.url} target="_blank" rel="noreferrer" className="av-agency-link">{contact.agency.handle}<span aria-hidden="true">↗</span></a>
            </p>
          </div>
        </div>

        <div className="av-card" id="medidas">
          <div className="rv">
            <figure className="av-card-polas">
              <img src="/img/polas-digitais.webp" alt={T.card.polas} loading="lazy" />
              <figcaption>{T.card.polas}</figcaption>
            </figure>
          </div>
          <div className="av-card-sheet rv">
            <p className="av-label">{T.card.label}</p>
            <h3>{T.card.title}</h3>
            <dl>
              {measures.map((m) => (
                <div key={m.k.pt}>
                  <dt>{tr(m.k, lang)}</dt>
                  {/* TODO: medidas reais (ver data.js) */}
                  <dd className={m.v ? '' : 'todo'}>{m.v ? tr(m.v, lang) : '—'}</dd>
                </div>
              ))}
            </dl>
            <p className="av-card-note">— {T.card.pending}</p>
            <div className="av-card-sig">
              <span>ANAVOIG AGUIAR</span>
              <span>{contact.agency.handle}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
