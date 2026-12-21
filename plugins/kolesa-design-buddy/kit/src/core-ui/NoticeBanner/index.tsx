// NoticeBanner — Figma: NoticeBanner (c734ef8e94aad492223a13e8a8a8c9371fbc9ac9), 8 вариантов.
// Size S (padding 12) | M (16); color Neutral (back/layer2) · Destructive (error/back) · Warning (warning/back) · Success (success/back).
// r12, gap 8; иконка 24 слева, крестик 24 справа (icon/light), обе по верху. Title 16/20 Medium, Description 14/18, text/main;
// под текстом Link M через 8. Весь баннер, кроме крестика, ведёт по ссылке Link.
import { Icon } from '../Icon'
import { Link } from '../Link'
import './styles.css'

export interface NoticeBannerProps {
  title?: string
  description?: string
  link?: string
  onClick?: () => void
  onClose?: () => void
  closable?: boolean
  icon?: string
  color?: 'neutral' | 'destructive' | 'warning' | 'success'
  size?: 's' | 'm'
}

export function NoticeBanner({ title, description, link, onClick, onClose, closable = true, icon = 'placeholder', color = 'neutral', size = 's' }: NoticeBannerProps) {
  return (
    <div className={`kds-notice kds-notice--${color} kds-notice--${size}${onClick ? ' kds-notice--clickable' : ''}`} onClick={onClick}>
      <span className="kds-notice__icon"><Icon name={icon} size={24} color="var(--colors-icon-accent)" /></span>
      <div className="kds-notice__content">
        <div className="kds-notice__text">
          {title ? <div className="kds-notice__title">{title}</div> : null}
          {description ? <div className="kds-notice__desc">{description}</div> : null}
        </div>
        {link ? <Link text={link} size="m" /> : null}
      </div>
      {closable ? (
        <button type="button" className="kds-notice__close" aria-label="Закрыть" onClick={(e) => { e.stopPropagation(); onClose?.() }}>
          <Icon name="close" size={24} color="var(--colors-icon-light)" />
        </button>
      ) : null}
    </div>
  )
}
export default NoticeBanner
