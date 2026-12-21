// ChipGroup — Figma: ChipGroup (932ebb4abea2837bb47d20c384baea3ac8ffcc63) + .Assets/Chip.
// Chip (выбран/нет, count, иконка, бейдж) и ChipSelect (значения, «+N», сброс) в одной группе.
// layout wrap|scroll, selection multiple|single|none, padded. Hover/Pressed — состояния платформы.
import { useState, type ReactNode } from 'react'
import { Icon } from '../Icon'
import './styles.css'

export interface ChipProps {
  label: string
  size?: 'xs' | 's'
  selected?: boolean
  count?: string | number
  icon?: string
  badge?: ReactNode
  onClick?: () => void
}

export function Chip({ label, size = 's', selected = false, count, icon, badge, onClick }: ChipProps) {
  return (
    <button type="button" className={`kds-chip kds-chip--${size}${selected ? ' kds-chip--selected' : ''}${icon ? ' kds-chip--icon' : ''}`} onClick={onClick} aria-pressed={selected}>
      {icon ? <Icon name={icon} size={16} color={selected ? 'var(--colors-icon-inverse)' : 'var(--colors-icon-accent)'} /> : null}
      <span className="kds-chip__label">{label}</span>
      {badge ?? (count != null ? <span className="kds-chip__count">{count}</span> : null)}
    </button>
  )
}

export interface ChipSelectProps {
  label: string
  size?: 'xs' | 's'
  values?: string[]
  onClick?: () => void
  onClear?: () => void
}

export function ChipSelect({ label, size = 's', values = [], onClick, onClear }: ChipSelectProps) {
  const has = values.length > 0
  return (
    <span className={`kds-chip kds-chip--select kds-chip--${size}${has ? ' kds-chip--selected' : ''}`} role="button" tabIndex={0} onClick={onClick}>
      <span className="kds-chip__label">{has ? values[0] : label}</span>
      {values.length > 1 ? <span className="kds-chip__count kds-chip__count--inverse">+{values.length - 1}</span> : null}
      {has ? (
        <span className="kds-chip__clear" onClick={(e) => { e.stopPropagation(); onClear?.() }} aria-label="Сбросить">
          <Icon name="close" size={16} color="var(--colors-icon-inverse)" />
        </span>
      ) : <Icon name="chevron-down" size={16} color="var(--colors-icon-main)" />}
    </span>
  )
}

export type ChipItem =
  | ({ type?: 'chip' } & Omit<ChipProps, 'size' | 'onClick'>)
  | ({ type: 'select' } & Omit<ChipSelectProps, 'size'>)

export interface ChipGroupProps {
  items: ChipItem[]
  size?: 'xs' | 's'
  layout?: 'wrap' | 'scroll'
  selection?: 'multiple' | 'single' | 'none'
  padded?: boolean
  /** для selection=none: тап по чипсу (быстрые ответы) */
  onChipClick?: (label: string, index: number) => void
  onChange?: (selected: number[]) => void
}

export function ChipGroup({ items, size = 's', layout = 'wrap', selection = 'multiple', padded = false, onChipClick, onChange }: ChipGroupProps) {
  const [sel, setSel] = useState<number[]>(() => items.flatMap((it, i) => (it.type !== 'select' && it.selected ? [i] : [])))
  const toggle = (i: number, label: string) => {
    if (selection === 'none') return onChipClick?.(label, i)
    const next = selection === 'single' ? (sel.includes(i) ? [] : [i]) : sel.includes(i) ? sel.filter((x) => x !== i) : [...sel, i]
    setSel(next); onChange?.(next)
  }
  return (
    <div className={`kds-chipgroup kds-chipgroup--${layout}${padded ? ' kds-chipgroup--padded' : ''}`}>
      {items.map((it, i) =>
        it.type === 'select'
          ? <ChipSelect key={i} size={size} {...it} />
          : <Chip key={i} size={size} {...it} selected={selection !== 'none' && sel.includes(i)} onClick={() => toggle(i, it.label)} />,
      )}
    </div>
  )
}
export default ChipGroup
