// Badge — Figma: Badge (58db9a97d6743650af820240fad44bc91a6e4095)
// Размеры L 24 / M 20 / S 16, 13 цветов, обычная форма или пилюля, иконки слева/справа,
// подсказка (hint) — только у Yellow. Состояний нет.
import type { ReactNode } from 'react'
import { Icon } from '../Icon'
import './styles.css'

export type BadgeColor =
  | 'gray' | 'dark-gray' | 'green' | 'green-soft' | 'blue-soft' | 'blue-light' | 'blue-alt'
  | 'yellow' | 'red' | 'orange' | 'dark-transparent' | 'white' | 'red-soft'

export interface BadgeProps {
  label: string
  size?: 'l' | 'm' | 's'
  color?: BadgeColor
  pill?: boolean
  /** имя иконки из Icon или свой узел */
  iconLeft?: string | ReactNode
  iconRight?: string | ReactNode
  /** только для color="yellow" — комбинированный бейдж */
  hint?: string
}

function renderIcon(icon: string | ReactNode, size: 'l' | 'm' | 's') {
  if (icon == null || icon === false) return null
  return typeof icon === 'string' ? <Icon name={icon} size={size === 's' ? 12 : 16} /> : icon
}

export function Badge({ label, size = 'l', color = 'gray', pill = false, iconLeft, iconRight, hint }: BadgeProps) {
  const plate = (
    <span className={`kds-badge kds-badge--${size} kds-badge--${color}${pill ? ' kds-badge--pill' : ''}`}>
      {renderIcon(iconLeft, size)}
      <span className="kds-badge__label">{label}</span>
      {renderIcon(iconRight, size)}
    </span>
  )
  if (hint && color === 'yellow') {
    return (
      <span className={`kds-badge-combo kds-badge-combo--${size}${pill ? ' kds-badge--pill' : ''}`}>
        {plate}
        <span className="kds-badge-combo__hint">{hint}</span>
      </span>
    )
  }
  return plate
}
export default Badge
