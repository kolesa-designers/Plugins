// Steppe Input — набор «Input» (10684ded3f0471b1b61a913d0e73c420a11641d8), страница «🧑‍💻 Input», 34 варианта.
// Оси: Type One line input|Text area|2 in 1, State Default|Focused|Disabled|Error|Focused left|Focused right,
// Filled, Left icon. Свойства: Label text, Required, Placeholder, Input text, Supporting text, Error text,
// Top/Bottom counter + Counter value, Top/Bottom content. Focused/Filled — реальное состояние поля, не пропсы.
// Фокус + заполнено → справа Reset button (очистить). Error → справа alert-fill и красный текст ошибки.
import { useState, type ReactNode } from 'react'
import { Icon } from '../Icon'
import { ResetButton } from '../ResetButton'
import './styles.css'

interface FieldProps {
  value?: string
  defaultValue?: string
  onChange?: (v: string) => void
  placeholder?: string
}

export interface SteppeInputProps extends FieldProps {
  type?: 'line' | 'textarea'
  label?: ReactNode
  required?: boolean
  supportingText?: ReactNode
  /** Текст ошибки → State=Error */
  error?: ReactNode
  disabled?: boolean
  /** Иконка слева (One line), напр. "search" */
  leftIcon?: string
  /** Counter value, напр. "12/300"; место — сверху справа или снизу справа */
  counter?: string
  counterPosition?: 'top' | 'bottom'
  rows?: number
  inputMode?: 'text' | 'numeric' | 'tel' | 'email' | 'search'
}

function useField({ value, defaultValue = '', onChange }: FieldProps) {
  const [inner, setInner] = useState(defaultValue)
  const v = value ?? inner
  return [v, (n: string) => { setInner(n); onChange?.(n) }] as const
}

function Shell({ label, required, counter, counterPosition = 'bottom', supportingText, error, disabled, children }: {
  label?: ReactNode; required?: boolean; counter?: string; counterPosition?: 'top' | 'bottom'
  supportingText?: ReactNode; error?: ReactNode; disabled?: boolean; children: ReactNode
}) {
  const bottomText = error || supportingText
  return (
    <div className={`st st-input${error ? ' st-input--error' : ''}${disabled ? ' st-input--disabled' : ''}`}>
      {(label != null || (counter && counterPosition === 'top')) && (
        <div className="st-input__top">
          <span className="st-input__label">{label}{required && <span className="st-input__req">*</span>}</span>
          {counter && counterPosition === 'top' && <span className="st-input__counter">{counter}</span>}
        </div>
      )}
      {children}
      {(bottomText || (counter && counterPosition === 'bottom')) && (
        <div className="st-input__bottom">
          <span className="st-input__support">{bottomText}</span>
          {counter && counterPosition === 'bottom' && <span className="st-input__counter">{counter}</span>}
        </div>
      )}
    </div>
  )
}

export function Input(props: SteppeInputProps) {
  const { type = 'line', placeholder = 'Placeholder', disabled, error, leftIcon, rows = 3, inputMode } = props
  const [v, set] = useField(props)
  const [focus, setFocus] = useState(false)
  const common = {
    value: v, placeholder, disabled,
    onChange: (e: { target: { value: string } }) => set(e.target.value),
    onFocus: () => setFocus(true), onBlur: () => setTimeout(() => setFocus(false), 120),
  }
  return (
    <Shell {...props}>
      <div className={`st-input__box st-input__box--${type}${focus ? ' st-input__box--focus' : ''}`}>
        {leftIcon && type === 'line' && <Icon name={leftIcon} color="var(--st-fg-muted)" />}
        {type === 'textarea'
          ? <textarea className="st-input__field" rows={rows} {...common} />
          : <input className="st-input__field" inputMode={inputMode} {...common} />}
        {type === 'line' && error && !focus && <Icon name="alert-fill" color="var(--st-error-default)" />}
        {type === 'line' && focus && v && !disabled && <ResetButton onMouseDown={(e) => e.preventDefault()} onClick={() => set('')} />}
      </div>
    </Shell>
  )
}

export interface SteppeInputRangeProps extends Omit<SteppeInputProps, 'type' | 'value' | 'defaultValue' | 'onChange' | 'placeholder' | 'leftIcon'> {
  /** Type=2 in 1: два поля в одной рамке (от — до) */
  from?: FieldProps
  to?: FieldProps
}

export function InputRange(props: SteppeInputRangeProps) {
  const { disabled, error, inputMode = 'numeric' } = props
  const a = useField(props.from ?? {})
  const b = useField(props.to ?? {})
  const [focus, setFocus] = useState<'l' | 'r' | null>(null)
  const half = (side: 'l' | 'r', [v, set]: readonly [string, (n: string) => void], ph: string) => (
    <div className={`st-input__half${focus === side ? ' st-input__half--focus' : ''}`}>
      <input className="st-input__field" value={v} placeholder={ph} disabled={disabled} inputMode={inputMode}
        onChange={(e) => set(e.target.value)} onFocus={() => setFocus(side)} onBlur={() => setTimeout(() => setFocus((f) => (f === side ? null : f)), 120)} />
      {focus === side && v && !disabled && <ResetButton onMouseDown={(e) => e.preventDefault()} onClick={() => set('')} />}
    </div>
  )
  return (
    <Shell {...props}>
      <div className={`st-input__box st-input__box--double${focus ? ' st-input__box--focus' : ''}${error ? '' : ''}`}>
        {half('l', a, props.from?.placeholder ?? 'от')}
        <span className="st-input__sep" />
        {half('r', b, props.to?.placeholder ?? 'до')}
      </div>
    </Shell>
  )
}
