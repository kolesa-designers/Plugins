// Select — Figma: Select (2fd7bb02887dc4209c81811ea60625ce4810d09f), 32 варианта; строка списка — SelectRow
// (2e65b810eda3bf40e991d47ac6f11b93c737beba). Size M 56 / S 48, r12, colors/element/fill-light.
// Пусто: подпись 16/20 text/additional + chevron-down. Выбрано: подпись 12/16 сверху, значение 16/20 text/main,
// справа reset-fill (сброс). Active / Error — линия 2px снизу (action/primary / warning/validation).
// Platform App|Web отличаются только отступом между контентом и иконкой — в прототипе не различаем.
import { useState } from 'react'
import { Icon } from '../Icon'
import './styles.css'

export interface SelectProps {
  label?: string
  value?: string
  /** варианты — по клику открывается список (в продукте обычно BottomSheet с SelectRow) */
  options?: string[]
  onChange?: (value: string) => void
  onClick?: () => void
  size?: 'm' | 's'
  required?: boolean
  hint?: string
  error?: string | boolean
  disabled?: boolean
  /** показать в состоянии Active, как в макете */
  forceActive?: boolean
}

export function Select({
  label = 'Label', value, options, onChange, onClick, size = 'm', required = false, hint, error, disabled = false, forceActive = false,
}: SelectProps) {
  const [inner, setInner] = useState<string | undefined>(undefined)
  const [open, setOpen] = useState(false)
  const val = value ?? inner
  const filled = !!val
  const isError = !!error && !disabled
  const active = (open || forceActive) && !disabled
  const state = disabled ? 'disabled' : isError ? 'error' : active ? 'active' : 'default'
  const pick = (v: string) => { if (value === undefined) setInner(v); onChange?.(v); setOpen(false) }
  const hintText = typeof error === 'string' && !disabled ? error : hint
  return (
    <div className={`kds-select kds-select--${size} kds-select--${state}`}>
      <div className="kds-select__field" role="button" tabIndex={disabled ? -1 : 0}
        onClick={() => { if (disabled) return; onClick?.(); if (options) setOpen(!open) }}>
        {filled ? (
          <span className="kds-select__content">
            <span className="kds-select__sub">{required && !disabled ? <span className="kds-select__req">*</span> : null}{label}</span>
            <span className="kds-select__value">{val}</span>
          </span>
        ) : (
          <span className="kds-select__label">{required && !disabled ? <span className="kds-select__req">*</span> : null}{label}</span>
        )}
        {filled && !disabled ? (
          <button type="button" className="kds-select__icon" aria-label="Сбросить"
            onClick={(e) => { e.stopPropagation(); if (value === undefined) setInner(undefined); onChange?.('') }}>
            <Icon name="reset-fill" size={24} color="var(--colors-icon-light)" />
          </button>
        ) : (
          <Icon name="chevron-down" size={24} color="var(--colors-icon-light)" />
        )}
        {active || isError ? <span className="kds-select__line" /> : null}
      </div>
      {hintText ? <div className="kds-select__hint">{hintText}</div> : null}
      {open && options ? (
        <div className="kds-select__menu">
          {options.map((o) => (
            <button type="button" key={o} className="kds-select__row" onClick={() => pick(o)}>
              <span>{o}</span>
              {o === val ? <Icon name="checkmark" size={24} color="var(--colors-action-primary)" /> : null}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}
export default Select
