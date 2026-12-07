// Steppe Tab — набор «Tab» (10eb9b0afe58b17a1a523c5e3eb4823707788aab), страница «Tab».
// Оси: Selected True|False, State Default|Hover|Pressed (реальное состояние). Свойства: Icon (16), Counter (Badge 2xs).
// Таб-«пилюля» высотой 36, r8; ряд табов — TabGroup (горизонтальный скролл, gap 8).
import type { ReactNode } from 'react'
import { Icon } from '../Icon'
import { Badge } from '../Badge'
import './styles.css'

export interface SteppeTabProps {
  label: ReactNode
  selected?: boolean
  icon?: string
  counter?: number | string
  onClick?: () => void
}

export function Tab({ label, selected, icon, counter, onClick }: SteppeTabProps) {
  return (
    <button type="button" className={`st st-pill${selected ? ' st-pill--on' : ''}`} aria-pressed={selected} onClick={onClick}>
      {icon && <Icon name={icon} size={16} />}
      <span>{label}</span>
      {counter != null && <Badge text={counter} />}
    </button>
  )
}

export interface SteppeTabGroupProps {
  tabs: (string | Omit<SteppeTabProps, 'selected' | 'onClick'>)[]
  value?: string
  onChange?: (label: string) => void
}

export function TabGroup({ tabs, value, onChange }: SteppeTabGroupProps) {
  return (
    <div className="st st-pills">
      {tabs.map((t) => {
        const p = typeof t === 'string' ? { label: t } : t
        const key = String(p.label)
        return <Tab key={key} {...p} selected={key === value} onClick={() => onChange?.(key)} />
      })}
    </div>
  )
}
