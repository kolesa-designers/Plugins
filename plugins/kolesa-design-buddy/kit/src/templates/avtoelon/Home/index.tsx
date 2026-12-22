// Шаблон «Главная» Avtoelon — «Avtoelon Templates» (iM2r6QMdLFM83tmmKtewFf), страница «Главная»,
// компонент «Главная» 2139:11189 (ключ d575e706d4d85b966be0349c28d6b79af8befef7, id каталога home/glavnaya), 360×6982.
// Оси Figma (boolean): «Последние поиски» → lastSearch, «Блок промоутинга» → promo, «Баннер розыгрыша» → raffle.
// Собран на Steppe (NavigationBar, SearchField, Button, Label, Icon — как в макете) + блоки шаблона (_Section,
// _Shortcut, _Last Search, _Raffle Banner, _Title Container, _Advert Card, _VAS-блок, _Shortcut-2, Similares,
// Native ads, Dealer carousel, _Ads, _Bottom App Bar). Классы — с префиксом tpl-ae-.
// Фото и иллюстрации выгружены из Figma в ../assets (ae-*); подключаются только с этим шаблоном.
// Обзоры от дилеров (videos) — заглушки: в макете кадры с вшитыми подписями.
import type { ReactNode } from 'react'
import * as Steppe from '../../../steppe'
import { ScreenFrame, Photo } from '../../shared'
import '../../shared.css'
import './styles.css'
import artSec1 from '../assets/ae-sec-1.png'
import artSec2 from '../assets/ae-sec-2.png'
import artSec3 from '../assets/ae-sec-3.png'
import artSec4 from '../assets/ae-sec-4.png'
import artSec5 from '../assets/ae-sec-5.png'
import artShort1 from '../assets/ae-short-1.png'
import artShort2 from '../assets/ae-short-2.png'
import artShort3 from '../assets/ae-short-3.png'
import artShort4 from '../assets/ae-short-4.png'
import artShort5 from '../assets/ae-short-5.png'
import artShort6 from '../assets/ae-short-6.png'
import artShort7 from '../assets/ae-short-7.png'
import artShort8 from '../assets/ae-short-8.png'
import artShort9 from '../assets/ae-short-9.png'
import artShort10 from '../assets/ae-short-10.png'
import artShort11 from '../assets/ae-short-11.png'
import artOffer1 from '../assets/ae-offer-1.png'
import artOffer2 from '../assets/ae-offer-2.png'
import artOffer3 from '../assets/ae-offer-3.png'
import logo1 from '../assets/ae-logo-1.png'
import logo2 from '../assets/ae-logo-2.png'
import artRaffle from '../assets/ae-raffle.png'
import photoAd1 from '../assets/ae-ad-1.jpg'
import photoAd2 from '../assets/ae-ad-2.jpg'
import photoAd3 from '../assets/ae-ad-3.jpg'
import photoAd4 from '../assets/ae-ad-4.jpg'
import photoAd5 from '../assets/ae-ad-5.jpg'
import photoAd6 from '../assets/ae-ad-6.jpg'
import photoAd7 from '../assets/ae-ad-7.jpg'
import photoAd8 from '../assets/ae-ad-8.jpg'
import photoAd9 from '../assets/ae-ad-9.jpg'
import photoAd10 from '../assets/ae-ad-10.jpg'
import photoAd11 from '../assets/ae-ad-11.jpg'
import photoAd12 from '../assets/ae-ad-12.jpg'
import photoAd13 from '../assets/ae-ad-13.jpg'
import photoCar1 from '../assets/ae-car-1.jpg'
import photoCar2 from '../assets/ae-car-2.jpg'
import photoCar3 from '../assets/ae-car-3.jpg'
import photoCar4 from '../assets/ae-car-4.jpg'
import photoCar5 from '../assets/ae-car-5.jpg'
import photoVas from '../assets/ae-vas.jpg'
import photoNative from '../assets/ae-native.jpg'
import photoBanner from '../assets/ae-ad-banner.jpg'

/* ───────── Типы данных ───────── */

export type AvtoelonVas = 'vip' | 'alo' | 'zor'

export interface AvtoelonAd {
  title: string
  /** Цена без валюты: «3 200» */
  price: string
  /** Валюта (_Price Currency: som | y.e.) */
  currency?: string
  /** _New Adv: «Новое объявление» */
  isNew?: boolean
  /** _Label рядом с ценой: «Торг есть» */
  bargain?: string
  /** _VAS Badge на фото */
  vas?: AvtoelonVas
  photoCount?: number
  year?: string
  /** Пробег — у частных объявлений */
  mileage?: string
  /** Коробка — у дилерских вместо пробега */
  transmission?: string
  fuel?: string
  city?: string
  /** _Label в футере: «Официальный дилер» */
  dealer?: string
  date?: string
  views?: string
  phone?: string
  image?: string
}

export interface AvtoelonSectionItemData { title: string; image?: string; primary?: boolean; badge?: string }
export interface AvtoelonShortcutData { title: ReactNode; background?: string; dark?: boolean; image?: string }
export interface AvtoelonLastSearchData { title: string; subtitle: string; more?: string; logo?: string; count?: number }
export interface AvtoelonVideoData { title: string; image?: string }
export interface AvtoelonDealerCarData { model: string; price: string; label: string; labelStrong?: boolean; description: string; image?: string }

/* ───────── Данные из макета ───────── */

export const avtoelonHomeDefaults = {
  sections: [
    { title: 'Подать', primary: true, badge: 'бесплатно' },
    { title: 'Машины', image: artSec1 }, { title: 'Официальные дилеры', image: artSec2 }, { title: 'Грузовики', image: artSec3 },
    { title: 'Спецтехника', image: artSec4 }, { title: 'Автозапчасти', image: artSec5 },
  ] as AvtoelonSectionItemData[],
  shortcuts: [
    { title: 'Честная рассрочка', background: '#dbecff', image: artShort1 },
    { title: '0% рассрочка', background: '#dbecff', image: artShort2 },
    { title: 'Рассрочка от Chery', background: '#dbecff', image: artShort3 },
    { title: 'Автокредит от 0%', background: '#dbecff', image: artShort4 },
    { title: <>0% на M6<br />и Jolion</>, background: '#dbecff', image: artShort5 },
    { title: 'Машины на базарах', dark: true, image: artShort6 },
    { title: 'Отличная цена', background: 'var(--st-success-container-default)', image: artShort7 },
    { title: 'Аренда с выкупом', background: 'var(--st-warning-container-default)', image: artShort8 },
    { title: 'Проданные машины', background: '#e9f2fb', image: artShort9 },
    { title: 'До 8000 y.e.', background: '#e9f2fb', image: artShort10 },
    { title: 'До 12000 y.e.', background: '#e9f2fb', image: artShort11 },
  ] as AvtoelonShortcutData[],
  lastSearches: [
    { title: 'Chevrolet Cobalt', subtitle: 'Ташкентская область', more: ', ещё +1', count: 8, logo: logo1 },
    { title: 'Daewoo', subtitle: 'Весь Узбекистан', more: ', ещё +1', logo: logo2 },
  ] as AvtoelonLastSearchData[],
  region: 'Ташкент и Ташкентская область',
  ads: [
    { title: 'Chevrolet Matiz Best, 3 позиция', price: '3 200', isNew: true, vas: 'vip', year: '2015', mileage: '197 000', fuel: 'Бензин', city: 'Ташкент', image: photoAd1 },
    { title: 'Chevrolet Damas', price: '7 300', isNew: true, bargain: 'Торг есть', vas: 'alo', year: '2024', mileage: '13 700', fuel: 'Бензин', city: 'Пешкунский район', image: photoAd2 },
    { title: 'BMW X5', price: '67 500', vas: 'vip', year: '2022', transmission: 'Автомат', fuel: 'Бензин', city: 'Ташкент', dealer: 'Официальный дилер', image: photoAd3 },
    { title: 'Chevrolet Cobalt, 3 позиция', price: '7 500', isNew: true, vas: 'vip', year: '2015', mileage: '81 000', fuel: 'Газ-бензин', city: 'Ташкент', image: photoAd4 },
    { title: 'Toyota RAV 4', price: '15 000', isNew: true, vas: 'vip', year: '2012', mileage: '140 000', fuel: '—', city: 'Ташкент', image: photoAd5 },
    { title: 'BYD Song Pro DM-i', price: '24 000', vas: 'vip', year: '2024', transmission: 'Автомат', fuel: 'Бензин', city: 'Ташкент', dealer: 'Официальный дилер', image: photoAd6 },
    { title: 'Chevrolet Traverse', price: '44 700', isNew: true, vas: 'zor', year: '2023', mileage: '24 000', fuel: 'Бензин', city: 'Ташкент', image: photoAd7 },
    { title: 'Kia K5', price: '23 700', vas: 'vip', year: '2023', transmission: 'Автомат', fuel: 'Бензин', city: 'Ташкент', dealer: 'Официальный дилер', image: photoAd8 },
    { title: 'Chevrolet Nexia 2, 4 позиция SOHC', price: '4 200', isNew: true, vas: 'zor', year: '2015', mileage: '181 500', fuel: 'Бензин', city: 'Ташкент', image: photoAd9 },
    { title: 'Hyundai Palisade', price: '64 900', isNew: true, vas: 'vip', year: '2025', mileage: '23 000', fuel: 'Бензин', city: 'Ташкент', image: photoAd10 },
    { title: 'Geely Monjaro', price: '44 207', vas: 'vip', year: '2026', transmission: 'Автомат', fuel: '—', city: 'Ташкент', dealer: 'Официальный дилер', image: photoAd11 },
    { title: 'Chery Tiggo 8 Pro Max', price: '22 938', isNew: true, vas: 'vip', year: '2022', mileage: '45 500', fuel: '—', city: 'Ташкент', image: photoAd12 },
    { title: 'Geely EX5', price: '31 821', vas: 'vip', year: '2026', transmission: 'Автомат', fuel: '—', city: 'Ташкент', dealer: 'Официальный дилер', image: photoAd13 },
  ] as AvtoelonAd[],
  videos: Array.from({ length: 5 }, () => ({ title: 'Chery Tiggo 7 Pro' })) as AvtoelonVideoData[],
  offers: [
    { title: <>LI кредит<br />от 2%</>, image: artOffer1 },
    { title: 'Автокредит от 0%', image: artOffer2 },
    { title: <>Рассрочка 0%<br />от Geely</>, image: artOffer3 },
  ] as AvtoelonShortcutData[],
  dealerCars: [
    { model: 'Chery Tiggo 4', price: 'от 20 000 у.е.', label: 'от 10,2 млн сум/мес', labelStrong: true, description: '1,4 л., 149 л.с., автомат, полный привод', image: photoCar1 },
    { model: 'Chery Tiggo 4 Pro', price: 'от 20 000 у.е.', label: 'от 10,2 млн сум/мес', labelStrong: true, description: '1,4 л., 149 л.с., автомат, полный привод', image: photoCar2 },
    { model: 'Chery Tiggo 8', price: 'от 20 000 у.е.', label: 'Доступен в кредит', description: '1,4 л., 149 л.с., автомат, полный привод', image: photoCar3 },
    { model: 'Hyundai Elantra', price: 'от 20 000 у.е.', label: 'Доступен в кредит', description: '1,4 л., 149 л.с., автомат, полный привод', image: photoCar4 },
    { model: 'Hyundai Sonata', price: 'от 20 000 у.е.', label: 'Доступен в кредит', description: '1,4 л., 149 л.с., автомат, полный привод', image: photoCar5 },
  ] as AvtoelonDealerCarData[],
  pinned: '🤬 За что ГАИ может забрать права',
}

/* ───────── Блоки ───────── */

/** _Navigation bar (392:13581, State=Default): статус-бар, логотип Avtoelon, ссылка «Новости». */
export function AvtoelonNavBar({ link = 'Новости', onLink }: { link?: string; onLink?: () => void }) {
  return (
    <div className="tpl-ae-nav">
      <Steppe.NavigationBar logo="avtoelon" navigation="none" separator={false} right={{ link, onClick: onLink }} />
    </div>
  )
}

/** _Section Item (392:10820): плитка раздела 104×64. Type=Поставить → primary. */
export function AvtoelonSectionItem({ title, image, primary, badge, onClick }: AvtoelonSectionItemData & { onClick?: () => void }) {
  return (
    <button type="button" className={`tpl-ae-sec${primary ? ' tpl-ae-sec--primary' : ''}`} onClick={onClick}>
      <span className="tpl-ae-sec__title">{title}</span>
      {primary ? (
        <>
          {badge && <span className="tpl-ae-sec__badge">{badge}</span>}
          <span className="tpl-ae-sec__add"><Steppe.Icon name="add-circle-fill" size={24} color="var(--st-fg-inverse-default)" /></span>
        </>
      ) : image && <img className="tpl-ae-sec__img" src={image} alt="" />}
    </button>
  )
}

/** _Section (392:10889): сетка разделов 3×2. */
export function AvtoelonSections({ items = avtoelonHomeDefaults.sections, onSelect }: { items?: AvtoelonSectionItemData[]; onSelect?: (title: string) => void }) {
  return (
    <div className="tpl-ae-secs">
      {items.map((it, i) => <AvtoelonSectionItem key={i} {...it} onClick={() => onSelect?.(it.title)} />)}
    </div>
  )
}

/** _Title Container (1208:54959): Type=Default — заголовок блока; Type=Local Listing — «99+ новых объявлений в» + регион. */
export function AvtoelonSectionHeader({ title, type = 'default', region, onRegion }: {
  title: ReactNode; type?: 'default' | 'local-listing'; region?: string; onRegion?: () => void
}) {
  if (type === 'local-listing') return (
    <div className="tpl-ae-head tpl-ae-head--local">
      <span className="tpl-ae-head__title">{title}</span>
      <button type="button" className="tpl-ae-head__region" onClick={onRegion}>
        <span>{region}</span><Steppe.Icon name="caret-down" size={24} color="var(--st-accent-default)" />
      </button>
    </div>
  )
  return <div className="tpl-ae-head"><span className="tpl-ae-head__title">{title}</span></div>
}

/** _Shortcut Item (392:11222): плитка 80×80 с текстом и иллюстрацией. */
export function AvtoelonShortcut({ title, background = '#dbecff', dark, image, onClick }: AvtoelonShortcutData & { onClick?: () => void }) {
  return (
    <button type="button" className={`tpl-ae-short${dark ? ' tpl-ae-short--dark' : ''}`} style={dark ? undefined : { background }} onClick={onClick}>
      {image && <img className="tpl-ae-short__img" src={image} alt="" />}
      <span className="tpl-ae-short__title">{title}</span>
    </button>
  )
}

/** _Shortcut (411:7893): «Находите быстрее» — горизонтальный ряд плиток. */
export function AvtoelonShortcuts({ title = 'Находите быстрее', items = avtoelonHomeDefaults.shortcuts, onSelect }: {
  title?: ReactNode; items?: AvtoelonShortcutData[]; onSelect?: (i: number) => void
}) {
  return (
    <section className="tpl-ae-block">
      <AvtoelonSectionHeader title={title} />
      <div className="tpl-ae-row">{items.map((it, i) => <AvtoelonShortcut key={i} {...it} onClick={() => onSelect?.(i)} />)}</div>
    </section>
  )
}

/** _🧰Last Search Card (399:7835): логотип марки со счётчиком новых, название, регион. */
export function AvtoelonLastSearchCard({ title, subtitle, more, logo, count, onClick }: AvtoelonLastSearchData & { onClick?: () => void }) {
  return (
    <button type="button" className="tpl-ae-last" onClick={onClick}>
      <span className="tpl-ae-last__logo">
        {logo ? <img src={logo} alt="" /> : <span className="tpl-ae-last__ph" aria-hidden />}
        {count != null && <span className="tpl-ae-last__count">{count}</span>}
      </span>
      <span className="tpl-ae-last__text">
        <span className="tpl-ae-last__title">{title}</span>
        <span className="tpl-ae-last__sub">{subtitle}{more}</span>
      </span>
    </button>
  )
}

/** _Last Search (411:7906): «Вы искали». */
export function AvtoelonLastSearch({ title = 'Вы искали', items = avtoelonHomeDefaults.lastSearches, onSelect }: {
  title?: ReactNode; items?: AvtoelonLastSearchData[]; onSelect?: (i: number) => void
}) {
  return (
    <section className="tpl-ae-block">
      <AvtoelonSectionHeader title={title} />
      <div className="tpl-ae-row">{items.map((it, i) => <AvtoelonLastSearchCard key={i} {...it} onClick={() => onSelect?.(i)} />)}</div>
    </section>
  )
}

/** _Raffle Banner (4107:8743, State=До регистрации): «Выиграйте Volkswagen» + «Участвовать». */
export function AvtoelonRaffleBanner({ title = 'Выиграйте Volkswagen', button = 'Участвовать', image = artRaffle, onClick }: {
  title?: ReactNode; button?: string; image?: string; onClick?: () => void
}) {
  return (
    <section className="tpl-ae-raffle">
      {image && <img className="tpl-ae-raffle__img" src={image} alt="" />}
      <div className="tpl-ae-raffle__text">{title}</div>
      <div className="tpl-ae-raffle__btn">
        <Steppe.Button label={button} color="red-kaspi" fill className="tpl-ae-btn-red" onClick={onClick} />
      </div>
    </section>
  )
}

const VAS_TEXT: Record<AvtoelonVas, string> = { vip: 'VIP', alo: 'A’LO', zor: 'ZO’R' }

/** _VAS Badge: угловой треугольник на фото (VIP — красный, ZO’R — жёлтый, A’LO — серый). */
export function AvtoelonVasBadge({ type }: { type: AvtoelonVas }) {
  return <span className={`tpl-ae-vas tpl-ae-vas--${type}`}><span>{VAS_TEXT[type]}</span></span>
}

function Spec({ icon, color, children }: { icon: string; color?: string; children: ReactNode }) {
  return <div className="tpl-ae-spec"><Steppe.Icon name={icon} size={24} color={color} /><span>{children}</span></div>
}

/** _Advert Card: карточка объявления ленты — цена в у.е./сум, фото с VAS-бейджем, параметры, «Позвонить продавцу». */
export function AvtoelonAdCard({
  title, price, currency = 'у.е.', isNew, bargain, vas, photoCount = 22, year, mileage, transmission, fuel, city,
  dealer, date = '26 сентября', views = '310 239', phone = '+998 90 ***', image, liked, onClick, onLike, onCall,
}: AvtoelonAd & { liked?: boolean; onClick?: () => void; onLike?: () => void; onCall?: () => void }) {
  return (
    <article className="tpl-ae-ad">
      <div className="tpl-ae-ad__head" onClick={onClick}>
        {isNew && (
          <div className="tpl-ae-ad__new"><Steppe.Icon name="round-fire-fill-custom1" size={18} /><span>Новое объявление</span></div>
        )}
        <div className="tpl-ae-ad__title">{title}</div>
        <div className="tpl-ae-ad__price">
          <span>{price} {currency}</span>
          {bargain && <span className="tpl-ae-bargain"><Steppe.Label label={bargain} type="warning" /></span>}
        </div>
        <button type="button" className="tpl-ae-ad__like" aria-label="В избранное" onClick={(e) => { e.stopPropagation(); onLike?.() }}>
          <Steppe.Icon name={liked ? 'like-fill' : 'like'} size={24} color="var(--st-accent-default)" />
        </button>
      </div>
      <div className="tpl-ae-ad__body" onClick={onClick}>
        <div className="tpl-ae-ad__photo">
          <Photo src={image} width={170} height={120} radius={8} />
          {vas && <AvtoelonVasBadge type={vas} />}
          <span className="tpl-ae-ad__count"><Steppe.Icon name="photo-camera-fill" size={16} color="var(--st-fg-inverse-default)" />{photoCount}</span>
        </div>
        <div className="tpl-ae-ad__specs">
          {year && <Spec icon="calendar" color="var(--st-error-default)">{year} г.</Spec>}
          {mileage ? <Spec icon="wheel">{mileage} км.</Spec> : transmission && <Spec icon="transmission">{transmission}</Spec>}
          {fuel && <Spec icon="gas-station">{fuel}</Spec>}
          {city && <Spec icon="geo-fill" color="var(--st-error-default)">{city}</Spec>}
        </div>
      </div>
      <div className="tpl-ae-ad__call">
        <Steppe.Button label={`Позвонить продавцу ${phone}`} icon="call" color="green" priority="secondary" size="m" fill className="tpl-ae-btn-call" onClick={onCall} />
      </div>
      <div className="tpl-ae-ad__foot">
        {dealer && <Steppe.Label label={dealer} type="success" />}
        <div className="tpl-ae-ad__meta">
          <span>{date}</span>
          <span className="tpl-ae-ad__views"><span className="tpl-ae-ad__eye"><Steppe.Icon name="eye" size={16} color="#6f7a8d" /></span>{views}</span>
        </div>
      </div>
    </article>
  )
}

/** Similares: «Обзоры от официальных дилеров» — видео-карусель 132×233 + «Показать всё». */
export function AvtoelonVideoReviews({ title = 'Обзоры от официальных дилеров', items = avtoelonHomeDefaults.videos, onSelect, onAll }: {
  title?: ReactNode; items?: AvtoelonVideoData[]; onSelect?: (i: number) => void; onAll?: () => void
}) {
  return (
    <section className="tpl-ae-videos">
      <div className="tpl-ae-videos__title">{title}</div>
      <div className="tpl-ae-row tpl-ae-row--top">
        {items.map((v, i) => (
          <button key={i} type="button" className="tpl-ae-video" onClick={() => onSelect?.(i)}>
            <Photo src={v.image} width={132} height={233} radius={12} />
            <span className="tpl-ae-video__play"><Steppe.Icon name="play-fill" size={20} color="var(--st-fg-inverse-default)" /></span>
            <span className="tpl-ae-video__name">{v.title}</span>
          </button>
        ))}
        <button type="button" className="tpl-ae-all tpl-ae-all--video" onClick={onAll}>
          <span className="tpl-ae-all__circle"><Steppe.Icon name="arrow-right" size={24} color="var(--st-accent-default)" /></span>
          <span className="tpl-ae-all__text">Показать всё</span>
        </button>
      </div>
    </section>
  )
}

/** _VAS-блок (927:18702): «Получите больше просмотров» — превью своего объявления + «Рекламировать объявление». */
export function AvtoelonVasBlock({
  title = 'Получите больше просмотров', adTitle = 'Chevrolet Cobalt, 3 позиция', price = '420', currency = 'млн сум',
  button = 'Рекламировать объявление', image = photoVas, onClick,
}: { title?: ReactNode; adTitle?: string; price?: string; currency?: string; button?: string; image?: string; onClick?: () => void }) {
  return (
    <section className="tpl-ae-vasblock">
      <AvtoelonSectionHeader title={title} />
      <div className="tpl-ae-vasblock__content">
        <div className="tpl-ae-vasblock__card">
          <Photo src={image} width={130} height={96} radius={8} />
          <div className="tpl-ae-vasblock__info">
            <span className="tpl-ae-vasblock__name">{adTitle}</span>
            <span className="tpl-ae-vasblock__price">{price} {currency}</span>
          </div>
        </div>
        <Steppe.Button label={button} fill onClick={onClick} />
      </div>
    </section>
  )
}

/** _Shortcut-2 Item (926:17462): плитка предложения 96×120. */
export function AvtoelonOffer({ title, background = '#dbecff', image, onClick }: AvtoelonShortcutData & { onClick?: () => void }) {
  return (
    <button type="button" className="tpl-ae-offer" style={{ background }} onClick={onClick}>
      {image && <img className="tpl-ae-offer__img" src={image} alt="" />}
      <span className="tpl-ae-offer__title">{title}</span>
    </button>
  )
}

/** _Shortcut-2 (926:17597): «Предложения для вас». */
export function AvtoelonOffers({ title = 'Предложения для вас', items = avtoelonHomeDefaults.offers, onSelect }: {
  title?: ReactNode; items?: AvtoelonShortcutData[]; onSelect?: (i: number) => void
}) {
  return (
    <section className="tpl-ae-block">
      <AvtoelonSectionHeader title={title} />
      <div className="tpl-ae-row">{items.map((it, i) => <AvtoelonOffer key={i} {...it} onClick={() => onSelect?.(i)} />)}</div>
    </section>
  )
}

/** Native ads: нативная реклама в ленте — заголовок-ссылка, цена, фото с лейблом «Реклама», текст, домен. */
export function AvtoelonNativeAd({
  title = 'Листогибочный станок - от 480 00 ₸', price = '480 000 ₸',
  text = 'Самый удобный листогибочный станок зависит от задач, но в ценовом диапазоне ', more = 'Подробнее',
  domain = 'trubogib.info', label = 'Реклама', image = photoNative, onClick, onMenu,
}: { title?: string; price?: string; text?: string; more?: string; domain?: string; label?: string; image?: string; onClick?: () => void; onMenu?: () => void }) {
  return (
    <section className="tpl-ae-native" onClick={onClick}>
      <div className="tpl-ae-native__head">
        <span className="tpl-ae-native__title">{title}</span>
        <span className="tpl-ae-native__price">{price}</span>
        <button type="button" className="tpl-ae-native__menu" aria-label="Меню" onClick={(e) => { e.stopPropagation(); onMenu?.() }}>
          <Steppe.Icon name="menu-point-vertical" size={20} color="var(--st-fg-muted)" />
        </button>
      </div>
      <div className="tpl-ae-native__data">
        <div className="tpl-ae-native__img">
          <Photo src={image} width={152} height={108} radius={8} />
          <span className="tpl-ae-native__label">{label}</span>
        </div>
        <div className="tpl-ae-native__text"><span>{text}</span><span className="tpl-ae-native__more">{more}</span></div>
      </div>
      <div className="tpl-ae-native__domain">{domain}</div>
    </section>
  )
}

/** Dealer carousel: «Похожие машины · в кредит» от официальных дилеров. */
export function AvtoelonDealerCarousel({
  title = 'Похожие машины', label = 'в кредит', subtitle = 'От официальных дилеров',
  cars = avtoelonHomeDefaults.dealerCars, onSelect, onAll,
}: { title?: string; label?: string; subtitle?: string; cars?: AvtoelonDealerCarData[]; onSelect?: (i: number) => void; onAll?: () => void }) {
  return (
    <section className="tpl-ae-dealers">
      <div className="tpl-ae-dealers__head">
        <div className="tpl-ae-dealers__title"><span>{title}</span>{label && <span className="tpl-ae-dealers__label">{label}</span>}</div>
        <div className="tpl-ae-dealers__sub">{subtitle}</div>
      </div>
      <div className="tpl-ae-dealers__list">
        {cars.map((c, i) => (
          <button key={i} type="button" className="tpl-ae-car" onClick={() => onSelect?.(i)}>
            <span className="tpl-ae-car__img">
              <Photo src={c.image} width={160} height={120} radius={8} />
              <span className={`tpl-ae-car__label${c.labelStrong ? ' tpl-ae-car__label--strong' : ''}`}>{c.label}</span>
            </span>
            <span className="tpl-ae-car__price">{c.price}</span>
            <span className="tpl-ae-car__model">{c.model}</span>
            <span className="tpl-ae-car__desc">{c.description}</span>
          </button>
        ))}
        <button type="button" className="tpl-ae-all tpl-ae-all--dealer" onClick={onAll}>
          <span className="tpl-ae-all__circle tpl-ae-all__circle--s"><Steppe.Icon name="arrow-right" size={32} color="var(--st-accent-default)" /></span>
          <span className="tpl-ae-all__text tpl-ae-all__text--s">Показать все</span>
        </button>
      </div>
    </section>
  )
}

/** _Ads (926:18404): рекламный баннер 328×273. */
export function AvtoelonAdBanner({ image = photoBanner, onClick }: { image?: string; onClick?: () => void }) {
  return <section className="tpl-ae-banner" onClick={onClick}><Photo src={image} width="100%" height="auto" style={{ aspectRatio: '328 / 273' }} radius={6} /></section>
}

export type AvtoelonTab = 'main' | 'saved' | 'chat' | 'profile'

/** _Bottom App Bar (990:13430): закреплённый баннер, вкладки Avtoelon (Avtoelon.uz, Сохранённое, Подать, Чат, Кабинет), gesture bar. */
export function AvtoelonBottomBar({ pinned = avtoelonHomeDefaults.pinned, selectedTab = 'main', onTab, onAdd, onPinned }: {
  pinned?: ReactNode | false; selectedTab?: AvtoelonTab; onTab?: (t: AvtoelonTab) => void; onAdd?: () => void; onPinned?: () => void
}) {
  const tab = (id: AvtoelonTab, icon: string, label: string, fill = icon) => {
    const on = id === selectedTab
    return (
      <button key={id} type="button" className={`st-tab${on ? ' st-tab--on' : ''}`} onClick={() => onTab?.(id)}>
        <span className="st-tab__icon"><Steppe.Icon name={on ? fill : icon} size={24} /></span>
        <span className="st-tab__label">{label}</span>
      </button>
    )
  }
  return (
    <div className="tpl-ae-bottom">
      {pinned !== false && <button type="button" className="tpl-ae-bottom__pinned" onClick={onPinned}><span>{pinned}</span></button>}
      <nav className="st st-bab tpl-ae-bottom__bar">
        {tab('main', 'home', 'Avtoelon.uz', 'home-fill')}
        {tab('saved', 'like', 'Сохранённое', 'like-fill')}
        <button type="button" className="st-tab st-tab--add" onClick={onAdd}>
          <Steppe.Icon name="add-circle-fill" size={32} color="var(--st-accent-default)" />
          <span className="st-tab__label">Подать</span>
        </button>
        {tab('chat', 'send-angle', 'Чат', 'send-angle-fill')}
        {tab('profile', 'profile', 'Кабинет', 'profile-fill')}
      </nav>
      <div className="tpl-ae-bottom__gesture"><span /></div>
    </div>
  )
}

/* ───────── Экран ───────── */

export interface AvtoelonHomeProps {
  /** «Последние поиски» */
  lastSearch?: boolean
  /** «Блок промоутинга» (_VAS-блок) */
  promo?: boolean
  /** «Баннер розыгрыша» */
  raffle?: boolean
  sections?: AvtoelonSectionItemData[]
  shortcuts?: AvtoelonShortcutData[]
  lastSearches?: AvtoelonLastSearchData[]
  region?: string
  /** 13 карточек ленты; вставки (обзоры, VAS, предложения, реклама, дилеры) стоят между ними, как в макете */
  ads?: AvtoelonAd[]
  videos?: AvtoelonVideoData[]
  offers?: AvtoelonShortcutData[]
  dealerCars?: AvtoelonDealerCarData[]
  pinned?: ReactNode | false
  selectedTab?: AvtoelonTab
  onTab?: (t: AvtoelonTab) => void
  onAdd?: () => void
  onNews?: () => void
  onSearch?: () => void
  onSection?: (title: string) => void
  onShortcut?: (i: number) => void
  onLastSearch?: (i: number) => void
  onRaffle?: () => void
  onRegion?: () => void
  onAd?: (i: number) => void
  onCall?: (i: number) => void
  onLike?: (i: number) => void
  onPromo?: () => void
  onOffer?: (i: number) => void
}

export function AvtoelonHome({
  lastSearch = true, promo = true, raffle = true,
  sections = avtoelonHomeDefaults.sections, shortcuts = avtoelonHomeDefaults.shortcuts,
  lastSearches = avtoelonHomeDefaults.lastSearches, region = avtoelonHomeDefaults.region,
  ads = avtoelonHomeDefaults.ads, videos = avtoelonHomeDefaults.videos, offers = avtoelonHomeDefaults.offers,
  dealerCars = avtoelonHomeDefaults.dealerCars, pinned = avtoelonHomeDefaults.pinned, selectedTab = 'main',
  onTab, onAdd, onNews, onSearch, onSection, onShortcut, onLastSearch, onRaffle, onRegion, onAd, onCall, onLike, onPromo, onOffer,
}: AvtoelonHomeProps) {
  const card = (i: number) => ads[i] && (
    <AvtoelonAdCard key={`ad${i}`} {...ads[i]} onClick={() => onAd?.(i)} onCall={() => onCall?.(i)} onLike={() => onLike?.(i)} />
  )
  // Порядок ленты «Hot Listing» из макета: 2 карточки → обзоры → VAS → 2 → предложения → 1 → нативка → 4 → дилеры → баннер → 1 → нативка → остальные.
  const rest = ads.slice(10).map((_, k) => card(10 + k))
  return (
    <ScreenFrame className="st tpl-ae" background="var(--st-neutral-container-soft)"
      bottom={<AvtoelonBottomBar pinned={pinned} selectedTab={selectedTab} onTab={onTab} onAdd={onAdd} />}>
      <div className="tpl-ae__layout">
        <div className="tpl-ae__top">
          <AvtoelonNavBar onLink={onNews} />
          <div className="tpl-ae__search" onClick={onSearch}><Steppe.SearchField placeholder="Поиск машин" /></div>
          <AvtoelonSections items={sections} onSelect={onSection} />
        </div>
        <AvtoelonShortcuts items={shortcuts} onSelect={onShortcut} />
        {lastSearch && <AvtoelonLastSearch items={lastSearches} onSelect={onLastSearch} />}
        {raffle && <AvtoelonRaffleBanner onClick={onRaffle} />}
        <div className="tpl-ae__feed">
          <div>
            <AvtoelonSectionHeader type="local-listing" title="99+ новых объявлений в" region={region} onRegion={onRegion} />
            {card(0)}
          </div>
          {card(1)}
          <AvtoelonVideoReviews items={videos} />
          {promo && <AvtoelonVasBlock onClick={onPromo} />}
          {card(2)}
          {card(3)}
          <AvtoelonOffers items={offers} onSelect={onOffer} />
          {card(4)}
          <AvtoelonNativeAd />
          {card(5)}
          {card(6)}
          {card(7)}
          {card(8)}
          <AvtoelonDealerCarousel cars={dealerCars} />
          <AvtoelonAdBanner />
          {card(9)}
          <AvtoelonNativeAd />
          {rest}
        </div>
      </div>
    </ScreenFrame>
  )
}
