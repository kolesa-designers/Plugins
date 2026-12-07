// Checkbox — Figma: Checkbox (a615502455869b3e3500b93ddff86c793e9f14e3), 4 варианта.
// Active True/False × Disabled. 24×24, квадрат 20 r6; вкл — colors/action/primary + галочка.
// Подпись в ДС не входит в компонент (её дают Cell/строка формы) — label здесь для удобства прототипа.
import { useState } from 'react'
import { Icon } from '../Icon'
import './styles.css'

export interface CheckboxProps {
  checked?: boolean
  defaultChecked?: boolean
  onChange?: (checked: boolean) => void
  disabled?: boolean
  /** текст справа (не часть компонента ДС) */
  label?: string
}

export function Checkbox({ checked, defaultChecked = false, onChange, disabled = false, label }: CheckboxProps) {
  const [inner, setInner] = useState(defaultChecked)
  const on = checked ?? inner
  const toggle = () => { if (disabled) return; if (checked === undefined) setInner(!on); onChange?.(!on) }
  return (
    <label className={`kds-check${disabled ? ' kds-check--disabled' : ''}`}>
      <button type="button" role="checkbox" aria-checked={on} disabled={disabled} onClick={toggle}
        className={`kds-check__box${on ? ' kds-check__box--on' : ''}`}>
        {on ? <Icon name="checkmark" size={16} color="var(--colors-icon-inverse)" /> : null}
      </button>
      {label ? <span className="kds-check__label">{label}</span> : null}
    </label>
  )
}
export default Checkbox
