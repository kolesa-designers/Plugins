// CabinetCard — Figma: CabinetCard (f41edb5b1a6d6f49d0ff4d84c3c15b374b9c1901), мастер MNRDvABPnoSpoUK3p3SwlQ.
// Карточка объявления в кабинете: 360, p16, gap 12, r24, back/layer1. State Default | Skeleton; Slot + hasSlot — доп. контент снизу.
// Шапка — .assets/Product summary (87d7f6e9ddca7786fde6d347ecc460e201ff655e): Image 124×94 r12 + Details (gap 8):
// Badge M Green → Title(цена) 16/20 Medium + Subtitle 14/18 → Label (город, secondary) + PaidIconsGroup S → ID (secondary).
// Вся карточка кликабельна (открывает объявление); действия — отдельные контролы в слоте.
import type { ReactNode } from 'react'
import { Badge } from '../Badge'
import { Image } from '../Image'
import { PaidIconsGroup, type PaidService } from '../PaidIconsGroup'
import './styles.css'

export interface CabinetCardProps {
  /** Title — в мастере цена «Title ₸» */
  title?: string
  subtitle?: string
  /** Label — город / метаданные */
  label?: string
  /** ID — «ID 00000000» */
  id?: string
  image?: string
  /** hasBadge: текст бейджа (Badge M Green) */
  badge?: string
  /** hasServiceIcons: платные услуги */
  services?: PaidService[]
  /** Slot (hasSlot): дополнительный контент снизу */
  children?: ReactNode
  skeleton?: boolean
  onClick?: () => void
}

export function CabinetCard({ title, subtitle, label, id, image, badge, services, children, skeleton = false, onClick }: CabinetCardProps) {
  if (skeleton) {
    return (
      <div className="kds-cabcard kds-cabcard--skeleton" aria-busy="true">
        <div className="kds-cabcard__summary">
          <div className="kds-skeleton" style={{ width: 124, height: 92, borderRadius: 12, flex: 'none' }} />
          <div className="kds-cabcard__details">
            <div className="kds-skeleton" style={{ width: '100%', height: 20, borderRadius: 6 }} />
            <div className="kds-skeleton" style={{ width: '100%', height: 20, borderRadius: 6 }} />
            <div className="kds-skeleton" style={{ width: 75, height: 20, borderRadius: 6 }} />
          </div>
        </div>
        <div className="kds-skeleton" style={{ width: '100%', height: 36, borderRadius: 12 }} />
      </div>
    )
  }
  const hasRow = label || (services && services.length)
  return (
    <div className={`kds-cabcard${onClick ? ' kds-cabcard--clickable' : ''}`} onClick={onClick}>
      <div className="kds-cabcard__summary">
        <Image src={image} width={124} height={94} radius={12} />
        <div className="kds-cabcard__details">
          {badge ? <div><Badge label={badge} size="m" color="green" /></div> : null}
          {title || subtitle ? (
            <div className="kds-cabcard__pt">
              {title ? <span className="kds-cabcard__title">{title}</span> : null}
              {subtitle ? <span className="kds-cabcard__subtitle">{subtitle}</span> : null}
            </div>
          ) : null}
          {hasRow ? (
            <div className="kds-cabcard__row">
              <span className="kds-cabcard__meta">{label}</span>
              {services && services.length ? <PaidIconsGroup items={services} size="s" /> : null}
            </div>
          ) : null}
          {id ? <span className="kds-cabcard__meta">{id}</span> : null}
        </div>
      </div>
      {children ? <div className="kds-cabcard__slot" onClick={(e) => e.stopPropagation()}>{children}</div> : null}
    </div>
  )
}
export default CabinetCard
