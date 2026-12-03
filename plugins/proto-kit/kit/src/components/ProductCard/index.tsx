// ProductCard — карточка объявления новой ДС. Мастер: файл «ProductCard» (081VRwdQR1IDM3Co9W7FWN),
// наборы ProductCardKolesa (5195cca64aef9d3ab32439c52a89bf51a028d146) и ProductCardKrisha (d7c8bf347a5bfbf7446981b733b596a5db2bf01b).
// Оси Figma: recipe standard|empty-image|archive|skeleton, size S|M|L, color default|yellow|blue (только Kolesa);
// свойства hasBadgeGroup, hasButtonBar, hasNote (+ hasAddLable у Krisha).
// Старый набор «_deprecated/ProductCard» (9ad05a8b…, ось Product) рисуется этим же компонентом.
import type { ReactNode } from 'react'
import { Button } from '../Button'
import './styles.css'

export type ProductCardBadgeKind = 'new' | 'neutral' | 'gray' | 'red' | 'yellow' | 'blue' | 'green'
export interface ProductCardBadge { text: string; kind?: ProductCardBadgeKind; icon?: ReactNode }

export interface ProductCardProps {
  product?: 'kolesa' | 'krisha'
  recipe?: 'standard' | 'empty-image' | 'archive' | 'skeleton'
  /** S — фото 158×120 рядом с текстом; M — фото 328×184; L — 328×224 */
  size?: 's' | 'm' | 'l'
  /** Только Kolesa: фон платного выделения */
  color?: 'default' | 'yellow' | 'blue'
  /** Kolesa: название авто. Krisha: строка под ценой (например «2-комнатная квартира · 54 м²») */
  title: string
  price: string
  /** PriceChange: стрелка у цены */
  priceChange?: 'down' | 'up'
  /** Kolesa: BadgeLoan — платёж в жёлтой плашке и срок */
  loan?: { amount: string; term?: string }
  /** Kolesa: зелёная плашка под ценой («Есть лизинг») */
  priceBadge?: string
  /** Krisha: цена за м² рядом с ценой */
  pricePerMeter?: string
  /** Krisha: изменение цены строкой под ценой */
  priceChangeText?: string
  /** Krisha: рейтинг ★ 4.9 и подпись */
  rating?: { value: string; text?: string }
  /** Krisha: цветные теги (Ипотека, Рассрочка, Акции) */
  tags?: ProductCardBadge[]
  image?: string
  photoCount?: number
  /** Строки справа от фото (S) или под фото (M/L): первая основная, остальные серые */
  lines?: string[]
  /** hasBadgeGroup */
  badges?: ProductCardBadge[]
  /** hasButtonBar */
  buttons?: { secondary?: string; primary?: string } | false
  /** hasNote: заметка пользователя */
  note?: string
  date?: string
  views?: string | number
  likes?: string | number
  liked?: boolean
  /** Иконки платных услуг (упрощены до кружков) */
  promo?: boolean
  onClick?: () => void
  onLike?: () => void
  onPrimary?: () => void
  onSecondary?: () => void
}

const HeartIcon = ({ on }: { on?: boolean }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden>
    <path d="M12 20s-8-4.6-8-10.2A4.8 4.8 0 0 1 12 6.6a4.8 4.8 0 0 1 8 3.2C20 15.4 12 20 12 20Z"
      fill={on ? 'var(--colors-action-destructive)' : 'none'} stroke={on ? 'var(--colors-action-destructive)' : 'var(--colors-icon-main)'} strokeWidth="1.6" />
  </svg>
)
const Arrow = ({ dir }: { dir: 'down' | 'up' }) => (
  <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden style={{ transform: dir === 'up' ? 'rotate(180deg)' : undefined }}>
    <circle cx="10" cy="10" r="9" fill={dir === 'down' ? 'var(--colors-success-text)' : 'var(--colors-error-text)'} />
    <path d="M10 5v9m0 0-4-4m4 4 4-4" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)
const Small = ({ d }: { d: string }) => <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path fillRule="evenodd" d={d} /></svg>
const EYE = 'M12 5c4.5 0 8.3 2.9 10 7-1.7 4.1-5.5 7-10 7S3.7 16.1 2 12c1.7-4.1 5.5-7 10-7Zm0 2.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9Zm0 2a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5Z'
const LIKE = 'M12 20s-8-4.6-8-10.2A4.8 4.8 0 0 1 12 6.6a4.8 4.8 0 0 1 8 3.2C20 15.4 12 20 12 20Zm0-2.3c2.4-1.6 6-4.6 6-7.9a2.8 2.8 0 0 0-5.1-1.6l-.9 1.2-.9-1.2A2.8 2.8 0 0 0 6 9.8c0 3.3 3.6 6.3 6 7.9Z'
const NOTE = 'M5 4h9l-2 2H6v12h12v-6l2-2v9H4V4h1Zm13.3-1.7 2.4 2.4L12.4 13H10v-2.4l8.3-8.3Z'

function Badge({ b }: { b: ProductCardBadge }) {
  return <span className={`kds-pcard__badge kds-pcard__badge--${b.kind ?? 'neutral'}`}>{b.icon}{b.text}</span>
}

export function ProductCard(props: ProductCardProps) {
  const {
    product = 'kolesa', recipe = 'standard', size = 's', color = 'default', title, price, priceChange, loan, priceBadge,
    pricePerMeter, priceChangeText, rating, tags, image, photoCount, lines = [], badges = [], buttons, note,
    date, views, likes, liked, promo = true, onClick, onLike, onPrimary, onSecondary,
  } = props
  const archive = recipe === 'archive'
  const bg = product === 'kolesa' && !archive ? color : 'default'
  if (recipe === 'skeleton') {
    return (
      <article className={`kds-pcard kds-pcard--skeleton kds-pcard--${size}`}>
        <span className="kds-sk" style={{ width: '60%', height: 20 }} />
        <span className="kds-sk" style={{ width: '40%', height: 24 }} />
        <span className="kds-sk kds-pcard__media-sk" />
        <span className="kds-sk" style={{ width: '50%', height: 16 }} />
      </article>
    )
  }
  const like = (
    <button type="button" className="kds-pcard__icon" aria-label="В избранное" onClick={(e) => { e.stopPropagation(); onLike?.() }}>
      <HeartIcon on={liked} />
    </button>
  )
  const media = recipe !== 'empty-image' && (
    <span className="kds-pcard__thumb">
      {image ? <img className="kds-pcard__img" src={image} alt="" /> : <span className="kds-pcard__img kds-pcard__ph" />}
      {photoCount != null && <span className="kds-pcard__count">{photoCount}</span>}
    </span>
  )
  const text = lines.length > 0 && (
    <span className="kds-pcard__lines">
      {lines.map((l, i) => <span key={i} className={i === 0 && !archive ? 'kds-pcard__line' : 'kds-pcard__line kds-pcard__line--muted'}>{l}</span>)}
    </span>
  )
  return (
    <article className={`kds-pcard kds-pcard--${size} kds-pcard--bg-${bg}${archive ? ' kds-pcard--archive' : ''}`} onClick={onClick}>
      <div className="kds-pcard__top">
        <div className="kds-pcard__head">
          {product === 'kolesa' ? (
            <>
              <span className="kds-pcard__title">{title}</span>
              {!archive && (
                <span className="kds-pcard__price-line">
                  <span className="kds-pcard__price">{priceChange && <Arrow dir={priceChange} />}{price}</span>
                  {loan && (
                    <span className="kds-pcard__loan">
                      <span className="kds-pcard__loan-amount">{loan.amount}</span>
                      {loan.term && <span className="kds-pcard__loan-term">{loan.term}</span>}
                    </span>
                  )}
                </span>
              )}
              {!archive && priceBadge && <span className="kds-pcard__badge kds-pcard__badge--success">{priceBadge}</span>}
            </>
          ) : (
            <>
              <span className="kds-pcard__price-line">
                <span className="kds-pcard__price">{price}</span>
                {pricePerMeter && <span className="kds-pcard__per-m">{pricePerMeter}</span>}
              </span>
              {!archive && priceChangeText && (
                <span className="kds-pcard__price-change">{priceChange && <Arrow dir={priceChange} />}{priceChangeText}</span>
              )}
              <span className="kds-pcard__title kds-pcard__title--krisha">{title}</span>
              {!archive && rating && <span className="kds-pcard__rating"><span className="kds-pcard__star">★</span><b>{rating.value}</b>{rating.text && <span>{rating.text}</span>}</span>}
              {!archive && tags && tags.length > 0 && <span className="kds-pcard__badges">{tags.map((t, i) => <Badge key={i} b={t} />)}</span>}
            </>
          )}
        </div>
        <span className="kds-pcard__top-icons">{like}</span>
      </div>

      {size === 's' || recipe === 'empty-image' ? (
        <div className="kds-pcard__row">{media}{text}</div>
      ) : (
        <>{media}{text}</>
      )}

      {!archive && badges.length > 0 && <div className="kds-pcard__badges">{badges.map((b, i) => <Badge key={i} b={b} />)}</div>}

      {!archive && buttons && (
        <div className="kds-pcard__buttons" onClick={(e) => e.stopPropagation()}>
          {buttons.secondary && <Button size="m" label={buttons.secondary} onClick={onSecondary} fill />}
          {buttons.primary && <Button size="m" variant="green" label={buttons.primary} onClick={onPrimary} fill />}
        </div>
      )}

      {note && bg === 'default' && (
        <div className="kds-pcard__note"><Small d={NOTE} /><span>{note}</span></div>
      )}

      <div className="kds-pcard__bottom">
        <span className="kds-pcard__meta">
          {date && <span>{date}</span>}
          {views != null && <span className="kds-pcard__stat"><Small d={EYE} />{views}</span>}
          {likes != null && <span className="kds-pcard__stat"><Small d={LIKE} />{likes}</span>}
        </span>
        {promo && !archive && (
          <span className="kds-pcard__promo">
            {['#1a7beb', '#e56300', '#fc2e2b', '#fc2e2b', '#fc2e2b'].map((c, i) => <span key={i} style={{ background: c }} />)}
          </span>
        )}
      </div>
    </article>
  )
}
