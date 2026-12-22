// Steppe Search field — набор «Search field» (27169c8bcf7685911faa6319fddf2631115f5c59).
// Оси Figma: State Default|Focus, Filled True|False. Фокус и заполненность — реальные состояния input.
// Веб «Search» (4a0322a1e53ffc4d237525a15cfddde9b479d4c8, страница «✍️ Search»): поле bg/surface/3, при наведении
// neutral/container-hover (web.css), справа кнопка L Primary (buttonText). Dropdown=True — подсказки под полем
// при фокусе: «Search result» = «Recent search» (Table cell L, иконка clock) + «Recommend search» (иконка search),
// до 10 строк каждая, отступ 8, скругление 8, тень 0 2 10 /10%.
import { useState } from 'react'
import { Icon } from '../Icon'
import { Button } from '../Button'
import { TableCell } from '../TableCell'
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
  /** Веб: недавние запросы в подсказках (иконка clock) */
  recent?: string[]
  /** Веб: рекомендованные запросы в подсказках (иконка search) */
  recommend?: string[]
  /** Выбрали подсказку */
  onSelect?: (value: string) => void
  /** Веб: текст кнопки справа от поля (Button L Primary); по Enter и клику — onSearch */
  buttonText?: string
  onSearch?: (value: string) => void
  /** Подсказки открыты сразу (для витрины и статичных экранов) */
  defaultOpen?: boolean
}

export function SearchField({
  placeholder = 'Поиск', value, defaultValue = '', onChange, onFocus, noPadding, autoFocus,
  recent = [], recommend = [], onSelect, buttonText, onSearch, defaultOpen,
}: SteppeSearchFieldProps) {
  const [inner, setInner] = useState(defaultValue)
  const [open, setOpen] = useState(!!defaultOpen)
  const v = value ?? inner
  const set = (s: string) => { setInner(s); onChange?.(s) }
  const pick = (s: string) => { set(s); setOpen(false); onSelect?.(s) }
  const hasSuggest = recent.length > 0 || recommend.length > 0
  const rows = [...recent.slice(0, 10).map((t) => ({ t, icon: 'clock' })), ...recommend.slice(0, 10).map((t) => ({ t, icon: 'search' }))]
  return (
    <div className={`st st-search${noPadding ? ' st-search--flush' : ''}${buttonText ? ' st-search--button' : ''}`}>
      <div className="st-search__main">
        <label className="st-search__box">
          <Icon name="search" size={24} color="var(--st-fg-muted)" />
          <input className="st-search__input" placeholder={placeholder} value={v} autoFocus={autoFocus}
            onChange={(e) => set(e.target.value)}
            onFocus={() => { setOpen(true); onFocus?.() }}
            onBlur={() => setOpen(false)}
            onKeyDown={(e) => { if (e.key === 'Enter') { setOpen(false); onSearch?.(v) } if (e.key === 'Escape') setOpen(false) }} />
          {v && (
            <button type="button" className="st-search__clear" aria-label="Очистить"
              onMouseDown={(e) => e.preventDefault()} onClick={() => set('')}>
              <Icon name="reset-fill" size={20} color="var(--st-fg-muted)" />
            </button>
          )}
        </label>
        {open && hasSuggest && (
          <div className="st-search__suggest" role="listbox" onMouseDown={(e) => e.preventDefault()}>
            {rows.map((r, i) => (
              <TableCell key={i} size="l" left={<Icon name={r.icon} size={24} color="var(--st-fg-muted)" />} title={r.t} bottomSeparator={false} onClick={() => pick(r.t)} />
            ))}
          </div>
        )}
      </div>
      {buttonText && <Button size="l" label={buttonText} onClick={() => onSearch?.(v)} />}
    </div>
  )
}
