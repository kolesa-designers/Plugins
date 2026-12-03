// Button — Figma: Button (8fdf7f1731a66159c32698dd525f7cb51782ddd9), 520 вариантов.
// Variant × Priority × Size (L 56 / M 48 / S 36 / XS 28) × State.
// Hover/Pressed — настоящие состояния (:hover/:active), Loading — проп. Disabled в ДС нет.
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Icon } from '../Icon'
import './styles.css'

export type ButtonVariant = 'accent' | 'inverse' | 'green' | 'neutral' | 'red' | 'yellow' | 'plus'
export type ButtonPriority = 'primary' | 'secondary' | 'tertiary'

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  label?: string
  /** вторая строка, только size="l" и без иконки */
  subText?: string
  variant?: ButtonVariant
  priority?: ButtonPriority
  size?: 'l' | 'm' | 's' | 'xs'
  /** имя иконки из Icon или свой узел; слева от текста */
  icon?: string | ReactNode
  loading?: boolean
  /** растянуть по ширине контейнера (в ДС — через ButtonBar) */
  fill?: boolean
}

export function Button({
  label, subText, variant = 'accent', priority = 'primary', size = 'l', icon, loading = false, fill = false, className = '', ...rest
}: ButtonProps) {
  const iconSize = size === 'xs' ? 16 : 24
  const iconOnly = !label
  const iconNode = typeof icon === 'string' ? <Icon name={icon} size={iconSize} /> : icon
  const cls = [
    'kds-btn', `kds-btn--${size}`, `kds-btn--${variant}-${priority}`,
    iconOnly ? 'kds-btn--icon-only' : '', icon && !iconOnly ? 'kds-btn--with-icon' : '',
    fill ? 'kds-btn--fill' : '', loading ? 'kds-btn--loading' : '', className,
  ].filter(Boolean).join(' ')
  return (
    <button type="button" className={cls} aria-busy={loading || undefined} {...rest}>
      {loading ? (
        <span className="kds-btn__spinner" style={{ width: iconSize, height: iconSize }} />
      ) : (
        <>
          {icon ? iconNode : null}
          {label ? (
            <span className="kds-btn__text">
              <span className="kds-btn__label">{label}</span>
              {subText && size === 'l' && !icon ? <span className="kds-btn__sub">{subText}</span> : null}
            </span>
          ) : null}
        </>
      )}
    </button>
  )
}
export default Button
