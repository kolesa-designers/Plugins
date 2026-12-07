// Steppe Round button — набор «Round button» (0df95751bb3d939ab3dc057141a2f1873b1ab36a), страница «✅ Button».
// Оси: Color Black|White, State Default|Pressed (нажатие). 44×44, иконка 24.
import type { ButtonHTMLAttributes } from 'react'
import { Icon } from '../Icon'
import './styles.css'

export interface SteppeRoundButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'color'> {
  icon?: string
  color?: 'black' | 'white'
}

export function RoundButton({ icon = 'like-fill', color = 'white', className = '', ...rest }: SteppeRoundButtonProps) {
  return (
    <button type="button" className={`st st-round st-round--${color} ${className}`} {...rest}>
      <Icon name={icon} />
    </button>
  )
}
