// Divider — Figma: Divider (d39bca8c1a802a607ab8bc1eb0b9e0ee20ccd7b5), 4 варианта.
// 1px; Primary — colors/element/border-light, Secondary — colors/element/border-medium.
import type { CSSProperties } from 'react'

export interface DividerProps {
  type?: 'horizontal' | 'vertical'
  style?: 'primary' | 'secondary'
  /** отступы по бокам (horizontal) — в ДС задаёт родитель, здесь для удобства */
  inset?: number
  length?: number | string
}

export function Divider({ type = 'horizontal', style = 'primary', inset = 0, length }: DividerProps) {
  const color = style === 'primary' ? 'var(--colors-element-border-light)' : 'var(--colors-element-border-medium)'
  const css: CSSProperties = type === 'horizontal'
    ? { height: 1, width: length ?? 'auto', margin: `0 ${inset}px`, background: color, flex: 'none' }
    : { width: 1, height: length ?? 'auto', alignSelf: length ? undefined : 'stretch', background: color, flex: 'none' }
  return <div role="separator" aria-orientation={type} style={css} />
}
export default Divider
