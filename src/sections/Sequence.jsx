import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { shots, tr } from '../data'
import { flash } from '../flash'
import { useLang } from '../i18n'
import { ScrollTrigger } from '../scroll'

const Strobe = lazy(() => import('../three/Strobe'))

// Seção fixada: cada trecho do scroll recarrega o flash; ao completar, ele dispara e revela o próximo trabalho.
export default function Sequence() {
  const { T, lang } = useLang()
  const sec = useRef()
  const bar = useRef()
  const led = useRef()
  const [idx, setIdx] = useState(-1)
  const [n, setN] = useState(0)
  const cur = useRef(-1)

  useEffect(() => {
    const total = shots.length
    const st = ScrollTrigger.create({
      trigger: sec.current,
      start: 'top 60%',
      end: 'bottom bottom',
      onUpdate(self) {
        // primeiro trecho curto (entrada) e depois um trecho por foto
        const p = self.progress * (total + 0.35) - 0.35
        const i = Math.max(-1, Math.min(total - 1, Math.floor(p)))
        const frac = p < 0 ? (p + 0.35) / 0.35 : p - Math.floor(p)
        const charge = i === total - 1 ? 1 : frac
        if (bar.current) bar.current.style.transform = `scaleX(${charge.toFixed(3)})`
        if (led.current) led.current.classList.toggle('ok', charge > 0.86)
        if (i !== cur.current) {
          const forward = i > cur.current
          cur.current = i
          setIdx(i)
          if (i >= 0) {
            if (forward) flash.fire('seq')
            setN((x) => x + 1)
          }
        }
      },
    })
    return () => st.kill()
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
