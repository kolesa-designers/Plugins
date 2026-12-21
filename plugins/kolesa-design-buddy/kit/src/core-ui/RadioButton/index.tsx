// RadioButton — Figma: RadioButton (b99e81cdc3a9df8d34bf0d1b1e049ea7e253a7d9), 4 варианта.
// Active true/false × Disabled. 24×24, круг 20; вкл — обводка 5px colors/action/primary внутрь.
// Подпись — не часть компонента ДС, добавлена для удобства прототипа.
import './styles.css'

export interface RadioButtonProps {
  checked?: boolean
  onChange?: () => void
  disabled?: boolean
  label?: string
  name?: string
}

export function RadioButton({ checked = false, onChange, disabled = false, label }: RadioButtonProps) {
  return (
    <label className={`kds-radio${disabled ? ' kds-radio--disabled' : ''}`}>
      <button type="button" role="radio" aria-checked={checked} disabled={disabled}
        onClick={() => !disabled && !checked && onChange?.()}
        className={`kds-radio__dot${checked ? ' kds-radio__dot--on' : ''}`} />
      {label ? <span className="kds-radio__label">{label}</span> : null}
    </label>
  )
}

/** Группа радио: options + value. Удобная обёртка для прототипов. */
export function RadioGroup({ options, value, onChange, disabled }: {
  options: string[]; value?: string; onChange?: (v: string) => void; disabled?: boolean
}) {
  return (
    <div className="kds-radio-group" role="radiogroup">
      {options.map((o) => <RadioButton key={o} label={o} checked={o === value} disabled={disabled} onChange={() => onChange?.(o)} />)}
    </div>
  )
}
export default RadioButton
