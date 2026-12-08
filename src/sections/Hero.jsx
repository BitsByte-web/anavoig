import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { heroShots } from '../data'
import { flash } from '../flash'
import { useLang } from '../i18n'
import { scrollTo } from '../scroll'
import { useMedia, WIDE_HERO } from '../useMedia'

const Strobe = lazy(() => import('../three/Strobe'))

export default function Hero() {
  const { T } = useLang()
  const [shot, setShot] = useState(-1) // -1 = estúdio escuro, antes do primeiro disparo
  const [n, setN] = useState(0) // contador de disparos (reinicia as animações)
  const [ready, setReady] = useState(false)
  const fired = useRef(false)
  // celular e tablet: sem flash 3D no topo, só a foto centralizada com o clarão
  const wide = useMedia(WIDE_HERO)

  const fire = useCallback(() => {
    if (!flash.fire('hero')) return
    fired.current = true
    setShot((s) => (s + 1) % heroShots.length)
    setN((x) => x + 1)
    setReady(false)
    setTimeout(() => setReady(true), 1100)
  }, [])

  // a tela de carregamento espera o modelo e manda o primeiro disparo ('intro')
  const onReady = useCallback(() => { flash.fire('strobe-ready') }, [])
  useEffect(() => {
    const off = flash.on('intro', () => { fire() })
    return off
  }, [fire])

  // sem o modelo 3D no topo, avisa a tela de carregamento que não precisa esperar por ele
  useEffect(() => {
    if (wide) return
    const id = setTimeout(() => flash.fire('strobe-ready'), 0)
    return () => clearTimeout(id)
  }, [wide])

  // segurança: se nada disparar (sem WebGL etc.), revela a foto mesmo assim
  useEffect(() => {
    const id = setTimeout(() => { if (!fired.current) fire() }, 9500)
    return () => clearTimeout(id)
  }, [fire])

  return (
    <header className="av-hero" id="topo">
      <div className="av-hero-frame" onClick={fire} role="presentation">
        {heroShots.map((src, i) => (
          <img
            key={i === shot ? `${src}-${n}` : src}
            src={src}
            alt={i === 0 ? 'Anavoig Aguiar, modelo, de jaqueta de couro em preto e branco' : ''}
            className={i === shot ? 'on' : ''}
            fetchPriority={i === 0 ? 'high' : 'low'}
            draggable="false"
          />
        ))}
        <span className="av-frame-corner tl" /><span className="av-frame-corner tr" />
        <span className="av-frame-corner bl" /><span className="av-frame-corner br" />
      </div>

      {wide && (
        <Suspense fallback={null}>
          <Strobe channel="hero" mode="hero" follow onReady={onReady} onTap={fire} className="av-hero-canvas" />
        </Suspense>
      )}
      {n > 0 && <div key={n} className="av-burst av-burst-hero" />}

      <h1 className="av-hero-title" aria-label="Anavoig Aguiar">
        <span>ANAVOIG</span>
      </h1>

      <div className="av-hero-copy">
        <p className="av-kicker">{T.hero.kicker}</p>
        <p className="av-hero-line">{T.hero.line}</p>
      </div>

      <div className="av-hero-ui">
        <button className="av-fire" onClick={fire} aria-label={wide ? T.hero.fire : T.hero.fireTouch}>
          <span className={`av-led ${ready ? 'ok' : ''}`} />
          <span>{ready ? T.hero.ready : T.hero.charging}</span>
          <span className="av-fire-hint">{wide ? T.hero.fire : T.hero.fireTouch}</span>
        </button>
        <button className="av-scroll" onClick={() => scrollTo('#sessoes')}>
          {T.hero.scroll} <span aria-hidden="true">↓</span>
        </button>
      </div>
    </header>
  )
}
