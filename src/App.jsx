import { useCallback, useEffect, useMemo, useState } from 'react'
import { t } from './data'
import { LangCtx, useLang } from './i18n'
import { scrollTo, ScrollTrigger } from './scroll'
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

function Nav() {
  const { T, lang, setLang } = useLang()
  const [solid, setSolid] = useState(false)
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  const go = (e, h) => { e.preventDefault(); scrollTo(h) }
  return (
    <nav className={`av-nav ${solid ? 'solid' : ''}`}>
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
        <button
          className="av-lang"
          onClick={() => setLang(lang === 'pt' ? 'en' : 'pt')}
          aria-label={lang === 'pt' ? 'Switch to English' : 'Mudar para português'}
        >
          <span className={lang === 'pt' ? 'on' : ''}>PT</span>
          <i aria-hidden="true" />
          <span className={lang === 'en' ? 'on' : ''}>EN</span>
        </button>
        <a href="#contato" className="av-btn av-btn-sm" onClick={(e) => go(e, '#contato')}>
          <span className="av-hide-sm">{T.cta}</span><span className="av-show-sm">{T.ctaShort}</span>
        </a>
      </div>
    </nav>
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
