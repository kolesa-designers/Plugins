// Steppe Chips — набор «Chips» (d9e4e0420cb1773e6864fde8fd0ab35ed65abe6f).
// Оси Figma: State Default|Pressed, Selected False|True, Show left icon, Show right icon; Label text, Left icon.
// Веб (efca78986fa6fc7f1cdc4f25c3ece4c580469f55): ещё Size M|S и State Hover|Focus|Disabled — см. web.css.
import { useState } from 'react'
import { Icon } from '../Icon'
import './styles.css'

export interface SteppeChipProps {
  label: string
  selected?: boolean
  /** Иконка слева (16 px) */
  leftIcon?: string
  /** Правая иконка: у выбранного чипса — «сбросить» (reset-fill), у невыбранного — крестик */
  rightIcon?: boolean
  /** Size: m — 36 (по умолчанию, как в Android), s — 32 (есть только в веб-библиотеке) */
  size?: 'm' | 's'
  disabled?: boolean
  onClick?: () => void
  onReset?: () => void
}

export function Chip({ label, selected, leftIcon, rightIcon, size = 'm', disabled, onClick, onReset }: SteppeChipProps) {
  return (
    <button type="button" disabled={disabled} className={`st st-chip${selected ? ' st-chip--selected' : ''}${size === 's' ? ' st-chip--s' : ''}`} onClick={onClick}>
      {leftIcon && <Icon name={leftIcon} size={16} />}
      <span>{label}</span>
      {rightIcon && (
        <span className="st-chip__right" onClick={onReset ? (e) => { e.stopPropagation(); onReset() } : undefined}>
          <Icon name={selected ? 'reset-fill' : 'close'} size={16} />
        </span>
      )}
    </button>
  )
}

export interface SteppeChipsProps {
  items: string[]
  /** Выбранные значения (контролируемо) */
  value?: string[]
  defaultValue?: string[]
  multiple?: boolean
  /** Горизонтальный скролл (как в макетах) вместо переноса */
  scroll?: boolean
  onChange?: (value: string[]) => void
}

/** Ряд чипсов. В библиотеке Steppe отдельного набора-группы нет — это обёртка для удобства. */
export function Chips({ items, value, defaultValue = [], multiple = true, scroll = true, onChange }: SteppeChipsProps) {
  const [inner, setInner] = useState(defaultValue)
  const sel = value ?? inner
  const toggle = (it: string) => {
    const next = sel.includes(it) ? sel.filter((x) => x !== it) : multiple ? [...sel, it] : [it]
    setInner(next); onChange?.(next)
  }
  return (
    <div className={`st st-chips${scroll ? ' st-chips--scroll' : ''}`}>
      {items.map((it) => <Chip key={it} label={it} selected={sel.includes(it)} onClick={() => toggle(it)} />)}
    </div>
  )
}
