// TabBar — Figma: TabBar (5298f36421eae23b48a8d08c997432454b380c39) + Assets/Tab
// (016ec55ca848a2f2d7604cee4c45b2dc4e04a640): 2–5 вкладок, State Default/Selected/Accent,
// подпись, счётчик. Высота 56 + разделитель сверху.
import { Icon } from '../Icon'
import { Counter } from '../Counter'
import './styles.css'

export interface TabItem {
  icon: string
  label?: string
  counter?: number
  /** центральная акцентная вкладка «Подать» (State=Accent) */
  accent?: boolean
}

export interface TabBarProps {
  items: TabItem[]
  active?: number
  onChange?: (index: number) => void
  sticky?: boolean
}

export function TabBar({ items, active = 0, onChange, sticky = false }: TabBarProps) {
  return (
    <nav className={`kds-tabbar${sticky ? ' kds-tabbar--sticky' : ''}`}>
      {items.slice(0, 5).map((t, i) => {
        const state = t.accent ? 'accent' : i === active ? 'selected' : 'default'
        return (
          <button key={i} type="button" className={`kds-tab kds-tab--${state}`} onClick={() => onChange?.(i)}>
            <span className="kds-tab__icon">
              <Icon name={t.accent ? 'add-circle-fill' : t.icon} size={t.accent ? 32 : 24} />
              {t.counter ? <span className="kds-tab__counter"><Counter value={t.counter} border="var(--colors-icon-inverse)" /></span> : null}
            </span>
            {t.label ? <span className="kds-tab__label">{t.label}</span> : null}
          </button>
        )
      })}
    </nav>
  )
}
export default TabBar
