// Steppe Toggle — набор «Toggle» (36b6c221224a1a5b1b8daa18be6448801e08aa77), страница «✅ Toggle».
// Оси: State Default|Pressed|Disabled (+ кадры анимации), Selected. Нажатие и анимация — реальные, не пропсы.
import { useState } from 'react'
import './styles.css'

export interface SteppeToggleProps {
  selected?: boolean
  defaultSelected?: boolean
  onChange?: (v: boolean) => void
  disabled?: boolean
  'aria-label'?: string
}

export function Toggle({ selected, defaultSelected = false, onChange, disabled, ...rest }: SteppeToggleProps) {
  const [inner, setInner] = useState(defaultSelected)
  const on = selected ?? inner
  return (
    <button
      type="button" role="switch" aria-checked={on} disabled={disabled} aria-label={rest['aria-label']}
      className={`st st-toggle${on ? ' st-toggle--on' : ''}`}
      onClick={() => { setInner(!on); onChange?.(!on) }}
    >
      <span className="st-toggle__knob" />
    </button>
  )
}
