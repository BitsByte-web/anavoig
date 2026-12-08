import { useEffect, useRef, useState } from 'react'
import { heroShots } from '../data'
import { flash, reducedMotion } from '../flash'
import { useLang } from '../i18n'
import { lenis } from '../scroll'

const MIN = 1500 // tempo mínimo na tela (o contador não passa do ritmo do tempo)
const MAX = 8000 // se o WebGL falhar ou a rede travar, segue mesmo assim

// Tela de carregamento: o "flash" carrega de 0 a 100% enquanto as fontes, a foto do topo e o modelo 3D
// chegam. No fim, dispara (clarão branco) e revela o site; o topo recebe o primeiro disparo.
export default function Loader({ onDone }) {
  const { T } = useLang()
  const [pct, setPct] = useState(0)
  const [out, setOut] = useState(false)
  const target = useRef(0)

  useEffect(() => {
    lenis.stop()
    document.documentElement.classList.add('av-loading')
    const t0 = performance.now()
    const img = (src) => new Promise((r) => { const i = new Image(); i.onload = i.onerror = r; i.src = src })
    const tasks = [
      document.fonts ? document.fonts.ready : null,
      img(heroShots[0]),
      fetch('/strobe.glb').then((r) => r.arrayBuffer()).catch(() => null),
      import('../three/Strobe'),
      new Promise((r) => { const off = flash.on('strobe-ready', () => { off(); r() }) }),
    ]
    let done = 0
    tasks.forEach((p) => Promise.resolve(p).catch(() => null).finally(() => { done += 1; target.current = done / tasks.length }))

    let raf
    let shown = 0
    let finished = false
    const timers = []
    const finish = () => {
      setOut(true)
      timers.push(setTimeout(() => flash.fire('intro'), reducedMotion() ? 0 : 260))
      timers.push(setTimeout(() => {
        document.documentElement.classList.remove('av-loading')
        lenis.start()
        onDone()
      }, reducedMotion() ? 300 : 1100))
    }
    let last = performance.now()
    const tick = () => {
      const now = performance.now()
      const el = now - t0
      const goal = el > MAX ? 1 : Math.min(target.current, el / MIN)
      shown += (goal - shown) * (1 - Math.exp(-(now - last) / 160)) // suavização por tempo, não por tick
      last = now
      if (goal - shown < 0.003) shown = goal
      setPct(shown)
      if (shown >= 1 && !finished) { finished = true; clearInterval(raf); timers.push(setTimeout(finish, 220)) }
    }
    // intervalo (e não rAF) para continuar mesmo com a aba em segundo plano
    raf = setInterval(tick, 16)
    return () => {
      clearInterval(raf)
      timers.forEach(clearTimeout)
      document.documentElement.classList.remove('av-loading')
    }
  }, [onDone])

  const p = Math.round(pct * 100)
  return (
    <div className={`av-loader ${out ? 'out' : ''}`} role="status" aria-live="polite" aria-label={`${T.loader.charging} ${p}%`}>
      <div className="av-loader-name" aria-hidden="true">
        <span className="ghost">ANAVOIG</span>
        <span className="fill" style={{ clipPath: `inset(0 ${100 - p}% 0 0)` }}>ANAVOIG</span>
      </div>
      <div className="av-loader-row">
        <span className={`av-led ${p >= 100 ? 'ok' : ''}`} />
        <span>{p >= 100 ? T.loader.ready : T.loader.charging}</span>
        <span className="num">{String(p).padStart(3, '0')}%</span>
      </div>
      <div className="av-loader-bar"><span style={{ transform: `scaleX(${pct.toFixed(3)})` }} /></div>
      <div className="av-loader-flash" />
    </div>
  )
}
