// Steppe Reset button — набор «Reset button» (dda1d28b6590887be006adbd07675e55a8c08dc2), страница «🧑‍💻 Reset button».
// State Normal (fg/muted) | Pressed (нажатие, тёмная) | Disabled (fg/disabled). Иконка Tanba Arrow/reset-fill.
import type { ButtonHTMLAttributes } from 'react'
import { Icon } from '../Icon'
import './styles.css'

export function ResetButton({ className = '', ...rest }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type="button" aria-label="Очистить" className={`st st-reset ${className}`} {...rest}>
      <Icon name="reset-fill" />
    </button>
  )
}
