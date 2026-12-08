import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { shots, tr } from '../data'
import { flash, reducedMotion } from '../flash'
import { useLang } from '../i18n'
import { ScrollTrigger } from '../scroll'

const Strobe = lazy(() => import('../three/Strobe'))

const IDLE = 1400 // ms parado antes de o flash começar a disparar sozinho
const AUTO = 3200 // ms de recarga entre disparos automáticos
const FIRST = 1000 // recarga do primeiro disparo (saindo do "flash armado")

// Seção fixada. O scroll recarrega o flash e cada recarga completa revela um trabalho.
// Parado na seção, o flash continua disparando sozinho, em loop.
export default function Sequence() {
  const { T, lang } = useLang()
  const sec = useRef()
  const bar = useRef()
  const led = useRef()
  const [idx, setIdx] = useState(-1)
  const [n, setN] = useState(0)

  useEffect(() => {
    const total = shots.length
    let cur = -1
    let scrollIdx = -1
    let scrollCharge = 0
    let lastScroll = performance.now()
    let auto = 0
    let lastT = performance.now()
    let raf

    const show = (i, fire) => {
      if (i === cur) return
      cur = i
      setIdx(i)
      if (i >= 0) {
        if (fire) flash.fire('seq')
        setN((x) => x + 1)
      }
    }

    const st = ScrollTrigger.create({
      trigger: sec.current,
      start: 'top 60%',
      end: 'bottom bottom',
      onUpdate(self) {
        lastScroll = performance.now()
        auto = 0
        // trecho curto de entrada e depois um trecho por foto
        const p = self.progress * (total + 0.35) - 0.35
        const i = Math.max(-1, Math.min(total - 1, Math.floor(p)))
        const frac = p < 0 ? (p + 0.35) / 0.35 : p - Math.floor(p)
        scrollCharge = i === total - 1 ? 1 : frac
        if (i !== scrollIdx) {
          const forward = i > scrollIdx
          scrollIdx = i
          show(i, forward)
        }
      },
    })

    const tick = (t) => {
      const dt = Math.min(t - lastT, 100)
      lastT = t
      const r = sec.current.getBoundingClientRect()
      const vh = window.innerHeight
      const pinned = r.top <= 1 && r.bottom >= vh - 1
      let charge = scrollCharge
      if (pinned && !document.hidden && t - lastScroll > IDLE && !reducedMotion()) {
        auto += dt / (cur < 0 ? FIRST : AUTO)
        charge = Math.min(auto, 1)
        if (auto >= 1) {
          auto = 0
          show((cur + 1) % total, true)
        }
      }
      if (r.bottom > 0 && r.top < vh) {
        if (bar.current) bar.current.style.transform = `scaleX(${charge.toFixed(3)})`
        if (led.current) led.current.classList.toggle('ok', charge > 0.86)
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => { st.kill(); cancelAnimationFrame(raf) }
  }, [])

  const s = idx >= 0 ? shots[idx] : null

  return (
    <section className="av-seq" id="sessoes" ref={sec} style={{ '--shots': shots.length }}>
      <div className="av-seq-sticky">
        <div className="av-seq-head">
          <p className="av-label">{T.seq.label}</p>
          <h2 className="av-seq-title">{T.seq.title}</h2>
        </div>

        <div className="av-seq-stage">
          <Suspense fallback={null}>
            <Strobe channel="seq" mode="seq" className="av-seq-canvas" />
          </Suspense>
          <div className="av-seq-meter" aria-hidden="true">
            <span ref={led} className="av-led" />
            <span className="av-meter"><span ref={bar} /></span>
            <span className="av-seq-count">
              {String(Math.max(idx + 1, 0)).padStart(2, '0')} <i>{T.seq.of}</i> {String(shots.length).padStart(2, '0')}
            </span>
          </div>
        </div>

        <figure className="av-seq-photo">
          <div className="av-seq-frame">
            <div className={`av-seq-standby ${idx < 0 ? 'on' : ''}`} aria-hidden={idx >= 0}>
              <img src={shots[0].img} alt="" loading="lazy" draggable="false" />
              <div className="av-seq-standby-ui">
                <span className="av-rec" />
                <strong>{T.seq.standby}</strong>
                <em>{T.seq.standbyHint}</em>
              </div>
              <span className="av-frame-corner tl" /><span className="av-frame-corner tr" />
              <span className="av-frame-corner bl" /><span className="av-frame-corner br" />
            </div>
            {shots.map((sh, i) => (
              <img
                key={i === idx ? `${sh.img}-${n}` : sh.img}
                src={sh.img}
                alt={`${sh.title} — ${tr(sh.sub, lang)}`}
                className={i === idx ? 'on' : ''}
                loading="lazy"
                draggable="false"
              />
            ))}
            {n > 0 && <div key={n} className="av-burst av-burst-seq" />}
            <figcaption key={idx} className={s ? 'on' : ''}>
              {s && (
                <>
                  <strong>{s.title}</strong>
                  <span>{tr(s.sub, lang)}</span>
                  <em>{s.credit}</em>
                </>
              )}
            </figcaption>
          </div>
        </figure>
      </div>
    </section>
  )
}
