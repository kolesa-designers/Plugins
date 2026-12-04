// Выдача и разделы каталога из «🏛 Templates 2.0» (y6jS12lk7TKj4gNIn0HyFx), страница «Листинг».
// Один шаблон T.Listing покрывает наборы: _Выдача легковых (Тип Хотлистинг | С фильтрами), _Раздел Машины (Chapter),
// _Раздел коммерческая техника, _Раздел Ремонт и услуги + Выдача, _Раздел Мототехника + Выдача, _Запчасти (Categories),
// _Выдача Запчасти категория, _Выдача Шины и диски, _Выдача Авто на разбор, _Магазины и авторазборы, _Аксессуары, _Масла.
//   preset  — раздел (что в шапке, какие категории и карточки), results — «Горячие предложения» или выдача «С фильтрами»,
//   state   — default | offline (No internet connection) | skeleton.
// Блоки: ListingSections (строки разделов), ListingRecommendations («Вас могут заинтересовать»), ListingSeeAll,
// ListingOwnAdPromo (своё объявление «Увеличить просмотры»), ListingNewCarCard (Новые авто), ListingLoanBanner.
// Собран на Steppe (Android): NavigationBar, TableCell, SearchField, Card, ColumnCard, BottomAppBar.
import type { ReactNode } from 'react'
import * as Steppe from '../../steppe'
import type { SteppeCardProps } from '../../steppe'
import { ScreenFrame, Photo } from '../shared'
import '../shared.css'
import './styles.css'

export interface ListingSection { title: string; count?: string; badge?: string; icon?: boolean }

/** Строки разделов/категорий: «Авто в кредит · за 30 минут · 124 084 ›» */
export function ListingSections({ items, onSection }: { items: ListingSection[]; onSection?: (t: string) => void }) {
  return (
    <section className="tpl-lst__sections">
      {items.map((s) => (
        <button type="button" key={s.title} className="tpl-lst__sec" onClick={() => onSection?.(s.title)}>
          {s.icon && <Photo width={32} height={24} radius={4} />}
          <span className="tpl-lst__sec-title">{s.title}{s.badge && <i>{s.badge}</i>}</span>
          {s.count && <span className="tpl-lst__sec-count">{s.count}</span>}
          <Steppe.Icon name="chevron-right" size={20} color="var(--st-fg-muted)" />
        </button>
      ))}
    </section>
  )
}

export interface ListingRec { title: string; price: string; loan?: string; params?: string; city?: string; image?: string }
export const listingRecs: ListingRec[] = [
  { title: 'Toyota Corolla, 2007', price: '4 850 000 ₸', loan: '190 850 ₸', params: '1.6 л, бензин, автомат, 240 000 км', city: 'Алматы' },
  { title: 'Toyota Camry, 2001', price: '3 400 000 ₸', loan: '190 850 ₸', params: '1.6 л, бензин, автомат, 240 000 км', city: 'Алматы' },
  { title: 'Renault Logan, 2021', price: '5 900 000 ₸', loan: '134 011 ₸', params: '1.6 л, бензин, автомат, 240 000 км', city: 'Алматы' },
  { title: 'ВАЗ (Lada) Priora, 2014', price: '2 450 000 ₸', loan: '134 011 ₸', params: '1.6 л, бензин, автомат, 240 000 км', city: 'Алматы' },
  { title: 'Toyota Camry, 2015', price: '6 190 000 ₸', loan: '134 011 ₸', params: '1.6 л, бензин, автомат, 240 000 км', city: 'Алматы' },
]

export type ListingSeeAllVariant = 'transparent' | 'blue' | 'gray'
/** Button see all — последняя карточка карусели «Смотреть все рекомендации» */
export function ListingSeeAll({ variant = 'gray', onClick }: { variant?: ListingSeeAllVariant; onClick?: () => void }) {
  return (
    <button type="button" className={`tpl-lst__seeall tpl-lst__seeall--${variant}`} onClick={onClick}>
      <span className="tpl-lst__seeall-ic"><Steppe.Icon name="arrow-right" size={24} /></span>Смотреть все рекомендации
    </button>
  )
}

export type ListingRecsVariant = 'autocredit' | 'resale' | 'resale-accent'
/** Recommendations — карусель «Вас могут заинтересовать» (Autocredit — тёмная, Resale — белая, Resale accent — синяя) */
export function ListingRecommendations({ variant = 'autocredit', title, subtitle, iconLeft = true, iconRight = true, button = true, items = listingRecs, onAll, onItem }: {
  variant?: ListingRecsVariant; title?: string; subtitle?: string | false; iconLeft?: boolean; iconRight?: boolean; button?: boolean
  items?: ListingRec[]; onAll?: () => void; onItem?: (i: number) => void
}) {
  const t = title ?? (variant === 'autocredit' ? 'Вас могут заинтересовать' : 'Авто от Kolesa.kz для вас')
  const sub = subtitle === undefined ? (variant === 'autocredit' ? 'Авто в кредит за 30 минут' : 'Рекомендации на основе ваших интересов') : subtitle
  return (
    <section className={`st tpl-lst__recs tpl-lst__recs--${variant}`}>
      <div className="tpl-lst__recs-head">
        <b>{iconLeft && <Steppe.Icon name="verified-fill" size={20} color="var(--st-accent-default)" />}{t}{iconRight && <span className="tpl-lst__recs-go"><Steppe.Icon name="chevron-right" size={14} color={variant === 'resale' ? '#fff' : '#1d2129'} /></span>}</b>
        {sub && <span>{sub}</span>}
      </div>
      <div className="tpl-lst__recs-list">
        {items.map((r, i) => (
          <div key={i} className="tpl-lst__rec" onClick={() => onItem?.(i)}>
            <div className="tpl-lst__rec-img"><Photo src={r.image} height={120} radius={8} /><Steppe.Icon name="like" size={24} color="#fff" /></div>
            <span className="tpl-lst__rec-title">{r.title}</span>
            <b>{r.price}</b>
            {r.loan && <span className="tpl-lst__rec-loan"><i>{r.loan}</i>x60</span>}
            {r.params && <span className="tpl-lst__rec-muted">{r.params}</span>}
            {r.city && <span className="tpl-lst__rec-muted">{r.city}</span>}
          </div>
        ))}
        {button && <ListingSeeAll variant={variant === 'autocredit' ? 'gray' : variant === 'resale' ? 'blue' : 'transparent'} onClick={onAll} />}
      </div>
    </section>
  )
}

/** _Promo — своё объявление в выдаче: «Увеличить просмотры» */
export function ListingOwnAdPromo({ title = 'Hyundai Accent', price = '7 831 461 ₸', views = '9 просмотров', image, onClick }: { title?: string; price?: string; views?: string; image?: string; onClick?: () => void }) {
  return (
    <section className="tpl-lst__own">
      <Photo src={image} height={180} />
      <div className="tpl-lst__own-content">
        <b>{title}</b>
        <span>{price} • <Steppe.Icon name="eye" size={14} color="#fff" /> {views}</span>
        <Steppe.Button label="Увеличить просмотры" size="s" color="white" fill onClick={onClick} />
      </div>
    </section>
  )
}

/** Баннер «Автокредит на Kolesa.kz» (раздел «Авто в кредит») */
export function ListingLoanBanner({ onClick }: { onClick?: () => void }) {
  return (
    <section className="tpl-lst__loanbanner">
      <div><b>Автокредит на Kolesa.kz</b><span>Оформление за 30 мин</span><Steppe.Button label="Узнать больше" size="s" color="white" onClick={onClick} /></div>
      <span className="tpl-lst__loanbanner-ill" aria-hidden><Steppe.Icon name="round-percent-fill" size={56} color="#ffc400" /><Steppe.Icon name="round-currency-tenge-fill" size={64} color="#fff" /></span>
    </section>
  )
}

/** Карточка модели в разделе «Новые авто» */
export function ListingNewCarCard({ title = 'Toyota Camry XV80', price = 'от 18 790 000 ₸', count = '32 объявления', image, onClick }: { title?: string; price?: string; count?: string; image?: string; onClick?: () => void }) {
  const specs: [string, string][] = [['gas-station', 'Бензин, Гибрид'], ['engine', '2,5 л'], ['wheel', 'Передний'], ['lightning', '186 - 204 л.с.'], ['transmission', 'Автомат, Вариатор, +2']]
  return (
    <section className="tpl-lst__newcar">
      <div className="tpl-lst__newcar-gallery"><Photo src={image} width={320} height={224} radius={12} /><Photo width={320} height={224} radius={12} /></div>
      <h3>{title}</h3>
      <div className="tpl-lst__newcar-specs">
        {specs.map(([i, t]) => <span key={t}><Steppe.Icon name={i} size={18} color="var(--st-fg-muted)" />{t}</span>)}
        <span className="tpl-lst__colors">{['#c26a3b', '#e0161b', '#d8d8d8', '#7a7f87', '#1a5bd8', '#000', '#fff'].map((c) => <i key={c} style={{ background: c }} />)}</span>
      </div>
      <b className="tpl-lst__newcar-h">Комплектации</b>
      <div className="tpl-lst__chips">{['Elegance', 'Prestige', 'Luxe', '+ ещё 2'].map((c) => <span key={c}>{c}</span>)}</div>
      <button type="button" className="tpl-lst__newcar-btn" onClick={onClick}>{price}<small>{count}</small></button>
    </section>
  )
}

export type ListingPreset = 'cars' | 'loan' | 'new-cars' | 'commercial' | 'services' | 'moto' | 'parts' | 'parts-category' | 'tires' | 'dismantle' | 'shops' | 'accessories' | 'oils'

type Preset = { title: string; filter?: boolean; sort?: boolean; search?: string; sections?: ListingSection[]; card: SteppeCardProps; card2?: SteppeCardProps; banner?: boolean }
const car = (title: string, price: string, monthly: string | null, params: string, city = 'Алматы', extra: Partial<SteppeCardProps> = {}): SteppeCardProps =>
  ({ title, price, monthly: monthly ? { amount: monthly, term: '×60' } : undefined, params, city, photoCount: 15, date: '12 ноября', views: '178', likes: 8, ...extra })
const camry = car('Toyota Camry, 2021', '10 900 000 ₸', '318 877 ₸', 'Б/у седан • 2,5 л • бензин • КПП автомат • с пробегом 204 000 км • белый • металлик')
const engine = car('Двигатель на Toyota 2.4L/2.5L/3L/3.5L С УСТАНОВКОЙ', '253 500 ₸', '453 303 ₸', 'Б/у / Lexus RX 300 / RED/CREDIT/РАССРОЧКА 0/0/12 Контрактные двигатели и коробки прямиком из Японии', 'Усть-Каменогорск', { photoCount: 88, date: '15 минут назад', views: '1 095', likes: 4, promo: false })
const partCard = (title: string, price = '253 500 ₸') => ({ ...engine, title, price })

const presets: Record<ListingPreset, Preset> = {
  cars: { title: 'Машины', filter: true, sections: [{ title: 'Авто в кредит', badge: 'за 30 минут', count: '124 084' }, { title: 'Новые авто', count: '4 926' }, { title: 'Водный транспорт', count: '1 671' }, { title: 'Ремонт и Услуги', count: '4 926' }],
    card: camry, card2: car('Hyundai Tucson Prime, 2026', '14 790 000 ₸', null, 'новый кроссовер • 2 л • бензин • КПП автомат', 'Алматы', { labels: [{ text: 'Новая', kind: 'new' }, { text: 'От дилера' }], views: '304', likes: 10 }) },
  loan: { title: 'Авто в кредит', filter: true, sort: true, banner: true, card: camry, card2: car('Hyundai Palisade, 2023', '19 700 000 ₸', '575 176 ₸', 'Б/у кроссовер • 3.5 л • бензин • КПП автомат • с пробегом 67 000 км • чёрный', 'Астана') },
  'new-cars': { title: 'Новые авто', card: camry },
  commercial: { title: 'Коммерческие', filter: true, sections: [{ title: 'Грузовики', count: '6 638' }, { title: 'Прицепы и полуприцепы', count: '2 588' }, { title: 'Погрузчики', count: '2 411' }, { title: 'Тягачи', count: '2 022' }, { title: 'Краны и установки', count: '1 364' }, { title: 'Все категории' }],
    card: car('DAF XF 480', '23 000 000 ₸', '453 303 ₸', '2018 г. / тягач / 12.9 л / дизельный / 619 922 км / с пробегом / автоматическая', 'Усть-Каменогорск', { labels: [{ text: 'Новая', kind: 'new' }, { text: 'Проверенный дилер' }], date: '15 минут назад', views: '1 095', likes: 4 }) },
  services: { title: 'Ремонт и услуги', filter: true, sections: [{ title: 'Ремонт', count: '4 070' }, { title: 'Услуги', count: '2 000' }, { title: 'Тюнинг', count: '660' }, { title: 'Другое', count: '122' }],
    card: { title: 'Ремонт двигателя, Запчасти в наличии!', price: '', params: 'Диагностика и ремонт двигателей любой сложности. ЗАВЕДЕМ ЛЮБОЙ АВТОМОБИЛЬ!', city: 'Усть-Каменогорск', photoCount: 88, date: '15 минут назад', views: '1 095', likes: 4 } },
  moto: { title: 'Мототехника', filter: true, sections: [{ title: 'Мотоциклы', count: '3 070' }, { title: 'Мопеды и скутеры', count: '6 000' }, { title: 'Квадроциклы и багги', count: '860' }, { title: 'Снегоходы', count: '503' }, { title: 'Экипировка', count: '202' }, { title: 'Другое', count: '122' }],
    card: car('Yamaha MT-07 (FZ-07)', '2 800 000 ₸', '453 303 ₸', '2014 г. / 689 см³ / Б/у стритбайк / бензин / В продаже Yamaha MT-07 мотоцикл в хорошем техническом и эстетическом состоянии', 'Усть-Каменогорск', { labels: [{ text: 'Новая', kind: 'new' }], date: '15 минут назад', views: '1 095', likes: 4 }) },
  parts: { title: 'Запчасти', search: 'Поиск по всем категориям', sections: [{ title: 'Запчасти', count: '606 000', icon: true }, { title: 'Шины и диски', count: '200 000', icon: true }, { title: 'Авто на разбор', count: '86 000', icon: true }, { title: 'Магазины и авторазборы', count: '7 108', icon: true }, { title: 'Аксессуары и мультмедиа', count: '11 209', icon: true }, { title: 'Масла и автохимия', count: '600', icon: true }], card: engine },
  'parts-category': { title: 'Запчасти', search: 'Поиск по категории Запчасти', sections: [{ title: 'Автозапчасти', count: '606 000', icon: true }, { title: 'Запчасти на коммерческие', count: '5 050', icon: true }, { title: 'Мотозапчасти', count: '393', icon: true }], card: engine },
  tires: { title: 'Шины и диски', sections: [{ title: 'Шины', count: '54 039' }, { title: 'Диски', count: '32 581' }], card: partCard('Kumho ecowing es01 комплект 4 штуки') },
  dismantle: { title: 'Авто на разбор', filter: true, search: 'Поиск по категории Авто на разбор', card: partCard('Toyota Camry') },
  shops: { title: 'Магазины и авторазборы', search: 'Поиск по категории Магазины и авторазборы', sections: [{ title: 'Магазины запчастей и авторазборы', count: '7 498' }, { title: 'Магазины шин и дисков', count: '192' }], card: partCard('Toyota Camry') },
  accessories: { title: 'Аксессуары и мультимедиа', filter: true, search: 'Поиск по категории Аксессуары и мультимедиа', card: partCard('Чехол для сиденья (накидка) 4 штуки', '14 500 ₸') },
  oils: { title: 'Масла и автохимия', filter: true, search: 'Поиск по категории Масла и автохимия', card: partCard('Моторные и коробка масла для автомобилей') },
}

export interface ListingProps {
  preset?: ListingPreset
  /** hot — «Горячие предложения» под разделами (Хотлистинг); filters — выдача с фильтрами: счётчик, «Подписаться на поиск», VIP */
  results?: 'hot' | 'filters'
  state?: 'default' | 'offline' | 'skeleton'
  title?: string
  sections?: ListingSection[]
  cards?: SteppeCardProps[]
  /** Карусель «Вас могут заинтересовать» и промо своего объявления в выдаче */
  recommendations?: boolean
  ownAdPromo?: boolean
  onBack?: () => void
  onFilter?: () => void
  onSection?: (t: string) => void
  onCard?: (i: number) => void
  onRetry?: () => void
  onTab?: (t: 'main' | 'favorites' | 'messages' | 'profile') => void
}

/** Шаблон «Выдача / раздел каталога» Kolesa.kz (Steppe, 360 px). */
export function Listing({ preset = 'cars', results = 'hot', state = 'default', title, sections, cards, recommendations = true, ownAdPromo = true, onBack, onFilter, onSection, onCard, onRetry, onTab }: ListingProps) {
  const p = presets[preset]
  const right: ReactNode = p.filter
    ? <span className="tpl-lst__navr">{p.sort && <button type="button" aria-label="Сортировка"><Steppe.Icon name="sort" size={24} /></button>}<button type="button" onClick={onFilter}>Фильтр <Steppe.Icon name="filter-horizontal" size={24} /></button></span>
    : null
  const top = <Steppe.NavigationBar title={title ?? p.title} navigation="back" onNavigation={onBack} right={right} separator={false} />
  const bottom = <Steppe.BottomAppBar selected="main" onSelect={onTab} />
  const secs = sections ?? p.sections
  const list = cards ?? [p.card, p.card2 ?? p.card, p.card, p.card2 ?? p.card, p.card]
  const filters = results === 'filters' || preset === 'loan'

  if (state === 'skeleton') {
    return (
      <ScreenFrame className="st tpl-lst" top={top} bottom={bottom}>
        {[0, 1, 2].map((i) => <Steppe.Card key={i} skeleton title="" price="" />)}
      </ScreenFrame>
    )
  }
  return (
    <ScreenFrame className="st tpl-lst" top={top} bottom={bottom}>
      {p.search && <div className="tpl-lst__search"><Steppe.SearchField placeholder={p.search} /></div>}
      {preset === 'new-cars' ? (
        <>
          <button type="button" className="tpl-lst__brand"><Steppe.Icon name="cars-fill" size={28} /><span><b>Марка, модель</b><small>Более 124 024 объявлений</small></span><Steppe.Icon name="round-chevron-right-fill" size={20} /></button>
          <ListingNewCarCard onClick={() => onCard?.(0)} />
          <ListingNewCarCard title="Toyota RAV4" price="от 16 500 000 ₸" count="18 объявлений" />
        </>
      ) : (
        <>
          {!filters && secs && <ListingSections items={secs} onSection={onSection} />}
          {filters && (
            <div className="tpl-lst__count"><span>115 739 объявлений</span><button type="button"><Steppe.Icon name="bell" size={16} />Подписаться на поиск</button></div>
          )}
          {p.banner && <ListingLoanBanner />}
          {filters && preset !== 'loan' && <div className="tpl-lst__h tpl-lst__h--row">VIP-предложения<button type="button"><Steppe.Icon name="round-crown-fill" size={16} color="#f23d3d" />Стать VIP</button></div>}
          {!filters && <div className="tpl-lst__h">Горячие предложения</div>}
          {state === 'offline' ? (
            <div className="tpl-lst__offline"><span>Нет подключения к интернету</span><button type="button" onClick={onRetry}>Повторить</button></div>
          ) : (
            <div className="tpl-lst__feed">
              {list.slice(0, 2).map((c, i) => <Steppe.Card key={i} type={filters && preset !== 'loan' ? 'vip' : 'base'} {...c} onClick={() => onCard?.(i)} />)}
              {ownAdPromo && <ListingOwnAdPromo />}
              {list.slice(2, 3).map((c, i) => <Steppe.Card key={i} {...c} onClick={() => onCard?.(2)} />)}
              {recommendations && <ListingRecommendations />}
              {list.slice(3).map((c, i) => <Steppe.Card key={i} {...c} onClick={() => onCard?.(i + 3)} />)}
            </div>
          )}
        </>
      )}
    </ScreenFrame>
  )
}
