// ProductCard — карточка объявления в стиле новой ДС (Golos, токены Semantic), набор «ProductCard»
// (9ad05a8b03bb95a655bd7d89841f691f8a3885b6). Мастер-файл не найден: в «Templates 2.0» его нет,
// в библиотеках ДС тоже — свёрстано по инстансам во флоу «ИИ-ассистент» (Product=Kolesa.kz).
// Оси Figma: Product Kolesa.kz|Krisha.kz|Avtoelon.uz; свойства TopBadge, ButtonBar, PriceChange, Note,
// PricePerSquareMeter, BadgeProduct, BadgeArchive, BadgeLoan, NewAd, TopBadgeProduct.
import { Button } from '../Button'
import { ButtonBar } from '../ButtonBar'
import { Icon } from '../Icon'
import './styles.css'

export interface ProductCardProps {
  title: string
  price: string
  /** BadgeLoan: ежемесячный платёж в жёлтой плашке и срок (×60) */
  loan?: { amount: string; term?: string }
  image?: string
  /** Счётчик фото на превью */
  photoCount?: number
  params?: string
  city?: string
  date?: string
  views?: string | number
  likes?: string | number
  liked?: boolean
  /** ButtonBar: две кнопки внизу */
  buttons?: { secondary?: string; primary?: string }
  /** Иконки платных услуг (упрощённые) */
  promo?: boolean
  onClick?: () => void
  onLike?: () => void
  onPrimary?: () => void
  onSecondary?: () => void
}

export function ProductCard({
  title, price, loan, image, photoCount, params, city, date, views, likes, liked, buttons, promo = true,
  onClick, onLike, onPrimary, onSecondary,
}: ProductCardProps) {
  return (
    <article className="kds-pcard" onClick={onClick}>
      <div className="kds-pcard__top">
        <div className="kds-pcard__head">
          <span className="kds-pcard__title">{title}</span>
          <span className="kds-pcard__price-line">
            <span className="kds-pcard__price">{price}</span>
            {loan && (
              <span className="kds-pcard__loan">
                <span className="kds-pcard__loan-amount">{loan.amount}</span>
                {loan.term && <span className="kds-pcard__loan-term">{loan.term}</span>}
              </span>
            )}
          </span>
        </div>
        <button type="button" className="kds-pcard__like" aria-label="В избранное" onClick={(e) => { e.stopPropagation(); onLike?.() }}>
          <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden>
            <path d="M12 20s-8-4.6-8-10.2A4.8 4.8 0 0 1 12 6.6a4.8 4.8 0 0 1 8 3.2C20 15.4 12 20 12 20Z"
              fill={liked ? 'var(--colors-action-destructive)' : 'none'} stroke={liked ? 'var(--colors-action-destructive)' : 'var(--colors-icon-main)'} strokeWidth="1.6" />
          </svg>
        </button>
      </div>
      <div className="kds-pcard__body">
        <span className="kds-pcard__thumb">
          {image ? <img className="kds-pcard__img" src={image} alt="" /> : <span className="kds-pcard__img kds-pcard__ph" />}
          {photoCount != null && <span className="kds-pcard__count">{photoCount}</span>}
        </span>
        <span className="kds-pcard__text">
          {params && <span className="kds-pcard__params">{params}</span>}
          {city && <span className="kds-pcard__city">{city}</span>}
        </span>
      </div>
      {buttons && (
        <div onClick={(e) => e.stopPropagation()}>
          <ButtonBar layout="horizontal" padded={false} size="m">
            {buttons.secondary && <Button label={buttons.secondary} priority="secondary" onClick={onSecondary} />}
            {buttons.primary && <Button label={buttons.primary} onClick={onPrimary} />}
          </ButtonBar>
        </div>
      )}
      <div className="kds-pcard__bottom">
        <span className="kds-pcard__meta">
          {date && <span>{date}</span>}
          {views != null && <span className="kds-pcard__stat"><Icon name="placeholder" size={16} />{views}</span>}
          {likes != null && <span className="kds-pcard__stat"><Icon name="heart" size={16} />{likes}</span>}
        </span>
        {promo && (
          <span className="kds-pcard__promo">
            {['#1a7beb', '#e56300', '#fc2e2b', '#fc2e2b', '#fc2e2b'].map((c, i) => <span key={i} style={{ background: c }} />)}
          </span>
        )}
      </div>
    </article>
  )
}
