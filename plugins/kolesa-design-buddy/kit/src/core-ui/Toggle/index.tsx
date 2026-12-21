// Toggle — Figma: Toggle (ef91604375c9568202d974fa61d2c8761e69262f), 4 варианта.
// 46×28, r16, padding 2, ручка 24 белая (colors/element/fill-inverse).
// Вкл — colors/action/primary, выкл — colors/element/fill-dark; Disabled — opacity .5.
import { useState } from 'react'
import './styles.css'

export interface ToggleProps {
  checked?: boolean
  defaultChecked?: boolean
  onChange?: (checked: boolean) => void
  disabled?: boolean
}

export function Toggle({ checked, defaultChecked = false, onChange, disabled = false }: ToggleProps) {
  const [inner, setInner] = useState(defaultChecked)
  const on = checked ?? inner
  return (
    <button type="button" role="switch" aria-checked={on} disabled={disabled}
      className={`kds-toggle${on ? ' kds-toggle--on' : ''}${disabled ? ' kds-toggle--disabled' : ''}`}
      onClick={() => { if (disabled) return; if (checked === undefined) setInner(!on); onChange?.(!on) }}>
      <span className="kds-toggle__handle" />
    </button>
  )
}
export default Toggle
