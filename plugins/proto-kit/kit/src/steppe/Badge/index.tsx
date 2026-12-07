// Steppe Badge — набор «Badge» (c51923b780f06552d58cc7ce7b514866a3898313), страница «Badges».
// Оси: Color White|Red, Size 3xs (точка 8) | 2xs (16, число), Stroke (белая обводка 1px — на иконках/аватарах).
import type { ReactNode } from 'react'
import './styles.css'

export interface SteppeBadgeProps {
  /** Число/текст (size="2xs"); без него — точка 3xs */
  text?: ReactNode
  color?: 'red' | 'white'
  size?: '3xs' | '2xs'
  stroke?: boolean
}

export function Badge({ text, color = 'red', size, stroke }: SteppeBadgeProps) {
  const s = size ?? (text == null ? '3xs' : '2xs')
  return (
    <span className={`st st-badge st-badge--${s} st-badge--${color}${stroke ? ' st-badge--stroke' : ''}`}>
      {s === '2xs' && text}
    </span>
  )
}
