// Иллюстрации состояний — реальные ассеты из Figma «• Core Illustrations Kolesa» (src/assets/illustrations).
// kind → ассет ДС; custom: имя иллюстрации из библиотеки (напр. 'plug-news-400'), URL картинки или свой узел.
import type { ReactNode } from 'react'
import { illustrations, illustrationSrc } from '../../assets/illustrations'

const kinds = {
  success: 'plug-status-success-400',
  error: 'plug-status-error-400',
  warning: 'plug-status-warning-400',
  'no-internet': 'plug-connection-interrupted-500',
  'something-wrong': 'plug-document-error-500',
  'not-found': 'plug-page-not-found-500',
  blocked: 'plug-page-access-denied-500',
  place: 'plug-illustration-place-400',
} as const
export type IllustrationKind = keyof typeof kinds

export function Illustration({ kind, w, h, custom }: { kind: IllustrationKind; w: number; h: number; custom?: string | ReactNode }) {
  if (custom && typeof custom !== 'string') return <>{custom}</>
  let src = typeof custom === 'string' ? illustrationSrc(custom) : illustrations[kinds[kind]]
  if (!custom && kind === 'place' && w > 150) src = illustrations['plug-illustration-place-500']
  return <img src={src} alt="" width={w} height={h} style={{ display: 'block', objectFit: 'contain', flex: 'none' }} aria-hidden />
}
