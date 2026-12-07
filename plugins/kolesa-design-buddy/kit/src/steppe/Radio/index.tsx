// Steppe Radio button — наборы «Radiobutton» (a1b94d0a805b1d26eae7adb39cfdecde4a2d6f68, Text True|False)
// и «Radibutton-states» (5d3a4741a335079aa6c662907e3e4762ed2ba376), страница «✅ Radio button».
// Оси: Selected, State Default|Pressed|disabled (Pressed — нажатие), Checkmark (вариант с галкой вместо точки).
import type { ReactNode } from 'react'
import './styles.css'

export interface SteppeRadioProps {
  selected?: boolean
  onSelect?: () => void
  disabled?: boolean
  /** Checkmark=True: выбранный — синий круг с галкой */
  checkmark?: boolean
  label?: ReactNode
  name?: string
}

export function Radio({ selected = false, onSelect, disabled, checkmark, label, name }: SteppeRadioProps) {
  return (
    <label className={`st st-radio${selected ? ' st-radio--on' : ''}${checkmark ? ' st-radio--check' : ''}${disabled ? ' st-radio--disabled' : ''}`}>
      <input type="radio" name={name} checked={selected} disabled={disabled} onChange={() => onSelect?.()} />
      <span className="st-radio__c">
        {checkmark && selected && (
          <svg width="11" height="8" viewBox="0 0 11 8" fill="none" aria-hidden><path d="M1 4l3 3 6-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
        )}
      </span>
      {label != null && <span className="st-radio__text">{label}</span>}
    </label>
  )
}

export interface SteppeRadioGroupProps {
  options: string[]
  value?: string
  onChange?: (v: string) => void
  checkmark?: boolean
  gap?: number
}

export function RadioGroup({ options, value, onChange, checkmark, gap = 16 }: SteppeRadioGroupProps) {
  return (
    <div className="st" style={{ display: 'flex', flexDirection: 'column', gap }}>
      {options.map((o) => <Radio key={o} label={o} selected={o === value} checkmark={checkmark} onSelect={() => onChange?.(o)} />)}
    </div>
  )
}
