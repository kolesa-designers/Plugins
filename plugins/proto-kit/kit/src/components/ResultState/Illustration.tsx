// Заглушки иллюстраций. В ДС это растровые ассеты из библиотеки иллюстраций (plug-*-400/500):
// из облака кита их не выгрузить (домен Figma закрыт сетевой политикой), поэтому рисуем простые
// заглушки того же размера. Свою картинку можно передать пропом illustration (src или узел).
import type { ReactNode } from 'react'
import { Icon } from '../Icon'

const kinds = {
  success: { bg: '#ddf4df', fg: '#19b526', icon: 'checkmark' },
  error: { bg: '#ffe0df', fg: '#fc2e2b', icon: 'close' },
  warning: { bg: '#ffe9d9', fg: '#ff6e00', icon: 'warning' },
  'no-internet': { bg: '#ddebfc', fg: '#1a7beb', icon: 'wifi-off' },
  'something-wrong': { bg: '#ffe9d9', fg: '#ff6e00', icon: 'warning' },
  'not-found': { bg: '#f0f2f5', fg: '#808a9c', icon: 'search' },
  blocked: { bg: '#f0f2f5', fg: '#808a9c', icon: 'lock' },
  place: { bg: '#f0f2f5', fg: '#b2b8c6', icon: 'placeholder' },
} as const
export type IllustrationKind = keyof typeof kinds

export function Illustration({ kind, w, h, custom }: { kind: IllustrationKind; w: number; h: number; custom?: string | ReactNode }) {
  if (custom) return typeof custom === 'string'
    ? <img src={custom} alt="" width={w} height={h} style={{ display: 'block', objectFit: 'contain', flex: 'none' }} />
    : <>{custom}</>
  const k = kinds[kind]
  const d = Math.round(h * 0.72)
  return (
    <div style={{ width: w, height: h, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }} aria-hidden>
      <div style={{ width: d, height: d, borderRadius: '50%', background: k.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Icon name={k.icon} size={Math.round(d * 0.5)} color={k.fg} />
      </div>
    </div>
  )
}
