// Движение как на iPhone: переходы между экранами и появление шитов, диалогов, тостов.
// Правило — в skills/build-prototype/SKILL.md («Движение как на iPhone»), классы и тайминги — в tokens/tokens.css.
//
// useFlow() — вместо своего useHash в App.tsx: вперёд новый экран въезжает справа, назад уезжает вправо,
// модальный экран (в макете Move in снизу, Open overlay) выезжает снизу. Направление «назад» определяется само
// (кнопка «Назад» в прототипе через history.back(), кнопка браузера, свайп Safari).
// Анимация — View Transitions API (Safari 18+, Chrome); где его нет или включено «Уменьшить движение» —
// экран просто сменяется. Прокрутка: новый экран открывается сверху, при возврате — там, где был.
//
// <Presence open={…}> — оверлей (шит, диалог, тост, пуш) появляется и уходит плавно, а не исчезает сразу.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { flushSync } from 'react-dom'

/** Как открывается экран: push — справа (по умолчанию), modal — снизу, none — без анимации экрана
 *  (например, экран отличается от предыдущего только открытым шитом — тогда анимирует сам шит). */
export type ScreenTransition = 'push' | 'modal' | 'none'

const reduced = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
const device = () => document.querySelector<HTMLElement>('.device')

export function useFlow(transitions: Record<string, ScreenTransition> = {}) {
  const [hash, setHash] = useState(window.location.hash)
  const map = useRef(transitions)
  map.current = transitions

  useEffect(() => {
    const stack: { hash: string; y: number }[] = [{ hash: window.location.hash, y: 0 }]
    let active: unknown = null
    const on = () => {
      const next = window.location.hash
      const cur = stack[stack.length - 1]
      cur.y = device()?.scrollTop ?? 0
      const back = stack.length > 1 && stack[stack.length - 2].hash === next
      if (back) stack.pop()
      else stack.push({ hash: next, y: 0 })
      const y = stack[stack.length - 1].y
      const kind = map.current[back ? cur.hash : next] ?? 'push'
      const apply = () => {
        flushSync(() => setHash(next))
        device()?.scrollTo(0, y)
      }
      const start = (document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void>; finished: Promise<void> } }).startViewTransition
      if (kind === 'none' || reduced() || !start) { apply(); return }
      const root = document.documentElement
      root.dataset.nav = `${kind}-${back ? 'back' : 'forward'}`
      const t = start.call(document, apply)
      active = t
      // быстрый переход прерывает прошлый: ready тогда отклоняется, а data-nav уже принадлежит новому
      t.ready.catch(() => {})
      t.finished.catch(() => {}).then(() => { if (active === t) delete root.dataset.nav })
    }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return hash
}

/** Держит оверлей на экране, пока он уезжает: open=false → класс is-leaving → через ms убирается. */
export function Presence({ open, ms = 420, children }: { open: boolean; ms?: number; children: ReactNode }) {
  const [mounted, setMounted] = useState(open)
  useEffect(() => {
    if (open) { setMounted(true); return }
    const t = setTimeout(() => setMounted(false), reduced() ? 0 : ms)
    return () => clearTimeout(t)
  }, [open, ms])
  if (!mounted) return null
  return <div className={open ? 'motion-presence' : 'motion-presence is-leaving'}>{children}</div>
}
