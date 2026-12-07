// Steppe Bottom app bar — набор «Bottom app bar» (9b921581e2702694e55e194144a89006bda2ef2b)
// и вкладка «Tab base» (d633a0e14b2bc31527bdfb602c8c1b5947dfe50d), «.add tab» (5da37ad4…).
// Оси Figma: Product Kolesa.kz|Avtoelon|Krisha.kz; Selected Main page|Favorites|Messages|Profile.
// Tab base: Badge None|S|L.
import { Icon } from '../Icon'
import './styles.css'

export type SteppeTab = 'main' | 'favorites' | 'messages' | 'profile'

export interface SteppeBottomAppBarProps {
  product?: 'kolesa' | 'krisha' | 'avtoelon'
  selected?: SteppeTab
  /** Бейджи на вкладках: 'dot' (S) или число (L) */
  badges?: Partial<Record<SteppeTab, 'dot' | number>>
  onSelect?: (tab: SteppeTab) => void
  onAdd?: () => void
}

const productName = { kolesa: 'Kolesa.kz', krisha: 'Krisha.kz', avtoelon: 'Avtoelon' }
const tabs: { id: SteppeTab; icon: string; label?: string }[] = [
  { id: 'main', icon: 'home' },
  { id: 'favorites', icon: 'like', label: 'Избранное' },
  { id: 'messages', icon: 'message', label: 'Сообщения' },
  { id: 'profile', icon: 'profile', label: 'Кабинет' },
]

export function BottomAppBar({ product = 'kolesa', selected = 'main', badges = {}, onSelect, onAdd }: SteppeBottomAppBarProps) {
  const tab = (t: (typeof tabs)[number]) => {
    const on = t.id === selected
    const b = badges[t.id]
    return (
      <button key={t.id} type="button" className={`st-tab${on ? ' st-tab--on' : ''}`} onClick={() => onSelect?.(t.id)}>
        <span className="st-tab__icon">
          <Icon name={on ? `${t.icon}-fill` : t.icon} size={24} />
          {b === 'dot' && <span className="st-tab__dot" />}
          {typeof b === 'number' && <span className="st-tab__count">{b > 99 ? '99+' : b}</span>}
        </span>
        <span className="st-tab__label">{t.label ?? productName[product]}</span>
      </button>
    )
  }
  return (
    <nav className="st st-bab">
      {tab(tabs[0])}
      {tab(tabs[1])}
      <button type="button" className="st-tab st-tab--add" onClick={onAdd}>
        <Icon name="add-circle-fill" size={32} color="var(--st-accent-default)" />
        <span className="st-tab__label">Подать</span>
      </button>
      {tab(tabs[2])}
      {tab(tabs[3])}
    </nav>
  )
}
