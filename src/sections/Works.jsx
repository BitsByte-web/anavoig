import { useEffect, useRef, useState } from 'react'
import { works, tr } from '../data'
import { useLang } from '../i18n'

export default function Works() {
  const { T, lang } = useLang()
  const [peek, setPeek] = useState(null)
  const fl = useRef()
  const canHover = typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches

  useEffect(() => {
    if (!canHover) return
    const move = (e) => {
      if (fl.current) fl.current.style.transform = `translate(${e.clientX + 28}px, ${e.clientY - 120}px)`
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [canHover])

  let k = 0
  return (
    <section className="av-works" id="trabalhos">
      <div className="av-wrap">
        <p className="av-label rv">{T.works.label}</p>
        <h2 className="av-h2 rv">{T.works.title}</h2>
        <div className="av-index" onPointerLeave={() => setPeek(null)}>
          {works.map((g) => (
            <div className="av-index-group" key={g.group.pt}>
              <p className="av-index-label rv">{tr(g.group, lang)}</p>
              <ul>
                {g.items.map((it) => {
                  k += 1
                  return (
                    <li key={it.name + tr(it.detail, 'pt')} className="rv">
                      <div
                        className="av-index-row"
                        onPointerEnter={canHover ? () => setPeek(it.img) : undefined}
                      >
                        <span className="av-index-n">{String(k).padStart(2, '0')}</span>
                        <span className="av-index-name">{it.name}</span>
                        <span className="av-index-detail">{tr(it.detail, lang)}</span>
                        <img className="av-index-thumb" src={it.img} alt="" loading="lazy" />
                      </div>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
      {canHover && (
        <div ref={fl} className={`av-peek ${peek ? 'on' : ''}`} aria-hidden="true">
          {peek && <img key={peek} src={peek} alt="" />}
        </div>
      )}
    </section>
  )
}
