// Steppe Search field — набор «Search field» (27169c8bcf7685911faa6319fddf2631115f5c59).
// Оси Figma: State Default|Focus, Filled True|False. Фокус и заполненность — реальные состояния input.
import { useState } from 'react'
import { Icon } from '../Icon'
import './styles.css'

export interface SteppeSearchFieldProps {
  placeholder?: string
  value?: string
  defaultValue?: string
  onChange?: (value: string) => void
  onFocus?: () => void
  /** Без боковых полей 16 px (в Figma поля входят в компонент) */
  noPadding?: boolean
  autoFocus?: boolean
}

export function SearchField({ placeholder = 'Поиск', value, defaultValue = '', onChange, onFocus, noPadding, autoFocus }: SteppeSearchFieldProps) {
  const [inner, setInner] = useState(defaultValue)
  const v = value ?? inner
  const set = (s: string) => { setInner(s); onChange?.(s) }
  return (
    <div className={`st st-search${noPadding ? ' st-search--flush' : ''}`}>
      <label className="st-search__box">
        <Icon name="search" size={24} color="var(--st-fg-muted)" />
        <input className="st-search__input" placeholder={placeholder} value={v} autoFocus={autoFocus}
          onChange={(e) => set(e.target.value)} onFocus={onFocus} />
        {v && (
          <button type="button" className="st-search__clear" aria-label="Очистить" onClick={() => set('')}>
            <Icon name="reset-fill" size={20} color="var(--st-fg-muted)" />
          </button>
        )}
      </label>
    </div>
  )
}
