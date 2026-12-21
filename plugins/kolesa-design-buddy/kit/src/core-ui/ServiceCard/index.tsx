// ServiceCard — Figma: ServiceCard (9f23da1e31316db84f6f7ed18c53189d5ab11e75), мастер JpMN2GazVp9zVdORqMCoV1.
// Карточка платной услуги: p12, gap 8, r12; color Default (layer1) | Secondary (layer2) | Promo (promo-blue).
// Icon 24 сверху (hasIcon), Title 16/20 Medium + Price (Badge L Blue-soft), Subtitle 12/16 + Discount (Badge S Red).
// Нажимается целиком; Discount показывается только вместе с Subtitle. Флагов нет — элемент виден, если передан.
import { Badge } from '../Badge'
import { Icon } from '../Icon'
import './styles.css'

export interface ServiceCardProps {
  title: string
  subtitle?: string
  /** имя иконки из Icon (24) */
  icon?: string
  price?: string
  discount?: string
  color?: 'default' | 'secondary' | 'promo'
  onClick?: () => void
}

export function ServiceCard({ title, subtitle, icon, price, discount, color = 'default', onClick }: ServiceCardProps) {
  const Tag = onClick ? 'button' : 'div'
  return (
    <Tag className={`kds-svccard kds-svccard--${color}`} onClick={onClick} type={onClick ? 'button' : undefined}>
      {icon ? <Icon name={icon} size={24} color="var(--colors-icon-accent)" /> : null}
      <div className="kds-svccard__content">
        <div className="kds-svccard__header">
          <span className="kds-svccard__title">{title}</span>
          {price ? <Badge label={price} size="l" color="blue-soft" /> : null}
        </div>
        {subtitle ? (
          <div className="kds-svccard__footer">
            <span className="kds-svccard__subtitle">{subtitle}</span>
            {discount ? <Badge label={discount} size="s" color="red" /> : null}
          </div>
        ) : null}
      </div>
    </Tag>
  )
}
export default ServiceCard
