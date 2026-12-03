// Steppe Label — набор «Label» (675e0136ee8537fc655455d3a091200af478507a).
// Оси Figma: Size 2XS|XS, Priority Primary|Secondary,
// Type Accent|Success|Error|Warning|Alt-accent|Neutral|Neutral-accent; Show icon + Icon (только XS).
import type { ReactNode } from 'react'
import { Icon } from '../Icon'
import './styles.css'

export type SteppeLabelType = 'accent' | 'success' | 'error' | 'warning' | 'alt-accent' | 'neutral' | 'neutral-accent'

export interface SteppeLabelProps {
  label: ReactNode
  type?: SteppeLabelType
  priority?: 'primary' | 'secondary'
  size?: '2xs' | 'xs'
  /** Иконка слева (16 px), только size="xs" */
  icon?: string
}

export function Label({ label, type = 'accent', priority = 'primary', size = 'xs', icon }: SteppeLabelProps) {
  return (
    <span className={`st st-label st-label--${size} st-label--${priority} st-label--${type}`}>
      {icon && size === 'xs' && <Icon name={icon} size={16} />}
      <span>{label}</span>
    </span>
  )
}
