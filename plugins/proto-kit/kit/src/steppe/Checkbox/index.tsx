// Steppe Checkbox — наборы «.Checkbox» (cc110f3eec33662e4d8648d1f3542ab39a676d12)
// и «TextCheckbox» (ec7efe5b9bd12444b521d11819f9a7c323f6ae5a), страница «✅ Checkbox».
// Оси Figma: State Default|Pressed|Disabled (Pressed — реальное нажатие), Type Off|On|Indeterminate, Text size M|S.
import { useState, type ReactNode } from 'react'
import { Icon } from '../Icon'
import './styles.css'

export type SteppeCheckState = boolean | 'indeterminate'

export interface SteppeCheckboxProps {
  checked?: SteppeCheckState
  defaultChecked?: SteppeCheckState
  onChange?: (checked: boolean) => void
  disabled?: boolean
  /** Текст справа → TextCheckbox */
  label?: ReactNode
  textSize?: 'm' | 's'
}

export function Checkbox({ checked, defaultChecked = false, onChange, disabled, label, textSize = 'm' }: SteppeCheckboxProps) {
  const [inner, setInner] = useState<SteppeCheckState>(defaultChecked)
  const value = checked ?? inner
  const toggle = () => {
    if (disabled) return
    const next = value !== true
    setInner(next)
    onChange?.(next)
  }
  const type = value === 'indeterminate' ? 'ind' : value ? 'on' : 'off'
  return (
    <label className={`st st-check st-check--${type}${disabled ? ' st-check--disabled' : ''} st-check--${textSize}`}>
      <input type="checkbox" checked={value === true} disabled={disabled} onChange={toggle} />
      <span className="st-check__box">
        {type === 'on' && <Icon name="checkmark-heavy" size={16} />}
        {type === 'ind' && <Icon name="minus" size={16} />}
      </span>
      {label != null && <span className="st-check__text">{label}</span>}
    </label>
  )
}
