// NavBar — Figma: NavBar (d2a5bbe4748425f3c6a4392243f99db5166cd287), 24 варианта,
// и NavBar_mobile_web (aa0d40dd8c883a78b2a72ebee272bb4efdc663ec) для platform="web".
// mode title|logo|none, inverse, левый слот (back/close), правый слот (иконки/действие/фильтр).
import type { ReactNode } from 'react'
import { Icon } from '../Icon'
import { Counter } from '../Counter'
import './styles.css'

export interface NavBarAction { icon: string; onClick?: () => void; label?: string }

export interface NavBarProps {
  platform?: 'ios' | 'android' | 'web'
  mode?: 'title' | 'logo' | 'none'
  title?: string
  description?: string
  inverse?: boolean
  /** web: синий или белый фон (NavBar_mobile_web Color) */
  webColor?: 'blue' | 'white'
  /** левый слот: 'back' | 'close' | свой узел; не задан — слота нет */
  left?: 'back' | 'close' | ReactNode
  onLeft?: () => void
  /** правый слот: до 4 иконок, текстовое действие или свой узел */
  right?: NavBarAction[] | { text: string; onClick?: () => void } | { filter: true; count?: number; onClick?: () => void } | ReactNode
  logo?: ReactNode
  divider?: boolean
}

function KolesaLogo({ inverse }: { inverse?: boolean }) {
  // упрощённый словесный знак; настоящий — компонент Logo (b6f909e0…)
  return <span className="kds-nav__logo" style={{ color: inverse ? '#fff' : 'var(--colors-action-primary)' }}>kolesa.kz</span>
}

export function NavBar({
  platform = 'ios', mode = 'title', title = '', description, inverse = false, webColor = 'blue',
  left, onLeft, right, logo, divider = false,
}: NavBarProps) {
  const cls = ['kds-nav', `kds-nav--${platform}`, inverse ? 'kds-nav--inverse' : '', platform === 'web' ? `kds-nav--web-${webColor}` : '', divider ? 'kds-nav--divider' : ''].filter(Boolean).join(' ')
  const leftNode = left === 'back' || left === 'close'
    ? <button type="button" className="kds-nav__left" onClick={onLeft} aria-label={left === 'back' ? 'Назад' : 'Закрыть'}><Icon name={left === 'back' ? 'chevron-left' : 'close'} /></button>
    : left ? <div className="kds-nav__left">{left}</div> : null

  let rightNode: ReactNode = null
  if (Array.isArray(right)) {
    rightNode = <div className="kds-nav__right">{right.map((a, i) => (
      <button key={i} type="button" className="kds-nav__icon" onClick={a.onClick} aria-label={a.label ?? a.icon}><Icon name={a.icon} /></button>
    ))}</div>
  } else if (right && typeof right === 'object' && 'text' in (right as object)) {
    const r = right as { text: string; onClick?: () => void }
    rightNode = <div className="kds-nav__right"><button type="button" className="kds-nav__action" onClick={r.onClick}>{r.text}</button></div>
  } else if (right && typeof right === 'object' && 'filter' in (right as object)) {
    const r = right as { count?: number; onClick?: () => void }
    rightNode = <div className="kds-nav__right"><button type="button" className="kds-nav__action kds-nav__filter" onClick={r.onClick}><Icon name="filter" size={24} />Фильтр{r.count ? <Counter value={r.count} border="transparent" /> : null}</button></div>
  } else if (right) {
    rightNode = <div className="kds-nav__right">{right as ReactNode}</div>
  }

  return (
    <header className={cls}>
      {leftNode}
      <div className={`kds-nav__content${leftNode ? '' : ' kds-nav__content--no-left'}`}>
        {mode === 'title' ? (
          <>
            <div className="kds-nav__title">{title}</div>
            {description ? <div className="kds-nav__desc">{description}</div> : null}
          </>
        ) : mode === 'logo' ? (logo ?? <KolesaLogo inverse={inverse || (platform === 'web' && webColor === 'blue')} />) : null}
      </div>
      {rightNode}
    </header>
  )
}
export default NavBar
