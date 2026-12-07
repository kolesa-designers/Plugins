// Steppe Table cell — набор «Table cell» (74811ca81c5abf80d0c7a729001a8c4d4a8b83ad).
// Оси Figma: Size S|L; Left None|Icon|Small image|Big image;
// Text Only title|Title + subtitle|Title + top subtitle;
// Right None|Arrow|Text|Action|Primary action|Check|Check+text|Reset|Error|Checkbox|Radio button|Toggle|Badge+arrow;
// Top separator, Bottom separator. Вложенные .Left/.Right/.Text/.Image — части этого компонента.
import type { ReactNode } from 'react'
import { Icon } from '../Icon'
import './styles.css'

export type SteppeTableCellRight =
  | 'none' | 'arrow' | 'text' | 'action' | 'primary-action' | 'check' | 'check-text'
  | 'reset' | 'error' | 'checkbox' | 'radio' | 'toggle' | 'badge-arrow'

export interface SteppeTableCellProps {
  title: ReactNode
  subtitle?: ReactNode
  /** Text=Title + top subtitle: подзаголовок над заголовком */
  subtitleTop?: boolean
  size?: 's' | 'l'
  /** Иконка 24 px (имя из steppe/Icon) */
  icon?: string
  /** Картинка слева: small 32 px, big 40 px */
  image?: string
  imageSize?: 'small' | 'big'
  /** Свой узел слева вместо иконки/картинки */
  left?: ReactNode
  right?: SteppeTableCellRight
  /** Текст справа для text / action / primary-action / check-text / reset / error */
  rightText?: ReactNode
  /** Состояние для check / checkbox / radio / toggle */
  checked?: boolean
  topSeparator?: boolean
  bottomSeparator?: boolean
  onClick?: () => void
  onRightClick?: () => void
}

export function TableCell({
  title, subtitle, subtitleTop, size = subtitle ? 'l' : 's', icon, image, imageSize = 'small', left,
  right = 'none', rightText, checked, topSeparator, bottomSeparator = true, onClick, onRightClick,
}: SteppeTableCellProps) {
  const leftNode = left ?? (icon ? <Icon name={icon} size={24} color="var(--st-fg-default)" />
    : image ? <img className={`st-cell__img st-cell__img--${imageSize}`} src={image} alt="" /> : null)
  const sub = subtitle && <span className="st-cell__sub">{subtitle}</span>
  return (
    <div className={`st st-cell st-cell--${size}${onClick ? ' st-cell--clickable' : ''}`} onClick={onClick}>
      {topSeparator && <span className="st-cell__sep st-cell__sep--top" />}
      {leftNode && <span className="st-cell__left">{leftNode}</span>}
      <span className="st-cell__text">
        {subtitleTop && sub}
        <span className="st-cell__title">{title}</span>
        {!subtitleTop && sub}
      </span>
      <RightPart kind={right} text={rightText} checked={checked} onClick={onRightClick} />
      {bottomSeparator && <span className="st-cell__sep st-cell__sep--bottom" />}
    </div>
  )
}

function RightPart({ kind, text, checked, onClick }: { kind: SteppeTableCellRight; text?: ReactNode; checked?: boolean; onClick?: () => void }) {
  if (kind === 'none') return null
  const chevron = <Icon name="chevron-right" size={20} color="var(--st-fg-muted)" />
  const t = (cls = '') => text != null && <span className={`st-cell__rtext ${cls}`}>{text}</span>
  let body: ReactNode = null
  switch (kind) {
    case 'arrow': body = chevron; break
    case 'text': body = t(); break
    case 'action': body = <>{t()}{chevron}</>; break
    case 'primary-action': body = <>{t('st-cell__rtext--accent')}<Icon name="chevron-right" size={20} color="var(--st-accent-default)" /></>; break
    case 'check': body = checked !== false ? <Icon name="checkmark" size={24} color="var(--st-accent-default)" /> : null; break
    case 'check-text': body = <>{t()}{checked !== false && <Icon name="checkmark" size={24} color="var(--st-accent-default)" />}</>; break
    case 'reset': body = <>{t()}<Icon name="reset-fill" size={20} color="var(--st-fg-muted)" /></>; break
    case 'error': body = <>{t('st-cell__rtext--error')}<span className="st-cell__alert">!</span></>; break
    case 'badge-arrow': body = <><span className="st-cell__badge" />{chevron}</>; break
    case 'checkbox': body = <span className={`st-cell__checkbox${checked ? ' is-on' : ''}`}>{checked && <Icon name="checkmark" size={18} color="#fff" />}</span>; break
    case 'radio': body = <span className={`st-cell__radio${checked ? ' is-on' : ''}`} />; break
    case 'toggle': body = <span className={`st-cell__toggle${checked ? ' is-on' : ''}`} />; break
  }
  const wide = kind === 'checkbox' || kind === 'radio' || kind === 'toggle'
  return (
    <span className={`st-cell__right${wide ? ' st-cell__right--control' : ''}`}
      onClick={onClick ? (e) => { e.stopPropagation(); onClick() } : undefined}>{body}</span>
  )
}
