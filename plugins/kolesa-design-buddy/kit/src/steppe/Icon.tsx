// Иконки Steppe — библиотека «Tanba icons» (Figma RawutDWynVbkVbGtGWNOhc), 528 актуальных иконок,
// выгружены напрямую из Figma (SVG) — см. tanbaIcons.ts. Deprecated-иконки не включены.
// Имя = имя иконки Tanba без группы, в нижнем регистре: Action/like-fill → 'like-fill',
// Transport/moto=fill → 'moto-fill'. Нет нужной → name="placeholder" или свой SVG в слот.
// Иконки новой ДС (Core Icons) живут в src/components/Icon — не смешивать.
import type { CSSProperties } from 'react'
import { tanbaIcons, tanbaViewBox, tanbaMulti, tanbaGroups } from './tanbaIcons'

export { tanbaIcons, tanbaGroups, tanbaMulti }

// Глифы кита, которых нет в Tanba (простая галка для чекбоксов/чипсов и плейсхолдер слота).
const kitPaths: Record<string, string> = {
  placeholder: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 1.5a7.5 7.5 0 1 1 0 15 7.5 7.5 0 0 1 0-15Z',
  check: 'M19.53 7.53 9.5 17.56l-5.03-5.03 1.06-1.06 3.97 3.97 8.97-8.97 1.06 1.06Z',
}

export type IconName = string

export interface IconProps {
  name?: IconName
  size?: number
  color?: string
  style?: CSSProperties
}

export function Icon({ name = 'placeholder', size = 24, color = 'currentColor', style }: IconProps) {
  const svgStyle: CSSProperties = { flex: 'none', display: 'block', color, ...style }
  const inner = tanbaIcons[name]
  if (!inner) {
    const d = kitPaths[name] ?? kitPaths.placeholder
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden style={svgStyle}>
        <path fillRule="evenodd" clipRule="evenodd" d={d} />
      </svg>
    )
  }
  const vb = tanbaViewBox[name] ?? '0 0 24 24'
  const [, , w, h] = vb.split(' ').map(Number)
  return (
    <svg
      width={(size * w) / h}
      height={size}
      viewBox={vb}
      fill="none"
      aria-hidden
      style={svgStyle}
      dangerouslySetInnerHTML={{ __html: inner }}
    />
  )
}

export const isTanbaMulti = (name: string) => tanbaMulti.has(name)

export default Icon
