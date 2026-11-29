import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { cdn } from '../../data/site'
import { useLang } from '../../i18n'
import { endMailFx, playMailFx, registerMailFx, type MailFxEvent } from '../../lib/mailFx'

const SPARK_COLORS = ['#fbbf24', '#f97316', '#fde68a', '#c4b5fd', '#67e8f9']

/**
 * Duas animações de tela cheia ligadas ao e-mail:
 *  • envelope: o ícone sai do lugar, voa até o centro, a carta abre e uma caneta escreve "Abrindo seu app de e-mail…"
 *  • rocket:   a carta vira foguete e decola; o "fogo" vai se abrindo em cone, com anéis de choque e clarão de raios
 * Em ambas, clicar ou apertar Esc pula a animação. O `done` (que abre o app de e-mail) roda no fim.
 */
export default function MailFX() {
  const { t } = useLang()
  const [fx, setFx] = useState<MailFxEvent | null>(null)
  const root = useRef<HTMLDivElement>(null)
  const skip = useRef<() => void>(() => {})

  useEffect(() => {
    registerMailFx(setFx)
    return () => registerMailFx(null)
  }, [])

  // Todo link mailto: do site ganha a animação do envelope (o ícone de e-mail do link é quem voa).
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = (e.target as Element | null)?.closest?.('a[href^="mailto:"]') as HTMLAnchorElement | null
      if (!a) return
      const icon = a.querySelector<HTMLImageElement>('img.ico')
      const origin = (icon ?? a).getBoundingClientRect()
      if (playMailFx({ kind: 'envelope', origin, icon, done: () => (window.location.href = a.href) })) e.preventDefault()
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  useLayoutEffect(() => {
    const ev = fx
    const el = root.current
    if (!ev || !el) return

    let skipped = false
    let cancelled = false
    const live = new Set<Animation>()
    const waiters = new Set<() => void>()
    const intervals: number[] = []
    const q = (s: string) => el.querySelector<HTMLElement>(s)!
    const qa = (s: string) => [...el.querySelectorAll<HTMLElement>(s)]

    /** Anima um ou mais elementos e espera terminar. Se o usuário pulou, vira instantâneo. */
    const go = (target: HTMLElement | HTMLElement[], kf: Keyframe[], o: KeyframeAnimationOptions & { duration: number }) =>
      Promise.all(
        (Array.isArray(target) ? target : [target]).map((node) => {
          const a = node.animate(kf, { fill: 'both', ...o, duration: skipped ? 0 : o.duration, delay: skipped ? 0 : (o.delay ?? 0) })
          live.add(a)
          return a.finished.then(
            () => undefined,
            () => undefined,
          )
        }),
      ).then(() => undefined)

    const pause = (ms: number) =>
      new Promise<void>((resolve) => {
        const fire = () => {
          waiters.delete(fire)
          window.clearTimeout(id)
          resolve()
        }
        const id = window.setTimeout(fire, skipped ? 0 : ms)
        waiters.add(fire)
      })

    const doSkip = () => {
      skipped = true
      live.forEach((a) => {
        try {
          a.finish()
        } catch {
          /* ignora */
        }
      })
      ;[...waiters].forEach((f) => f())
    }
    skip.current = doSkip
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && doSkip()
    window.addEventListener('keydown', onKey)

    const W = window.innerWidth
    const H = window.innerHeight
    const ox = ev.origin.left + ev.origin.width / 2
    const oy = ev.origin.top + ev.origin.height / 2

    /* ================= ENVELOPE + CANETA ================= */
    const runEnvelope = async (icon: HTMLImageElement | null) => {
      const dim = q('.mfx-dim')
      const flyer = q('.mfx-flyer')
      const clone = q('.mfx-clone')
      const glow = q('.env-glow')
      const flap = q('.env-flap')
      const paper = q('.env-paper')
      const shell = qa('.env-back, .env-front, .env-flap')
      const text = q('.paper-text')
      const penMove = q('.mfx-pen')
      const penIn = q('.mfx-pen-in')
      const penImg = q('.mfx-pen-in img')

      if (icon) icon.style.visibility = 'hidden'

      // ajusta o texto ao papel e mede a largura que a caneta vai percorrer
      text.style.fontSize = '11px'
      if (text.scrollWidth > 158) text.style.fontSize = `${(11 * 158) / text.scrollWidth}px`
      const writeW = text.scrollWidth
      const paperScale = Math.min(1.8, (W - 40) / 190)

      const dx = ox - W / 2
      const dy = oy - H / 2
      const s0 = icon ? Math.max(0.07, ev.origin.width / 220) : 0.16

      // 1) o ícone sai do lugar e voa até o centro (em arco), virando um envelope
      await Promise.all([
        go(dim, [{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: 'ease-out' }),
        go(
          flyer,
          [
            { transform: `translate(${dx}px, ${dy}px) scale(${s0}) rotate(-25deg)` },
            { transform: `translate(${dx * 0.45}px, ${dy * 0.45 - 110}px) scale(${(s0 + 1) / 2 + 0.1}) rotate(-8deg)`, offset: 0.55 },
            { transform: 'translate(0px, 0px) scale(1) rotate(0deg)' },
          ],
          { duration: 800, easing: 'cubic-bezier(.3,.9,.3,1)' },
        ),
        go(clone, [{ opacity: 1 }, { opacity: 0 }], { duration: 280, delay: 120 }),
        go(shell, [{ opacity: 0 }, { opacity: 1 }], { duration: 320, delay: 120 }),
      ])

      // 2) a aba abre
      const opening = go(flap, [{ transform: 'rotateX(0deg)' }, { transform: 'rotateX(-180deg)' }], { duration: 520, easing: 'cubic-bezier(.5,0,.2,1)' })
      go(glow, [{ opacity: 0, transform: 'scale(.6)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 520 })
      await pause(260)
      flap.style.zIndex = '0'
      await opening

      // 3) a carta sobe e cresce; o envelope some para baixo
      await go(paper, [{ transform: 'translateY(0px) scale(1)' }, { transform: 'translateY(-78px) scale(1)' }], { duration: 380, easing: 'ease-out' })
      await Promise.all([
        go(paper, [{ transform: 'translateY(-78px) scale(1)' }, { transform: `translateY(-24px) scale(${paperScale})` }], { duration: 520, easing: 'cubic-bezier(.3,.9,.3,1)' }),
        go(shell, [{ opacity: 1, translate: '0 0' }, { opacity: 0, translate: '0 70px' }], { duration: 420 }),
        go(glow, [{ opacity: 1 }, { opacity: 0.35 }], { duration: 420 }),
      ])

      // 4) do nada surge uma caneta e escreve o texto
      await go(penIn, [{ opacity: 0, scale: 0.3, rotate: '-40deg' }, { opacity: 1, scale: 1, rotate: '0deg' }], { duration: 340, easing: 'cubic-bezier(.3,1.6,.5,1)' })
      const write: KeyframeAnimationOptions & { duration: number } = { duration: 1500, easing: 'cubic-bezier(.35,.1,.55,.9)' }
      await Promise.all([
        go(text, [{ clipPath: 'inset(-4px 100% -4px 0px)' }, { clipPath: 'inset(-4px -6px -4px 0px)' }], write),
        go(penMove, [{ transform: 'translateX(0px)' }, { transform: `translateX(${writeW}px)` }], write),
        go(
          penImg,
          [
            { transform: 'translateY(0px) rotate(0deg)' },
            { transform: 'translateY(-2px) rotate(-4deg)', offset: 0.2 },
            { transform: 'translateY(1px) rotate(3deg)', offset: 0.4 },
            { transform: 'translateY(-2px) rotate(-3deg)', offset: 0.6 },
            { transform: 'translateY(1px) rotate(4deg)', offset: 0.8 },
            { transform: 'translateY(0px) rotate(0deg)' },
          ],
          { duration: 1500, easing: 'linear' },
        ),
      ])
      await go(penIn, [{ opacity: 1, translate: '0 0' }, { opacity: 0, translate: '26px -34px', rotate: '18deg' }], { duration: 380, easing: 'ease-in' })
      await pause(380)

      // 5) abre o app de e-mail e a tela se desfaz
      if (!cancelled) ev.done()
      await Promise.all([go([dim, paper, glow], [{ opacity: 1 }, { opacity: 0 }], { duration: 320 })])
    }

    /* ================= CARTA-FOGUETE ================= */
    const runRocket = async () => {
      const dim = q('.mfx-dim')
      const fly = q('.rk-fly')
      const flame = q('.rk-flame')
      const trail = q('.rk-trail')
      const burst = q('.mfx-burst')
      const flash = q('.mfx-flash')
      const rings = qa('.mfx-ring')

      const heading = 24 // graus, no sentido horário a partir de "para cima"
      const rad = (heading * Math.PI) / 180
      const climb = oy + 280
      const tx = ox + Math.tan(rad) * climb
      const ty = oy - climb
      const exitX = ox + Math.tan(rad) * oy // onde o foguete cruza o topo da tela
      const pose = (x: number, y: number, s: number) => `translate(${x}px, ${y}px) rotate(${heading}deg) scale(${s})`

      // faíscas que ficam para trás durante a decolagem
      const spark = () => {
        const r = fly.getBoundingClientRect()
        const cx = r.left + r.width / 2 - Math.sin(rad) * 56
        const cy = r.top + r.height / 2 + Math.cos(rad) * 56
        const size = 3 + Math.random() * 5
        const s = document.createElement('i')
        s.className = 'mfx-spark'
        s.style.cssText = `width:${size}px;height:${size}px;background:${SPARK_COLORS[Math.floor(Math.random() * SPARK_COLORS.length)]}`
        el.appendChild(s)
        const drift = 40 + Math.random() * 60
        const spread = (Math.random() - 0.5) * 70
        s.animate(
          [
            { transform: `translate(${cx}px, ${cy}px) scale(1)`, opacity: 1 },
            { transform: `translate(${cx - Math.sin(rad) * drift + spread}px, ${cy + Math.cos(rad) * drift}px) scale(0)`, opacity: 0 },
          ],
          { duration: 600 + Math.random() * 400, easing: 'ease-out' },
        ).onfinish = () => s.remove()
      }

      // ignição: escurece a tela, anéis de choque saem do botão e o foguete aparece
      rings.forEach((ring, i) =>
        go(
          ring,
          [
            { opacity: 0.9, transform: `translate(${ox}px, ${oy}px) scale(.2)` },
            { opacity: 0, transform: `translate(${ox}px, ${oy}px) scale(7)` },
          ],
          { duration: 900, delay: i * 140, easing: 'ease-out' },
        ),
      )
      go(dim, [{ opacity: 0 }, { opacity: 1 }], { duration: 280, easing: 'ease-out' })
      await go(fly, [{ transform: pose(ox, oy, 0.15), opacity: 0 }, { transform: pose(ox, oy - 8, 1), opacity: 1 }], { duration: 380, easing: 'cubic-bezier(.3,1.5,.5,1)' })

      // decolagem: o foguete acelera e o fogo se abre cada vez mais
      intervals.push(window.setInterval(spark, 45))
      // clarão de raios na hora em que ele cruza o topo da tela (a curva de aceleração o leva lá por ~85% do tempo)
      const starburst = Promise.all([
        go(burst, [{ opacity: 1, transform: `translate(${exitX}px, 0px) scale(.1) rotate(0deg)` }, { opacity: 0, transform: `translate(${exitX}px, 0px) scale(1.7) rotate(25deg)` }], { duration: 900, delay: 1250, easing: 'ease-out' }),
        go(flash, [{ opacity: 0.95, transform: `translate(${exitX}px, 0px) scale(.2)` }, { opacity: 0, transform: `translate(${exitX}px, 0px) scale(2.2)` }], { duration: 800, delay: 1300, easing: 'ease-out' }),
      ])
      await Promise.all([
        go(fly, [{ transform: pose(ox, oy - 8, 1) }, { transform: pose(tx, ty, 1.25) }], { duration: 1500, easing: 'cubic-bezier(.6,0,.9,.4)' }),
        go(flame, [{ transform: 'scale(.35, .5)' }, { transform: 'scale(.8, 1.2)', offset: 0.3 }, { transform: 'scale(2, 3.2)' }], { duration: 1500, easing: 'ease-in' }),
        go(trail, [{ opacity: 0, transform: 'scale(.08, .05)' }, { opacity: 0.95, offset: 0.25 }, { opacity: 0.95, transform: 'scale(1, 1)' }], { duration: 1500, easing: 'ease-in' }),
      ])
      intervals.forEach((id) => window.clearInterval(id))

      // o foguete já saiu: abre o app de e-mail enquanto o clarão termina e a tela clareia
      if (!cancelled) ev.done()
      await Promise.all([starburst, go(dim, [{ opacity: 1 }, { opacity: 0 }], { duration: 500, delay: 350 })])
    }

    const run = ev.kind === 'envelope' ? () => runEnvelope(ev.icon) : runRocket
    run()
      .catch(() => undefined)
      .finally(() => {
        window.removeEventListener('keydown', onKey)
        intervals.forEach((id) => window.clearInterval(id))
        if (cancelled) return
        if (ev.kind === 'envelope' && ev.icon) ev.icon.style.visibility = ''
        setFx(null)
        endMailFx()
      })

    return () => {
      cancelled = true
      skipped = true
      window.removeEventListener('keydown', onKey)
      intervals.forEach((id) => window.clearInterval(id))
      live.forEach((a) => {
        try {
          a.cancel()
        } catch {
          /* ignora */
        }
      })
      ;[...waiters].forEach((f) => f())
      if (ev.kind === 'envelope' && ev.icon) ev.icon.style.visibility = ''
    }
  }, [fx])

  if (!fx) return null

  if (fx.kind === 'rocket') {
    return (
      <div className="mfx mfx-rocket" ref={root} onClick={() => skip.current()} aria-hidden="true">
        <div className="mfx-dim" />
        <i className="mfx-ring" />
        <i className="mfx-ring" />
        <i className="mfx-ring" />
        <div className="mfx-burst" />
        <div className="mfx-flash" />
        <div className="rk-fly">
          <div className="rk-trail" />
          <div className="rk-flame">
            <i className="f1" />
            <i className="f2" />
            <i className="f3" />
          </div>
          <img className="rk-body" src={cdn('rocket-letter.svg')} alt="" draggable={false} />
        </div>
      </div>
    )
  }

  return (
    <div className="mfx mfx-mail" ref={root} onClick={() => skip.current()} aria-hidden="true">
      <div className="mfx-dim" />
      <div className="mfx-flyer">
        <div className="env-glow" />
        <div className="env-back" />
        <div className="env-paper">
          <span className="paper-text">{t.contact.opening}</span>
          <span className="mfx-pen">
            <span className="mfx-pen-in">
              <img src={cdn('pen.svg')} alt="" draggable={false} />
            </span>
          </span>
        </div>
        <div className="env-front" />
        <div className="env-flap" />
        <img className="mfx-clone" src={cdn('icon-mail.svg')} alt="" draggable={false} />
      </div>
    </div>
  )
}
