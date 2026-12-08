import { useEffect, useState } from 'react'

// true/false para uma media query, atualizado quando a janela muda de tamanho
export function useMedia(query) {
  const get = () => typeof window !== 'undefined' && window.matchMedia(query).matches
  const [on, setOn] = useState(get)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const fn = () => setOn(mq.matches)
    fn()
    mq.addEventListener('change', fn)
    return () => { mq.removeEventListener('change', fn) }
  }, [query])
  return on
}

// a partir desta largura o topo usa o flash 3D ao lado da foto
export const WIDE_HERO = '(min-width: 1100px)'
