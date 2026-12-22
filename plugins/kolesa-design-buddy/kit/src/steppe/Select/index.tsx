// Steppe Select и Dropdown — только веб-библиотека «Steppe UI – Web – desktop library», страница «🧑‍💻 Select».
// Select (c2ab0daf67b038b8a3bbb185fee95c36a9bcfc25), 60 вариантов. Оси: Type Single select|Multiselect,
// State Default|Hover|Focus|Disabled|Error|Typing, Filled, Searchable, Dropdown position Bottom|Top, Compact.
// Свойства: Label, Required, Supporting text. Hover/Focus/Typing/Filled — реальное состояние, не пропсы.
// Поле: 44, скругление 8, обводка stroke/neutral-soft → accent/default при наведении и открытом списке, error/default
// при ошибке. Мультиселект: Compact=True — выбранное через запятую; Compact=False — Chips group (чипсы S с крестиком).
// Dropdown (969649451e261e0624e8d215930854373f7674c5): строки — Table cell L (Only title | Title + subtitle,
// справа Checkbox в мультиселекте), разделитель сверху со второй строки; State Loading (Loading S) | Empty
// («Ничего не найдено»). Отступ от поля 4, скругление 8, тень 0 2 10 /10%. До 10 строк, дальше — прокрутка.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Icon } from '../Icon'
import { Chip } from '../Chips'
import { Loading } from '../Loading'
import { ResetButton } from '../ResetButton'
import { TableCell } from '../TableCell'
import './styles.css'

export interface SteppeSelectOption {
  value: string
  label: string
  subtitle?: string
  disabled?: boolean
}

type Opt = SteppeSelectOption | string
const norm = (o: Opt): SteppeSelectOption => (typeof o === 'string' ? { value: o, label: o } : o)

export interface SteppeDropdownProps {
  options: Opt[]
  /** Выбранные значения (для галочек в мультиселекте) */
  selected?: string[]
  multiple?: boolean
  /** State=Loading */
  loading?: boolean
  /** Текст State=Empty, когда options пуст */
  emptyText?: ReactNode
  /** Сколько строк видно без прокрутки (по Figma — до 10) */
  maxItems?: number
  onSelect?: (value: string) => void
}

export function Dropdown({ options, selected = [], multiple, loading, emptyText = 'Ничего не найдено', maxItems = 10, onSelect }: SteppeDropdownProps) {
  const list = options.map(norm)
  if (loading) return <div className="st st-dropdown st-dropdown--state"><Loading size="s" color="var(--st-fg-disabled)" /></div>
  if (!list.length) return <div className="st st-dropdown st-dropdown--state"><span className="st-dropdown__empty">{emptyText}</span></div>
  return (
    <div className="st st-dropdown" role="listbox" aria-multiselectable={multiple || undefined} style={{ maxHeight: maxItems * 58 }}>
      {list.map((o, i) => {
        const on = selected.includes(o.value)
        return (
          <div key={o.value} role="option" aria-selected={on} aria-disabled={o.disabled || undefined}
            className={`st-dropdown__item${o.disabled ? ' is-disabled' : ''}`}
            onMouseDown={(e) => e.preventDefault()}>
            <TableCell size="l" title={o.label} subtitle={o.subtitle} topSeparator={i > 0} bottomSeparator={false}
              right={multiple ? 'checkbox' : 'none'} checked={on}
              onClick={o.disabled ? undefined : () => onSelect?.(o.value)} />
          </div>
        )
      })}
    </div>
  )
}

export interface SteppeSelectProps {
  options: Opt[]
  /** Single select: строка; Multiselect: массив */
  value?: string | string[]
  defaultValue?: string | string[]
  onChange?: (value: any) => void
  /** Type=Multiselect */
  multiple?: boolean
  /** Searchable=True: в открытом поле можно печатать и фильтровать список */
  searchable?: boolean
  /** Compact (только мультиселект): true — выбранное через запятую, false — чипсами. По умолчанию true */
  compact?: boolean
  label?: ReactNode
  required?: boolean
  placeholder?: string
  supportingText?: ReactNode
  /** Текст ошибки → State=Error */
  error?: ReactNode
  disabled?: boolean
  /** Dropdown position */
  position?: 'bottom' | 'top'
  /** Dropdown State=Loading */
  loading?: boolean
  emptyText?: ReactNode
  /** Открыт сразу (для витрины и статичных экранов) */
  defaultOpen?: boolean
}

export function Select({
  options, value, defaultValue, onChange, multiple, searchable, compact = true, label, required,
  placeholder = 'Placeholder', supportingText, error, disabled, position = 'bottom', loading, emptyText, defaultOpen,
}: SteppeSelectProps) {
  const list = options.map(norm)
  const [inner, setInner] = useState<string[]>(() => toArr(defaultValue))
  const sel = value !== undefined ? toArr(value) : inner
  const [open, setOpen] = useState(!!defaultOpen && !disabled)
  const [query, setQuery] = useState('')
  const root = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!open) return
    const close = (e: MouseEvent) => { if (!root.current?.contains(e.target as Node)) { setOpen(false); setQuery('') } }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [open])

  const commit = (next: string[]) => { setInner(next); onChange?.(multiple ? next : (next[0] ?? '')) }
  const pick = (v: string) => {
    if (multiple) { commit(sel.includes(v) ? sel.filter((x) => x !== v) : [...sel, v]); setQuery('') }
    else { commit([v]); setOpen(false); setQuery('') }
  }
  const toggle = () => {
    if (disabled) return
    setOpen((o) => !o)
    if (!open && searchable) setTimeout(() => input.current?.focus(), 0)
  }

  const labels = sel.map((v) => list.find((o) => o.value === v)?.label ?? v)
  const shown = searchable && query ? list.filter((o) => o.label.toLowerCase().includes(query.toLowerCase())) : list
  const chips = multiple && !compact && sel.length > 0
  const typing = open && searchable
  const bottomText = error || supportingText

  const dropdown = open && (
    <div className={`st-select__drop st-select__drop--${position}`}>
      <Dropdown options={shown} selected={sel} multiple={multiple} loading={loading} emptyText={emptyText} onSelect={pick} />
    </div>
  )

  return (
    <div ref={root} className={`st st-select${open ? ' is-open' : ''}${error ? ' st-select--error' : ''}${disabled ? ' st-select--disabled' : ''}`}>
      {label != null && (
        <div className="st-select__label">{label}{required && <span className="st-select__req">*</span>}</div>
      )}
      <div className="st-select__anchor">
        {position === 'top' && dropdown}
        <div className={`st-select__box${chips ? ' st-select__box--chips' : ''}`} role="combobox" aria-expanded={open}
          aria-disabled={disabled || undefined} tabIndex={disabled || typing ? -1 : 0} onClick={toggle}
          onKeyDown={(e) => {
            if (e.key === 'Escape') { setOpen(false); setQuery('') }
            // пробел и Enter внутри поля поиска и на чипсах — их собственные, список не трогают
            if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); toggle() }
          }}>
          <div className="st-select__value">
            {chips && (
              <div className="st-select__chips">
                {sel.map((v, i) => (
                  <Chip key={v} label={labels[i]} size="s" selected rightIcon disabled={disabled}
                    onClick={() => undefined} onReset={() => commit(sel.filter((x) => x !== v))} />
                ))}
                {typing && <input ref={input} className="st-select__input st-select__input--inline" value={query}
                  onChange={(e) => setQuery(e.target.value)} onClick={(e) => e.stopPropagation()} />}
              </div>
            )}
            {!chips && (typing
              ? <input ref={input} className="st-select__input" value={query} placeholder={labels.join(', ') || placeholder}
                  onChange={(e) => setQuery(e.target.value)} onClick={(e) => e.stopPropagation()} />
              : <span className={`st-select__text${sel.length ? '' : ' is-placeholder'}`}>{labels.join(', ') || placeholder}</span>)}
          </div>
          {open && !multiple && sel.length > 0 && !disabled && (
            <ResetButton onMouseDown={(e) => e.preventDefault()} onClick={(e) => { e.stopPropagation(); commit([]); setQuery('') }} />
          )}
          <Icon name={open ? 'chevron-up' : 'chevron-down'} size={24} color={disabled ? 'var(--st-fg-disabled)' : 'var(--st-fg-muted)'} />
        </div>
        {position === 'bottom' && dropdown}
      </div>
      {bottomText && <div className="st-select__support">{bottomText}</div>}
    </div>
  )
}

function toArr(v?: string | string[]): string[] {
  if (v == null || v === '') return []
  return Array.isArray(v) ? v : [v]
}
