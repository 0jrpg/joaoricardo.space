import { useEffect } from 'react'

const SELECTOR = '.header-bar, .pill, .burger, .btn, .copy-btn, .to-top, .btn-box, .mm-social a'

/** O reflexo do vidro (--gx/--gy) acompanha o mouse dentro de cada barra/botão. */
export function useGlassLight() {
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    let raf = 0
    const onMove = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest?.(SELECTOR) as HTMLElement | null
      if (!el) return
      const { clientX, clientY } = e
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect()
        el.style.setProperty('--gx', `${(((clientX - r.left) / r.width) * 100).toFixed(1)}%`)
        el.style.setProperty('--gy', `${(((clientY - r.top) / r.height) * 100).toFixed(1)}%`)
      })
    }
    document.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      document.removeEventListener('pointermove', onMove)
    }
  }, [])
}
