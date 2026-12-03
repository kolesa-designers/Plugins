// Steppe Navigation bar (Android) — набор «Navigation bar» (c7c580f364a041f2bab23cf07a2d3c0e6d3e4a93).
// Оси Figma: Type Logo|Text; Subtitle; Right None|Filter|Filter+sort|Link|Icons|Settings (avtoelon)|Search (avtoelon);
// Page navigation None|Back|Close|Close on right; Separator, Verified, Search, Dropdown (avtoelon), Icon 1–3.
// В мастер входит Status bar (24 px) — по умолчанию рисуем его тоже (statusBar={false}, чтобы убрать).
import type { ReactNode } from 'react'
import { Icon } from '../Icon'
import { StatusBar } from '../StatusBar'
import { SearchField } from '../SearchField'
import './styles.css'

export interface SteppeNavAction { icon: string; label?: string; onClick?: () => void }

export interface SteppeNavigationBarProps {
  title?: ReactNode
  subtitle?: ReactNode
  /** Type=Logo: логотип продукта вместо заголовка */
  logo?: 'kolesa' | 'krisha' | 'avtoelon'
  navigation?: 'none' | 'back' | 'close' | 'close-right'
  onNavigation?: () => void
  /** Right: icons (до 3), link (текст), filter / filter-sort, свой узел */
  right?: SteppeNavAction[] | { link: string; onClick?: () => void } | 'filter' | 'filter-sort' | ReactNode
  verified?: boolean
  /** Строка поиска под шапкой (Search=true) */
  search?: boolean | string
  separator?: boolean
  statusBar?: boolean
}

const logos = { kolesa: 'kolesa.kz', krisha: 'krisha.kz', avtoelon: 'avtoelon.uz' }

function ActionIcon({ icon, label, onClick }: SteppeNavAction) {
  return (
    <button type="button" className="st-nav__action" aria-label={label ?? icon} onClick={onClick}>
      <Icon name={icon} size={24} />
    </button>
  )
}

export function NavigationBar({
  title, subtitle, logo, navigation = 'back', onNavigation, right, verified, search,
  separator = true, statusBar = true,
}: SteppeNavigationBarProps) {
  let rightNode: ReactNode = null
  if (Array.isArray(right)) rightNode = right.slice(0, 3).map((a, i) => <ActionIcon key={i} {...a} />)
  else if (right === 'filter') rightNode = <ActionIcon icon="filter-horizontal" label="Фильтр" />
  else if (right === 'filter-sort') rightNode = <><ActionIcon icon="sort" label="Сортировка" /><ActionIcon icon="filter-horizontal" label="Фильтр" /></>
  else if (right && typeof right === 'object' && 'link' in (right as object)) {
    const r = right as { link: string; onClick?: () => void }
    rightNode = <button type="button" className="st-nav__link" onClick={r.onClick}>{r.link}</button>
  } else rightNode = right as ReactNode
  if (navigation === 'close-right') rightNode = <>{rightNode}<ActionIcon icon="close" label="Закрыть" onClick={onNavigation} /></>

  return (
    <div className={`st st-nav${separator ? ' st-nav--sep' : ''}`}>
      {statusBar && <StatusBar />}
      <div className="st-nav__bar">
        <div className="st-nav__left">
          {(navigation === 'back' || navigation === 'close') && (
            <ActionIcon icon={navigation === 'back' ? 'arrow-left' : 'close'} label={navigation === 'back' ? 'Назад' : 'Закрыть'} onClick={onNavigation} />
          )}
          <div className={`st-nav__text${navigation === 'none' || navigation === 'close-right' ? ' st-nav__text--pad' : ''}`}>
            {logo ? <span className="st-nav__logo">{logos[logo]}</span> : (
              <>
                <span className="st-nav__title">
                  <span className="st-nav__title-text">{title}</span>
                  {verified && <Icon name="verified-fill" size={20} color="var(--st-accent-default)" />}
                </span>
                {subtitle && <span className="st-nav__subtitle">{subtitle}</span>}
              </>
            )}
          </div>
        </div>
        {rightNode && <div className="st-nav__right">{rightNode}</div>}
      </div>
      {search && <div className="st-nav__search"><SearchField placeholder={typeof search === 'string' ? search : undefined} /></div>}
    </div>
  )
}
