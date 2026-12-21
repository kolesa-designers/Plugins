// SearchBar — Figma: SearchBar (a9f093ee2ca21c9a8a66e7b26b210be935063266, панель 60/44, фон back/layer3)
// и InputSearch (58b6664f75f950ec81962abbe4f203c0c42e9898, поле 44/40, r12, element/fill-light).
// Compact: поле 40, панель 44 (padding 2/16). Active: обводка 1px action/primary + кнопка «Отмена»
// (Button Accent Tertiary S). Filled: справа reset-fill. Иконки colors/icon/light.
import { useState } from 'react'
import { Icon } from '../Icon'
import { Button } from '../Button'
import './styles.css'

export interface InputSearchProps {
  value?: string
  defaultValue?: string
  onChange?: (value: string) => void
  placeholder?: string
  compact?: boolean
  /** показать в состоянии Active, как в макете */
  forceActive?: boolean
  onFocusChange?: (focused: boolean) => void
  autoFocus?: boolean
}

export function InputSearch({
  value, defaultValue = '', onChange, placeholder = 'Поиск', compact = false, forceActive = false, onFocusChange, autoFocus,
}: InputSearchProps) {
  const [inner, setInner] = useState(defaultValue)
  const [focused, setFocused] = useState(false)
  const val = value ?? inner
  const active = focused || forceActive
  const set = (v: string) => { if (value === undefined) setInner(v); onChange?.(v) }
  const focus = (f: boolean) => { setFocused(f); onFocusChange?.(f) }
  return (
    <label className={`kds-isearch${compact ? ' kds-isearch--compact' : ''}${active ? ' kds-isearch--active' : ''}`}>
      <Icon name="search" size={24} color="var(--colors-icon-light)" />
      <input className="kds-isearch__control" value={val} placeholder={placeholder} autoFocus={autoFocus}
        onChange={(e) => set(e.target.value)} onFocus={() => focus(true)} onBlur={() => focus(false)} />
      {val ? (
        <button type="button" className="kds-isearch__clear" aria-label="Очистить" onMouseDown={(e) => { e.preventDefault(); set('') }}>
          <Icon name="reset-fill" size={24} color="var(--colors-icon-light)" />
        </button>
      ) : null}
    </label>
  )
}

export interface SearchBarProps extends InputSearchProps {
  cancelLabel?: string
  onCancel?: () => void
}

export function SearchBar({ cancelLabel = 'Отмена', onCancel, forceActive = false, onFocusChange, ...rest }: SearchBarProps) {
  const [focused, setFocused] = useState(false)
  const active = focused || forceActive
  return (
    <div className={`kds-searchbar${rest.compact ? ' kds-searchbar--compact' : ''}${active ? ' kds-searchbar--active' : ''}`}>
      <InputSearch {...rest} forceActive={forceActive} onFocusChange={(f) => { setFocused(f); onFocusChange?.(f) }} />
      {active ? <Button label={cancelLabel} variant="accent" priority="tertiary" size="s" className="kds-searchbar__cancel" onMouseDown={(e) => e.preventDefault()} onClick={onCancel} /> : null}
    </div>
  )
}
export default SearchBar
