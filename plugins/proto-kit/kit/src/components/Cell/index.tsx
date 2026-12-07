// Cell — Figma: Cell (91f3ad116d59553eb05e20ba429efbd152485121), 288 вариантов.
// Size S/M/L × Style Default/Secondary × State Default/Disabled + заголовок/подзаголовок,
// значение/подзначение, левый и правый слоты, счётчик, бейдж, разделитель.
import type { ReactNode } from 'react'
import { Icon } from '../Icon'
import { Counter } from '../Counter'
import './styles.css'

export interface CellProps {
  title: string
  subtitle?: string
  value?: string
  subValue?: string
  /** вместо subValue — бейдж под значением (isSubValueBadge) */
  subValueBadge?: ReactNode
  size?: 's' | 'm' | 'l'
  variant?: 'default' | 'secondary'
  disabled?: boolean
  /** подзаголовок как ссылка (subtitleType=Link) */
  subtitleLink?: boolean
  /** подзаголовок над заголовком (contentOrder=Subtitle First) */
  subtitleFirst?: boolean
  titleHeavy?: boolean
  valueHeavy?: boolean
  /** бейдж рядом с заголовком (hasBadge) */
  badge?: ReactNode
  /** иконка рядом с подзаголовком (hasIcon) */
  subtitleIcon?: string
  /** левый слот: <CellImage/>, <Icon/> или свой узел */
  left?: ReactNode
  /** правый слот: 'chevron' или свой узел (тоггл, чекбокс, кнопка) */
  right?: 'chevron' | ReactNode
  counter?: number
  divider?: boolean
  onClick?: () => void
}

export function CellImage({ src, size = 40 }: { src?: string; size?: number }) {
  return src
    ? <img className="kds-cell__img" src={src} alt="" style={{ width: size, height: size }} />
    : <span className="kds-cell__img kds-cell__img--empty" style={{ width: size, height: size }} />
}

export function Cell({
  title, subtitle, value, subValue, subValueBadge, size = 'm', variant = 'default', disabled = false,
  subtitleLink = false, subtitleFirst = false, titleHeavy = false, valueHeavy = false,
  badge, subtitleIcon, left, right, counter, divider = true, onClick,
}: CellProps) {
  const titleRow = (
    <div className="kds-cell__row" key="t">
      <span className={`kds-cell__title${titleHeavy ? ' kds-cell__title--heavy' : ''}`}>{title}</span>
      {badge}
    </div>
  )
  const subRow = subtitle ? (
    <div className="kds-cell__row" key="s">
      <span className={`kds-cell__subtitle${subtitleLink ? ' kds-cell__subtitle--link' : ''}`}>{subtitle}</span>
      {subtitleIcon ? <Icon name={subtitleIcon} size={16} color="var(--colors-icon-accent)" /> : null}
    </div>
  ) : null
  const Tag = onClick ? 'button' : 'div'
  return (
    <Tag
      className={`kds-cell kds-cell--${size} kds-cell--${variant}${disabled ? ' kds-cell--disabled' : ''}${onClick ? ' kds-cell--clickable' : ''}`}
      onClick={disabled ? undefined : onClick}
      type={onClick ? 'button' : undefined}
    >
      <div className="kds-cell__content">
        {left ? <div className="kds-cell__left">{left}</div> : null}
        <div className="kds-cell__main">{subtitleFirst ? [subRow, titleRow] : [titleRow, subRow]}</div>
        {value || subValue || subValueBadge ? (
          <div className="kds-cell__value">
            {value ? <span className={`kds-cell__title${valueHeavy ? ' kds-cell__title--heavy' : ''}`}>{value}</span> : null}
            {subValueBadge ?? (subValue ? <span className="kds-cell__subtitle">{subValue}</span> : null)}
          </div>
        ) : null}
        {counter != null ? <Counter value={counter} /> : null}
        {right === 'chevron' ? <Icon name="chevron-right" size={24} color="var(--colors-icon-accent)" /> : right}
      </div>
      {divider ? <div className="kds-cell__divider" /> : null}
    </Tag>
  )
}
export default Cell
