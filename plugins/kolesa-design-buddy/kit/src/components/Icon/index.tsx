// Иконки ДС: библиотека «• Core Icons» (Figma F4VCMeHDWdiHapoN3TLu2p), 551 иконка,
// выгружены напрямую из Figma (размер 500, 24×24) — см. coreIcons.ts.
// Имя = имя иконки в Figma без группы и суффикса -500: Arrow/chevron-right-500 → "chevron-right".
// Нет нужной иконки → name="icon-place" (плейсхолдер ДС) или передай свой SVG в слот.
// Steppe-иконки (Tanba) живут отдельно в src/steppe/Icon.tsx — не смешивать.
import type { CSSProperties } from 'react'
import { coreIcons, coreIconGroups } from './coreIcons'

export { coreIcons, coreIconGroups }

// Старые имена из упрощённого набора → имена Core Icons (для обратной совместимости).
export const iconAliases: Record<string, string> = {
  placeholder: 'icon-place',
  heart: 'like',
  chat: 'message',
  filter: 'filter-horizontal',
  share: 'share-ios',
  warning: 'attention',
  check: 'checkmark',
  add: 'add-plus',
}

// Глифы, которых нет в Core Icons, но они нужны иллюстрациям кита.
const legacyPaths: Record<string, string> = {
  'wifi-off': 'M3.7 2.3a1 1 0 0 0-1.4 1.4l18 18a1 1 0 0 0 1.4-1.4l-18-18ZM12 17a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6Zm-4.2-2.6a6 6 0 0 1 3-1.4l2.4 2.4a4 4 0 0 0-4 .4 1 1 0 0 1-1.4-1.4Zm-3.6-3.6a11 11 0 0 1 2.6-1.8l1.5 1.5a9 9 0 0 0-2.7 1.7 1 1 0 0 1-1.4-1.4ZM1.3 7.9a15 15 0 0 1 2.7-2l1.5 1.5a13 13 0 0 0-2.8 1.9 1 1 0 0 1-1.4-1.4ZM10 5.1A15 15 0 0 1 22.7 8a1 1 0 0 1-1.4 1.4A13 13 0 0 0 12 7c-.2 0 0 0 0 0l-2-2Zm4.6 4.6a11 11 0 0 1 5.2 2.5 1 1 0 0 1-1.3 1.5 9 9 0 0 0-2.1-1.4l-1.8-2.6Z',
}

export type IconName = string

export interface IconProps {
  name?: IconName
  size?: number
  color?: string
  style?: CSSProperties
}

export function Icon({ name = 'icon-place', size = 24, color = 'currentColor', style }: IconProps) {
  const key = iconAliases[name] ?? name
  const svgStyle: CSSProperties = { flex: 'none', display: 'block', color, ...style }
  const legacy = legacyPaths[key]
  if (legacy) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden style={svgStyle}>
        <path fillRule="evenodd" d={legacy} />
      </svg>
    )
  }
  const inner = coreIcons[key] ?? coreIcons['icon-place']
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
      style={svgStyle}
      dangerouslySetInnerHTML={{ __html: inner }}
    />
  )
}

export default Icon
