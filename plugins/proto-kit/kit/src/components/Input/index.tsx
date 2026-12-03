// Input — Figma: Input (ed4a8135a55bbc45b57dc56c2ddc69f515ee0912), 64 варианта.
// Size M 56 / S 48; состояния Default / Active (фокус) / Error / Disabled;
// подпись «плавает» над значением; маски; единица измерения; иконки; подсказка.
import { useId, useState, type ReactNode } from 'react'
import { Icon } from '../Icon'
import './styles.css'

export type InputMask = 'default' | 'card' | 'iin' | 'account' | 'date' | 'phone' | 'number'

export interface InputProps {
  label?: string
  value?: string
  defaultValue?: string
  onChange?: (value: string) => void
  placeholder?: string
  size?: 'm' | 's'
  required?: boolean
  hint?: string
  /** текст ошибки; включает State=Error */
  error?: string | boolean
  disabled?: boolean
  mask?: InputMask
  unit?: string
  leftIcon?: string | ReactNode
  rightIcon?: string | ReactNode
  badge?: ReactNode
  /** показать в состоянии Active (как в макете), без реального фокуса */
  forceActive?: boolean
}

const maskHint: Record<InputMask, string> = {
  default: '', card: '0000 0000 0000 0000', iin: '0000 0000 0000', account: 'KZ00 0000 0000 0000 0000',
  date: 'ДД.ММ.ГГГГ', phone: '+7 (000) 000-00-00', number: '0',
}

function applyMask(raw: string, mask: InputMask) {
  const d = raw.replace(/\D/g, '')
  switch (mask) {
    case 'card': return d.slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 ')
    case 'iin': return d.slice(0, 12).replace(/(\d{4})(?=\d)/g, '$1 ')
    case 'date': return [d.slice(0, 2), d.slice(2, 4), d.slice(4, 8)].filter(Boolean).join('.')
    case 'number': return d ? Number(d).toLocaleString('ru-RU').replace(/\s/g, ' ') : ''
    case 'phone': {
      const p = (raw.trim().startsWith('+7') || (d.length > 10 && d[0] === '7') ? d.slice(1) : d).slice(0, 10)
      if (!p) return ''
      let s = '+7 (' + p.slice(0, 3)
      if (p.length > 3) s += ') ' + p.slice(3, 6)
      if (p.length > 6) s += '-' + p.slice(6, 8)
      if (p.length > 8) s += '-' + p.slice(8, 10)
      return s
    }
    case 'account': return raw.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 20).replace(/(.{4})(?=.)/g, '$1 ')
    default: return raw
  }
}

const iconNode = (i?: string | ReactNode) => (typeof i === 'string' ? <Icon name={i} size={24} color="var(--colors-icon-main)" /> : i)

export function Input({
  label, value, defaultValue = '', onChange, placeholder, size = 'm', required = false, hint, error, disabled = false,
  mask = 'default', unit, leftIcon, rightIcon, badge, forceActive = false,
}: InputProps) {
  const id = useId()
  const [inner, setInner] = useState(() => applyMask(defaultValue, mask))
  const [focused, setFocused] = useState(false)
  const val = value !== undefined ? applyMask(value, mask) : inner
  const active = (focused || forceActive) && !disabled
  const isError = !!error && !disabled
  const filled = val.length > 0
  const floating = !!label && (filled || active)
  const showClear = active && filled && !rightIcon && !badge
  const set = (v: string) => { const m = applyMask(v, mask); if (value === undefined) setInner(m); onChange?.(m) }
  const state = disabled ? 'disabled' : isError ? 'error' : active ? 'active' : 'default'
  const hintText = typeof error === 'string' && !disabled ? error : hint

  return (
    <div className={`kds-input kds-input--${size} kds-input--${state}`}>
      <label className="kds-input__field" htmlFor={id}>
        {leftIcon ? iconNode(leftIcon) : null}
        <span className="kds-input__content">
          {label ? (
            <span className={`kds-input__label${floating ? ' kds-input__label--floating' : ''}`}>
              {required && !disabled ? <span className="kds-input__req">*</span> : null}
              {label}
            </span>
          ) : null}
          <span className={`kds-input__valuerow${label && !floating ? ' kds-input__valuerow--hidden' : ''}`}>
            <input
              id={id}
              className="kds-input__control"
              value={val}
              disabled={disabled}
              placeholder={placeholder ?? (maskHint[mask] || undefined)}
              inputMode={mask === 'default' || mask === 'account' ? 'text' : mask === 'phone' ? 'tel' : 'numeric'}
              onChange={(e) => set(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
            />
            {unit && (filled || active) ? <span className="kds-input__unit">{unit}</span> : null}
          </span>
        </span>
        {badge}
        {rightIcon ? iconNode(rightIcon) : null}
        {showClear ? (
          <button type="button" className="kds-input__clear" onMouseDown={(e) => { e.preventDefault(); set('') }} aria-label="Очистить">
            <Icon name="reset-fill" size={24} color="var(--colors-icon-accent)" />
          </button>
        ) : null}
        {active || isError ? <span className="kds-input__line" /> : null}
      </label>
      {hintText ? <div className="kds-input__hint">{hintText}</div> : null}
    </div>
  )
}
export default Input
