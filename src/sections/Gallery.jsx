import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { gallery, tr } from '../data'
import { useLang } from '../i18n'
import { lenis } from '../scroll'
import { imgSize } from '../imgsize'

const CATS = ['all', 'ed', 'rw', 'ls']

function Lightbox({ items, index, onClose, onGo }) {
  const { T, lang } = useLang()
  const touch = useRef(null)
  const it = items[index]
  useEffect(() => {
    lenis.stop()
    const key = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onGo(1)
      if (e.key === 'ArrowLeft') onGo(-1)
    }
    window.addEventListener('keydown', key)
    return () => { window.removeEventListener('keydown', key); lenis.start() }
  }, [onClose, onGo])
  return createPortal(
    <div
      className="av-lb"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
      onTouchStart={(e) => { touch.current = e.touches[0].clientX }}
      onTouchEnd={(e) => {
        if (touch.current == null) return
        const dx = e.changedTouches[0].clientX - touch.current
        if (Math.abs(dx) > 50) onGo(dx < 0 ? 1 : -1)
        touch.current = null
      }}
    >
      <button className="av-lb-btn prev" onClick={(e) => { e.stopPropagation(); onGo(-1) }} aria-label={T.gallery.prev}>
        <span aria-hidden="true">←</span>
      </button>
      <figure onClick={(e) => e.stopPropagation()}>
        <img key={it.img} src={it.img} alt={tr(it.credit, lang)} />
        <figcaption>
          <span>{String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}</span>
          <em>{tr(it.credit, lang)}</em>
        </figcaption>
      </figure>
      <button className="av-lb-btn next" onClick={(e) => { e.stopPropagation(); onGo(1) }} aria-label={T.gallery.next}>
        <span aria-hidden="true">→</span>
      </button>
      <button className="av-lb-close" onClick={onClose} aria-label={T.gallery.close}>
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </button>
    </div>,
    document.body,
  )
}

export default function Gallery() {
  const { T, lang } = useLang()
  const [cat, setCat] = useState('all')
  const [open, setOpen] = useState(null)
  const items = cat === 'all' ? gallery : gallery.filter((g) => g.cat === cat)
  const close = useCallback(() => setOpen(null), [])
  const go = useCallback((d) => setOpen((i) => (i + d + items.length) % items.length), [items.length])

  return (
    <section className="av-gallery av-light" id="portfolio">
      <div className="av-wrap">
        <div className="av-gallery-head">
          <div>
            <p className="av-label rv">{T.gallery.label}</p>
            <h2 className="av-h2 rv">{T.gallery.title}</h2>
          </div>
          <div className="rv">
            <div className="av-chips" role="tablist">
              {CATS.map((c) => (
                <button
                  key={c}
                  role="tab"
                  aria-selected={cat === c}
                  className={`av-chip ${cat === c ? 'on' : ''}`}
                  onClick={() => setCat(c)}
                >
                  {T.gallery[c]}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="av-masonry" key={cat}>
          {items.map((g, i) => (
            <button key={g.img} className="av-tile" onClick={() => setOpen(i)} style={{ '--d': `${(i % 8) * 45}ms` }}>
              <img src={g.img} alt={tr(g.credit, lang)} loading="lazy" width={imgSize[g.img]?.[0]} height={imgSize[g.img]?.[1]} />
              <span>{tr(g.credit, lang)}</span>
            </button>
          ))}
        </div>
      </div>
      {open !== null && <Lightbox items={items} index={open} onClose={close} onGo={go} />}
    </section>
  )
}
