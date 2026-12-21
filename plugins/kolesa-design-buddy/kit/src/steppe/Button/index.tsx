// Steppe Button — набор «Button» (f54982c52e813e3763135b70b66f23daa65f16d7), Steppe UI – Android library.
// Оси Figma: Size XL|L|M|S, State Default|Pressed|Disabled|Loading,
// Color Blue|Yellow|Green|Red Kaspi|White, Priority Primary|Secondary|Secondary-outline|Tertiary,
// Content Text|Text 2 lines|Text+icon|Icon.
import type { ButtonHTMLAttributes } from 'react'
import { Icon } from '../Icon'
import './styles.css'

export type SteppeButtonColor = 'blue' | 'yellow' | 'green' | 'red-kaspi' | 'white'
export type SteppeButtonPriority = 'primary' | 'secondary' | 'secondary-outline' | 'tertiary'
/** '2xl' — так размер 56 называется в веб-библиотеке (то же, что xl в Android) */
export type SteppeButtonSize = 'xl' | '2xl' | 'l' | 'm' | 's'

export interface SteppeButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'color'> {
  label?: string
  /** Вторая строка (Content=Text 2 lines, только XL) */
  subText?: string
  /** Иконка слева от текста (Text+icon) или одна иконка (Icon, если нет label) — имя из steppe/Icon */
  icon?: string
  color?: SteppeButtonColor
  priority?: SteppeButtonPriority
  size?: SteppeButtonSize
  loading?: boolean
  /** Растянуть на ширину контейнера (в Figma кнопки 328 = ширина экрана минус поля) */
  fill?: boolean
}

export function Button({
  label, subText, icon, color = 'blue', priority = 'primary', size = 'l',
  loading, fill, disabled, className = '', ...rest
}: SteppeButtonProps) {
  if (size === '2xl') size = 'xl'
  const iconOnly = !!icon && !label
  const iconSize = size === 's' ? 16 : size === 'm' ? 20 : 24
  const cls = [
    'st', 'st-btn', `st-btn--${size}`, `st-btn--${color}`, `st-btn--${priority}`,
    iconOnly && 'st-btn--icon', fill && 'st-btn--fill', loading && 'st-btn--loading', className,
  ].filter(Boolean).join(' ')
  return (
    <button className={cls} disabled={disabled || loading} {...rest}>
      {loading ? <span className="st-btn__spinner" aria-label="Загрузка" /> : (
        <>
          {icon && <Icon name={icon} size={iconSize} />}
          {label && (
            <span className="st-btn__text">
              <span className="st-btn__label">{label}</span>
              {subText && size === 'xl' && <span className="st-btn__sub">{subText}</span>}
            </span>
          )}
        </>
      )}
    </button>
  )
}
