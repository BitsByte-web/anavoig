import { useCallback, useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import { contact, t } from './data'
import { LangCtx, useLang } from './i18n'
import { lenis, scrollTo, ScrollTrigger } from './scroll'
import Hero from './sections/Hero'
import Sequence from './sections/Sequence'
import About from './sections/About'
import Works from './sections/Works'
import Gallery from './sections/Gallery'
import Kit from './sections/Kit'
import Contact from './sections/Contact'
import Loader from './sections/Loader'

const LINKS = [
  ['portfolio', '#portfolio'],
  ['works', '#trabalhos'],
  ['card', '#medidas'],
  ['kit', '#midia-kit'],
  ['contact', '#contato'],
]

function useReveal(dep) {
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }),
      { rootMargin: '0px 0px -8% 0px' },
    )
    const scan = () => document.querySelectorAll('.rv:not(.in)').forEach((el) => io.observe(el))
    scan()
    const mo = new MutationObserver(scan)
    mo.observe(document.body, { childList: true, subtree: true })
    return () => { io.disconnect(); mo.disconnect() }
  }, [dep])
}

function LangToggle({ className = '' }) {
  const { lang, setLang } = useLang()
  return (
    <button
      className={`av-lang ${className}`}
      onClick={() => setLang(lang === 'pt' ? 'en' : 'pt')}
      aria-label={lang === 'pt' ? 'Switch to English' : 'Mudar para português'}
    >
      <span className={lang === 'pt' ? 'on' : ''}>PT</span>
      <i aria-hidden="true" />
      <span className={lang === 'en' ? 'on' : ''}>EN</span>
    </button>
  )
}

// Menu de tela cheia (celular e tablet). Vai num portal para não ficar preso ao blur do menu fixo.
function Menu({ open, onClose, onGo }) {
  const { T } = useLang()
  useEffect(() => {
    if (!open) return
    lenis.stop()
    const key = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', key)
    return () => { window.removeEventListener('keydown', key); lenis.start() }
  }, [open, onClose])
  return createPortal(
    <div className={`av-menu ${open ? 'open' : ''}`} aria-hidden={!open} id="av-menu">
      <ul>
        {LINKS.map(([k, h], i) => (
          <li key={k} style={{ '--i': i }}>
            <a href={h} tabIndex={open ? 0 : -1} onClick={(e) => { e.preventDefault(); onGo(h) }}>
              <small>{String(i + 1).padStart(2, '0')}</small>{T.nav[k]}
            </a>
          </li>
        ))}
      </ul>
      <div className="av-menu-foot" style={{ '--i': LINKS.length }}>
        <LangToggle />
        <div className="av-menu-links">
          <a href={`mailto:${contact.email}`} tabIndex={open ? 0 : -1}>{contact.email}</a>
          <a href={contact.instagram.url} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>{contact.instagram.handle}</a>
        </div>
      </div>
    </div>,
    document.body,
  )
}

function Nav() {
  const { T } = useLang()
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])
  const goMenu = useCallback((h) => { setOpen(false); setTimeout(() => scrollTo(h), 60) }, [])
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  const go = (e, h) => { e.preventDefault(); setOpen(false); scrollTo(h) }
  return (
    <>
    <nav className={`av-nav ${solid ? 'solid' : ''} ${open ? 'menu-open' : ''}`}>
      <a href="#topo" className="av-logo" onClick={(e) => go(e, 0)} aria-label="ANAVOIG — Giovana">
        {'ANAVOIG'.split('').map((l, i) => (
          <span key={i} aria-hidden="true" style={{ '--k': 6 - 2 * i, '--i': i }}>{l}</span>
        ))}
      </a>
      <ul className="av-nav-links">
        {LINKS.map(([k, h]) => (
          <li key={k}><a href={h} onClick={(e) => go(e, h)}>{T.nav[k]}</a></li>
        ))}
      </ul>
      <div className="av-nav-right">
        <LangToggle className="av-nav-lang" />
        <a href="#contato" className="av-btn av-btn-sm" onClick={(e) => go(e, '#contato')}>
          <span className="av-hide-sm">{T.cta}</span><span className="av-show-sm">{T.ctaShort}</span>
        </a>
        <button
          className={`av-burger ${open ? 'open' : ''}`}
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="av-menu"
          aria-label={open ? T.menu.close : T.menu.open}
        >
          <span /><span />
        </button>
      </div>
    </nav>
    <Menu open={open} onClose={close} onGo={goMenu} />
    </>
  )
}

function MobileBar() {
  const { T } = useLang()
  const [show, setShow] = useState(false)
  useEffect(() => {
    let past = false
    let contactOn = false
    const upd = () => setShow(past && !contactOn)
    const on = () => { past = window.scrollY > window.innerHeight * 0.7; upd() }
    const io = new IntersectionObserver(([e]) => { contactOn = e.isIntersecting; upd() }, { threshold: 0.05 })
    const el = document.getElementById('contato')
    if (el) io.observe(el)
    window.addEventListener('scroll', on, { passive: true })
    return () => { window.removeEventListener('scroll', on); io.disconnect() }
  }, [])
  return (
    <div className={`av-bar ${show ? 'on' : ''}`}>
      <a href="#contato" className="av-btn av-btn-full" onClick={(e) => { e.preventDefault(); scrollTo('#contato') }}>
        {T.cta}
      </a>
    </div>
  )
}


export default function App() {
  const [lang, setLangState] = useState(() => {
    const saved = typeof localStorage !== 'undefined' && localStorage.getItem('av-lang')
    if (saved) return saved
    return typeof navigator !== 'undefined' && !navigator.language?.toLowerCase().startsWith('pt') ? 'en' : 'pt'
  })
  const setLang = (l) => { setLangState(l); localStorage.setItem('av-lang', l) }
  const value = useMemo(() => ({ lang, T: t[lang], setLang }), [lang])

  useEffect(() => { document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en' }, [lang])
  useEffect(() => {
    history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
    const id = setTimeout(() => { ScrollTrigger.refresh() }, 600)
    return () => { clearTimeout(id) }
  }, [])
  useReveal(lang)
  const [loading, setLoading] = useState(true)
  const loaded = useCallback(() => setLoading(false), [])

  return (
    <LangCtx.Provider value={value}>
      {loading && <Loader onDone={loaded} />}
      <Nav />
      <main>
        <Hero />
        <Sequence />
        <About />
        <Works />
        <Gallery />
        <Kit />
        <Contact />
      </main>
      <footer className="av-footer">
        <svg className="av-footer-name" viewBox="0 0 1000 158" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
          <text x="500" y="146" textAnchor="middle" textLength="996" lengthAdjust="spacingAndGlyphs">ANAVOIG</text>
        </svg>
        <div className="av-footer-row">
          <span>© {new Date().getFullYear()} Giovana Aguiar</span>
          <span>
            {value.T.footer.dev}{' '}
            <a href="https://bitsbyte.com.br/" target="_blank" rel="noreferrer" className="av-credit">BitsByte</a>
          </span>
        </div>
      </footer>
      <MobileBar />
    </LangCtx.Provider>
  )
}
