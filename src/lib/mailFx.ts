import { prefersReducedMotion } from '../hooks/useReducedMotion'

/** Animações de e-mail: `envelope` (ícone voa ao centro, carta abre e a caneta escreve) e `rocket` (carta-foguete). */
export type MailFxEvent =
  | { kind: 'envelope'; origin: DOMRect; icon: HTMLImageElement | null; done: () => void }
  | { kind: 'rocket'; origin: DOMRect; done: () => void }

let listener: ((e: MailFxEvent) => void) | null = null
let busy = false

export const registerMailFx = (fn: ((e: MailFxEvent) => void) | null) => {
  listener = fn
}
export const endMailFx = () => {
  busy = false
}

/**
 * Toca a animação. Retorna `true` se ela assumiu (o `done` roda no fim, e é ele que abre o app de e-mail);
 * `false` = não há animação (ex.: "reduzir movimento"), então faça a ação direto.
 */
export function playMailFx(e: MailFxEvent): boolean {
  if (!listener || prefersReducedMotion()) return false
  if (busy) return true
  busy = true
  listener(e)
  return true
}
