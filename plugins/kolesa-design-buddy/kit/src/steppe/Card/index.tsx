// Steppe Card — карточка объявления из «🏛 Templates 2.0» (y6jS12lk7TKj4gNIn0HyFx, страница «Карточки объявлений»),
// набор «Card» (03745f9f57b38163675c3e31934e043640bcfe6f). Шаблон собран на Steppe: Roboto, токены Steppe.
// Оси Figma: Type Base|Gold|Premium|VIP|Column card; Subtype Default|Default invers|With backing (только Column card);
// Skeleton No|Yes; свойства Price change, Monthly payment, City, Buttons, Labels.
import { Icon } from '../Icon'
import { Button } from '../Button'
import './styles.css'

export type SteppeCardType = 'base' | 'gold' | 'premium' | 'vip'

export interface SteppeCardLabel { text: string; kind?: 'new' | 'dealer' | 'history' }

export interface SteppeCardProps {
  type?: SteppeCardType
  title: string
  price: string
  /** Monthly payment: сумма в жёлтой плашке и срок (x60) */
  monthly?: { amount: string; term?: string }
  /** Price change: зелёная стрелка у цены */
  priceDown?: boolean
  /** Фото: Base — 1 (152×108), Gold — галерея 200×136, Premium/VIP — галерея 320×224 */
  images?: string[]
  /** Счётчик фото на превью (Base) */
  photoCount?: number
  params?: string
  city?: string
  /** Labels: «Новая», «От дилера», «История авто»… */
  labels?: SteppeCardLabel[]
  date?: string
  views?: string | number
  likes?: string | number
  liked?: boolean
  /** Иконки платных услуг справа внизу (упрощённые) */
  promo?: boolean
  /** Buttons: «Написать» / «Позвонить» (VIP) */
  buttons?: boolean
  skeleton?: boolean
  onClick?: () => void
  onLike?: () => void
  onWrite?: () => void
  onCall?: () => void
}

const Img = ({ src, className }: { src?: string; className: string }) =>
  src ? <img className={className} src={src} alt="" /> : <span className={`${className} st-card__ph`} />

export function Card({
  type = 'base', title, price, monthly, priceDown, images = [], photoCount, params, city, labels = [],
  date, views, likes, liked, promo = true, buttons = type === 'vip', skeleton, onClick, onLike, onWrite, onCall,
}: SteppeCardProps) {
  if (skeleton) return <div className="st st-card st-card--skeleton"><span /><span /><span /></div>
  const gallery = (cls: string, n: number) => (
    <div className="st-card__gallery">{Array.from({ length: Math.max(n, images.length || n) }).map((_, i) => <Img key={i} src={images[i]} className={cls} />)}</div>
  )
  return (
    <article className={`st st-card st-card--${type}`} onClick={onClick}>
      <div className="st-card__main">
        <CardMainInfo title={title} price={price} priceDown={priceDown} monthly={monthly} />
        <CardLike liked={liked} onLike={onLike} />
      </div>

      {type === 'base' ? (
        <div className="st-card__row">
          <span className="st-card__thumb">
            <Img src={images[0]} className="st-card__img st-card__img--base" />
            {photoCount != null && <span className="st-card__count">{photoCount}</span>}
          </span>
          <span className="st-card__text">
            {params && <span className="st-card__params">{params}</span>}
            {city && <span className="st-card__city">{city}</span>}
          </span>
        </div>
      ) : (
        <>
          {gallery(type === 'gold' ? 'st-card__img st-card__img--gold' : 'st-card__img st-card__img--big', 3)}
          <div className="st-card__text st-card__text--below">
            {params && <span className="st-card__params st-card__params--one">{params}</span>}
            {city && <span className="st-card__city">{city}</span>}
          </div>
        </>
      )}

      {labels.length > 0 && <CardLabels labels={labels} />}
      {buttons && <CardButtons onWrite={onWrite} onCall={onCall} />}
      <CardBottom date={date} views={views} likes={likes} services={promo ? undefined : false} />
    </article>
  )
}

const EyeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path fillRule="evenodd" d="M12 5c4.5 0 8.3 2.9 10 7-1.7 4.1-5.5 7-10 7S3.7 16.1 2 12c1.7-4.1 5.5-7 10-7Zm0 2.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9Zm0 2a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5Z" />
  </svg>
)

/** _Icons — иконки платных услуг (бриллиант, корона, кубок, топ, огонь). up — оранжевая «Поднять» */
export type CardService = 'crystal' | 'crown' | 'cup' | 'top' | 'fire' | 'up'
const serviceIcon: Record<CardService, [string, string]> = {
  crystal: ['round-crystal-fill', '#1a7beb'], crown: ['round-crown-fill', '#ff6e00'], cup: ['round-cup-fill', '#fc2e2b'],
  top: ['round-top-fill', '#fc2e2b'], fire: ['round-fire-fill', '#fc2e2b'], up: ['round-extend-fill', '#ff6e00'],
}
export function CardIcons({ services = ['crystal', 'crown', 'cup', 'top', 'fire'] }: { services?: CardService[] }) {
  return <span className="st-card__promo">{services.map((s, i) => <Icon key={i} name={serviceIcon[s][0]} size={16} color={serviceIcon[s][1]} />)}</span>
}

/** _Down payment — жёлтая плашка «5%» + «первый взнос» */
export function CardDownPayment({ percent = '5%', text = 'первый взнос', background = 'white' }: { percent?: string; text?: string; background?: 'white' | 'gray' }) {
  return (
    <span className={`st st-card__down st-card__down--${background}`}>
      <span className="st-card__monthly-amount">{percent}</span><span className="st-card__monthly-term">{text}</span>
    </span>
  )
}

/** _Parameters — строка характеристик; onOrder — жирный префикс «На заказ» */
export function CardParameters({ params, onOrder, oneLine }: { params: string; onOrder?: boolean; oneLine?: boolean }) {
  return <span className={`st st-card__params${oneLine ? ' st-card__params--one' : ''}`}>{onOrder && <b>На заказ • </b>}{params}</span>
}

/** _Labels — «Новая», «От дилера», «Проверенный дилер», «История авто» */
export function CardLabels({ labels, background = 'white' }: { labels: SteppeCardLabel[]; background?: 'white' | 'gray' }) {
  return (
    <div className={`st st-card__labels st-card__labels--${background}`}>
      {labels.map((l, i) => (
        <span key={i} className={`st-card__label st-card__label--${l.kind ?? 'dealer'}`}>
          {l.kind === 'history' && <Icon name="sheet-fill" size={16} color="var(--st-accent-default)" />}
          {l.text}
        </span>
      ))}
    </div>
  )
}

/** _Like — сердечко карточки */
export function CardLike({ liked, onLike }: { liked?: boolean; onLike?: () => void }) {
  return (
    <button type="button" className="st st-card__like" aria-label="В избранное" onClick={(e) => { e.stopPropagation(); onLike?.() }}>
      <Icon name={liked ? 'like-fill' : 'like'} size={24} color="var(--st-accent-default)" />
    </button>
  )
}

/** _Main info — заголовок, цена, изменение цены, ежемесячный платёж */
export function CardMainInfo({ title, price, priceDown, monthly }: Pick<SteppeCardProps, 'title' | 'price' | 'priceDown' | 'monthly'>) {
  return (
    <div className="st st-card__info">
      <span className="st-card__title">{title}</span>
      <span className="st-card__price-line">
        <span className="st-card__price">
          {priceDown && <svg width="16" height="16" viewBox="0 0 16 16" fill="var(--st-success-default)" aria-hidden><path d="M8 2 14 9H10v5H6V9H2l6-7Z" /></svg>}
          {price}
        </span>
        {monthly && (
          <span className="st-card__monthly">
            <span className="st-card__monthly-amount">{monthly.amount}</span>
            {monthly.term && <span className="st-card__monthly-term">{monthly.term}</span>}
          </span>
        )}
      </span>
    </div>
  )
}

/** _Bottom content — дата, просмотры, лайки и иконки услуг */
export function CardBottom({ date, views, likes, services }: { date?: string; views?: string | number; likes?: string | number; services?: CardService[] | false }) {
  return (
    <div className="st st-card__bottom">
      <span className="st-card__meta">
        {date && <span>{date}</span>}
        {views != null && <span className="st-card__stat"><EyeIcon />{views}</span>}
        {likes != null && <span className="st-card__stat"><Icon name="like" size={16} />{likes}</span>}
      </span>
      {services !== false && <CardIcons services={services || undefined} />}
    </div>
  )
}

/** _Buttons — «Написать» / «Позвонить» */
export function CardButtons({ onWrite, onCall }: { onWrite?: () => void; onCall?: () => void }) {
  return (
    <div className="st st-card__buttons">
      <Button label="Написать" priority="secondary-outline" fill onClick={(e) => { e.stopPropagation(); onWrite?.() }} />
      <Button label="Позвонить" color="green" fill onClick={(e) => { e.stopPropagation(); onCall?.() }} />
    </div>
  )
}

/** Column card — маленькая карточка в две колонки (160 px). Subtype: default | inverse | backing */
export interface SteppeColumnCardProps {
  title: string
  price: string
  monthly?: { amount: string; term?: string }
  image?: string
  description?: string
  city?: string
  subtype?: 'default' | 'inverse' | 'backing'
  liked?: boolean
  onClick?: () => void
  onLike?: () => void
}

export function ColumnCard({ title, price, monthly, image, description, city, subtype = 'default', liked, onClick, onLike }: SteppeColumnCardProps) {
  return (
    <article className={`st st-ccard st-ccard--${subtype}`} onClick={onClick}>
      <Img src={image} className="st-ccard__img" />
      <button type="button" className="st-ccard__like" aria-label="В избранное" onClick={(e) => { e.stopPropagation(); onLike?.() }}>
        <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden>
          <path d="M12 4.37C9.6 1.9 6.6 2.1 5.3 3 3.1 4.1 1.5 6.4 1.5 9c0 3.6 2.7 6.8 5.1 9 1.7 1.5 3.5 2.8 5.4 3.9 1.9-1.1 3.7-2.4 5.4-3.9 2.5-2.2 5.1-5.4 5.1-9 0-2.6-1.6-4.9-3.8-6-1.3-.9-4.3-1.1-6.7 1.37Z"
            fill={liked ? 'var(--st-error-default)' : 'var(--st-overlay-neutral-70)'} stroke="var(--st-fg-inverse-default)" strokeWidth="1.5" />
        </svg>
      </button>
      <div className="st-ccard__info">
        <div>
          <div className="st-ccard__title">{title}</div>
          <div className="st-ccard__price">{price}</div>
          {monthly && (
            <div className="st-ccard__monthly">
              <span className="st-ccard__monthly-amount">{monthly.amount}</span>
              {monthly.term && <span className="st-ccard__monthly-term">{monthly.term}</span>}
            </div>
          )}
        </div>
        <div className="st-ccard__desc">
          {description && <div>{description}</div>}
          {city && <div>{city}</div>}
        </div>
      </div>
    </article>
  )
}

/** _Image — фото карточки (Size Start 152×108 | Gold 200×136 | Premium 320×224; без src — заглушка с машинкой) */
export function CardImage({ size = 'premium', src }: { size?: 'start' | 'gold' | 'premium'; src?: string }) {
  const cls = `st-card__img st-card__img--${size === 'start' ? 'base' : size === 'gold' ? 'gold' : 'big'}`
  return src ? <img className={cls} src={src} alt="" /> : <span className={`${cls} st-card__ph st-card__ph--car`}><Icon name="cars" size={size === 'premium' ? 64 : 40} color="#d6dbe1" /></span>
}

/** _Top content — галерея карточки (Type Start | Gold | Premium; фото: many — 3+ | one — 1 | none; Stete — прокрутка first | middle | last) */
export function CardTopContent({ type = 'premium', photos = 'many', position = 'first', images = [] }: {
  type?: 'start' | 'gold' | 'premium'; photos?: 'many' | 'one' | 'none'; position?: 'first' | 'middle' | 'last'; images?: string[]
}) {
  const n = photos === 'many' ? Math.max(3, images.length) : 1
  const w = type === 'gold' ? 204 : type === 'premium' ? 324 : 156
  const shift = photos !== 'many' || position === 'first' ? 0 : position === 'middle' ? w - 24 : (n - 1) * w - (360 - 32 - w)
  return (
    <div className="st st-card__top">
      <div className="st-card__gallery st-card__gallery--static" style={{ transform: `translateX(${-shift}px)` }}>
        {Array.from({ length: n }, (_, i) => <CardImage key={i} size={type} src={photos === 'none' ? undefined : images[i] ?? images[0]} />)}
      </div>
    </div>
  )
}
