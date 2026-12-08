// Barramento simples do flash: cada canal (hero, seq) tem seus ouvintes.
const subs = new Map()
const last = new Map()
export const flash = {
  on(channel, fn) {
    if (!subs.has(channel)) subs.set(channel, new Set())
    subs.get(channel).add(fn)
    return () => { subs.get(channel).delete(fn) }
  },
  // intervalo mínimo entre disparos (fotossensibilidade + "reciclagem" do flash)
  fire(channel, payload) {
    const now = performance.now()
    if (now - (last.get(channel) || 0) < 420) return false
    last.set(channel, now)
    subs.get(channel)?.forEach((fn) => fn(payload))
    return true
  },
}
export const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
