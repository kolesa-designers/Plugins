// Шаблон «Главная страница» Krisha — «Krisha Templates 💛» (fwFOPg9iK9PGVonmaRmAcb), страница «Главная»,
// компонент «Главная страница» 7829:48579 (ключ 0cf01f89abf7b2ce1f1a70b90e3e51b288c8ed55, id каталога home/glavnaya-stranitsa), 360×780.
// Собран на Steppe (NavigationBar с логотипом Krisha, BottomAppBar product="krisha", Button, Label, Icon) — токены Krisha
// совпадают с --st-*. Блоки: .MainMenu_360 (10194:2958), 🟢 Ad Card (Type Resale | New Build, фото Small | Medium | Large),
// .Ads (6910:11223), Buttons Set. Классы — с префиксом tpl-kr-.
// Картинки выгружены из макета (assets/kr-*): 3D-иллюстрации меню и баннера — PNG 2x, фото ленты — JPG под размер слота 2x.
// Свою картинку можно передать пропом image; без картинки на месте иллюстрации — иконка Tanba, на месте фото — заглушка.
import type { ReactNode } from 'react'
import * as Steppe from '../../../steppe'
import { ScreenFrame, Photo } from '../../shared'
import '../../shared.css'
import './styles.css'
import artBuy from '../assets/kr-menu-buy.png'
import artRent from '../assets/kr-menu-rent.png'
import artNewBuildings from '../assets/kr-menu-new-buildings.png'
import artNews from '../assets/kr-card-news.png'
import artEstimate from '../assets/kr-card-estimate.png'
import artAgents from '../assets/kr-card-agents.png'
import artGuide from '../assets/kr-card-guide.png'
import artCalendar from '../assets/kr-banner-calendar.png'
import ad1 from '../assets/kr-ad-1.jpg'
import ad2 from '../assets/kr-ad-2.jpg'
import ad3 from '../assets/kr-ad-3.jpg'
import ad4 from '../assets/kr-ad-4.jpg'
import ad5 from '../assets/kr-ad-5.jpg'
import ad6 from '../assets/kr-ad-6.jpg'
import ad7 from '../assets/kr-ad-7.jpg'
import ad8 from '../assets/kr-ad-8.jpg'
import ad9 from '../assets/kr-ad-9.jpg'
import adBanner from '../assets/kr-ad-banner.jpg'

/* ───────── Типы ───────── */

/** Метка продавца (.Ad Label): Owner | Krisha Agent | New Build */
export type KrishaSeller = 'owner' | 'agent' | 'new-build'
/** Платные услуги (.Service Tag) — иконки Tanba */
export type KrishaService = 'top' | 'hot' | 'sale'

export interface KrishaAd {
  /** Цена с валютой: «49 900 000 ₸», «от 65 084 500 ₸» */
  price: string
  /** «3-комн. квартира · 65 м² · 9/16 этаж» */
  title: string
  address: string
  /** Город и район, серым */
  city: string
  /** ЖК под адресом (вторичка) */
  complex?: string
  /** Новостройка: «ЖК Arena City.Park · застройщик «BI Group»» — строка с застройщиком */
  builder?: { complex: string; developer: string }
  seller?: KrishaSeller
  /** Метки новостройки: Ипотека, Рассрочка, Акции */
  newBuildLabels?: ('mortgage' | 'installment' | 'promo')[]
  /** Размер фото: small 152×110 сбоку, medium 252×184 карусель, large 328×240 карусель */
  photo?: 'small' | 'medium' | 'large'
  photoCount?: number
  /** Метка «Срочно торг» на фото */
  urgent?: boolean
  date?: string
  views?: string
  services?: KrishaService[]
  /** Кнопки «Заказать звонок» / «Позвонить» (новостройки) */
  buttons?: boolean
  image?: string
}

export type KrishaFeedItem = KrishaAd | { banner: true; image?: string }

/* ───────── Данные из макета ───────── */

export const krishaHomeDefaults = {
  title: 'Горячие предложения в Казахстане',
  feed: [
    { price: '49 900 000 ₸', title: '3-комн. квартира · 65 м² · 9/16 этаж', address: 'Гоголя 62', city: 'Каскелен · Алматинская обл',
      seller: 'owner', photoCount: 15, date: '10 июня', views: '617', services: ['hot'], image: ad1 },
    { price: '43 500 000 ₸', title: '2-комн. квартира · 62 м² · 9/9 этаж', address: 'Нажимеденов', complex: 'ЖК Adam Armany', city: 'Астана · Алматы р-н',
      seller: 'agent', photoCount: 5, date: '10 июня', views: '102', services: ['hot', 'top'], image: ad2 },
    { price: 'от 65 084 500 ₸', title: '3-комн. квартира · 83.98 м²', address: 'мкр Дарабоз, Бауыржана Момышулы 11/12а', city: 'Алматы · Алатауский р-н',
      builder: { complex: 'Arena City.Park', developer: '«BI Group»' }, seller: 'new-build', newBuildLabels: ['mortgage', 'installment', 'promo'],
      photoCount: 11, date: '10 июня', views: '4 705', services: ['hot', 'top'], image: ad3 },
    { price: '53 000 000 ₸', title: '2-комн. квартира · 72.5 м² · 7/7 этаж', address: 'Е-35 — Сыганак', city: 'Астана · Нура р-н', complex: 'ЖК Шыгыс',
      seller: 'agent', photo: 'medium', date: '10 июня', views: '19', services: ['hot', 'top'], image: ad4 },
    { banner: true, image: adBanner },
    { price: 'от 98 508 000 ₸', title: '4-комн. квартира · 160 м²', address: 'Проспект Азаттык, 21/2', city: 'Атырау · Атырауская обл.',
      builder: { complex: 'Azattyk Avenue', developer: 'VelAr' }, seller: 'new-build', newBuildLabels: ['mortgage', 'installment', 'promo'],
      photo: 'large', buttons: true, date: '10 июня', views: '11 232', image: ad5 },
    { price: '26 200 000 ₸', title: '2-комн. квартира · 72 м² · 5/12 этаж', address: 'Чингиза Айтматова — Школа лицей 71', city: 'Астана · Нура р-н',
      seller: 'owner', photoCount: 9, date: '10 июня', views: '662', image: ad6 },
    { price: '79 000 000 ₸', title: '3-комн. квартира · 97.4 м² · 2/9 этаж', address: 'Шолом-Алейхема 5', city: 'Алматы · Бостандыкский р-н',
      seller: 'owner', photoCount: 23, date: '10 июня', views: '1 129', image: ad7 },
    { price: '28 900 000 ₸', title: '2-комн. квартира · 44 м² · 4/5 этаж', address: 'Назарбаева 32 — Райымбека 108', city: 'Алматы · Жетысуский р-н',
      seller: 'agent', photo: 'medium', date: '10 июня', views: '731', image: ad8 },
    { banner: true, image: adBanner },
    { price: '75 000 000 ₸', title: '3-комн. квартира · 70 м² · 1/3 этаж', address: 'Какимбек Салыкова 40 — Школа Tamos', city: 'Алматы · Медеуский р-н',
      seller: 'owner', photoCount: 10, date: '10 июня', views: '845', image: ad9 },
  ] as KrishaFeedItem[],
}

/* ───────── Шапка ───────── */

/** Navigation bar главной: логотип krisha.kz и выбор языка «Рус». */
export function KrishaNavBar({ lang = 'Рус', onLang }: { lang?: string; onLang?: () => void }) {
  return (
    <Steppe.NavigationBar logo="krisha" navigation="none" separator={false}
      right={<button type="button" className="tpl-kr-lang" onClick={onLang}>{lang}<Steppe.Icon name="chevron-down-small" size={24} /></button>} />
  )
}

/* ───────── .MainMenu_360 ───────── */

const Art = ({ image, icon, size = 44 }: { image?: string; icon: string; size?: number }) =>
  image ? <img src={image} alt="" className="tpl-kr-art__img" />
    : <span className="tpl-kr-art__icon"><Steppe.Icon name={icon} size={size} color="var(--st-accent-default)" /></span>

export interface KrishaMenuItem { title: ReactNode; icon: string; image?: string }

/** .MainMenu_360 (10194:2958, ключ f7583711…): бенто Купить / Арендовать / Новостройки, малые плитки и баннер посуточной аренды. */
export function KrishaMainMenu({
  tiles = [
    { title: 'Купить', icon: 'home', image: artBuy }, { title: 'Арендовать', icon: 'sofa', image: artRent },
    { title: 'Новостройки', icon: 'new-buildings', image: artNewBuildings },
  ],
  cards = [
    { title: 'Новости', icon: 'megaphone', image: artNews }, { title: 'Оценка', icon: 'calculator', image: artEstimate },
    { title: <>Крыша<br />Агенты</>, icon: 'krisha-agent', image: artAgents }, { title: 'Гид', icon: 'question-round', image: artGuide },
  ],
  banner = true, bannerImage = artCalendar, onTile, onCard, onBanner,
}: {
  tiles?: KrishaMenuItem[]; cards?: KrishaMenuItem[]
  /** Баннер «Бронируйте квартиру посуточно онлайн» */
  banner?: boolean; bannerImage?: string
  onTile?: (i: number) => void; onCard?: (i: number) => void; onBanner?: () => void
}) {
  return (
    <div className="st tpl-kr-menu">
      <div className="tpl-kr-menu__bento">
        {tiles.slice(0, 3).map((t, i) => (
          <button key={i} type="button" className={`tpl-kr-menu__tile tpl-kr-menu__tile--${i + 1}`} onClick={() => onTile?.(i)}>
            <span className="tpl-kr-menu__tile-title">{t.title}</span>
            <span className={`tpl-kr-art tpl-kr-menu__tile-art${t.image ? ' tpl-kr-menu__tile-art--img' : ''}`}><Art image={t.image} icon={t.icon} size={i === 2 ? 56 : 40} /></span>
          </button>
        ))}
      </div>
      <div className="tpl-kr-menu__cards">
        {cards.map((c, i) => (
          <button key={i} type="button" className="tpl-kr-menu__card" onClick={() => onCard?.(i)}>
            <span className={`tpl-kr-art tpl-kr-menu__card-art${c.image ? ' tpl-kr-menu__card-art--img' : ''}`}><Art image={c.image} icon={c.icon} size={32} /></span>
            <span className="tpl-kr-menu__card-title">{c.title}</span>
          </button>
        ))}
      </div>
      {banner && <KrishaBookingBanner image={bannerImage} onClick={onBanner} />}
    </div>
  )
}

/** Banner_OB_ru: «Бронируйте квартиру посуточно онлайн» + кнопка «Выбрать даты». */
export function KrishaBookingBanner({ title = <>Бронируйте квартиру<br />посуточно онлайн</>, button = 'Выбрать даты', image = artCalendar, onClick }: {
  title?: ReactNode; button?: string; image?: string; onClick?: () => void
}) {
  return (
    <div className="tpl-kr-banner">
      <span className="tpl-kr-banner__title">{title}</span>
      <span className="tpl-kr-banner__btn"><Steppe.Button label={button} size="s" onClick={onClick} /></span>
      <span className="tpl-kr-banner__circle" aria-hidden />
      <span className={`tpl-kr-art tpl-kr-banner__art${image ? ' tpl-kr-banner__art--img' : ''}`}><Art image={image} icon="calendar-check" size={56} /></span>
    </div>
  )
}

/* ───────── 🟢 Ad Card ───────── */

const sellerLabel: Record<KrishaSeller, ReactNode> = {
  owner: <Steppe.Label label="Хозяин недвижимости" type="alt-accent" />,
  agent: <Steppe.Label label="Крыша Агент" type="alt-accent" />,
  'new-build': <Steppe.Label label="Новостройка" type="success" />,
}

/** .Ad Label (6624:18124): Хозяин недвижимости | Крыша Агент | Новостройка. */
export const KrishaAdLabel = ({ seller }: { seller: KrishaSeller }) => <>{sellerLabel[seller]}</>

const nbLabel = {
  mortgage: <Steppe.Label key="m" label="Ипотека" type="alt-accent" />,
  installment: <span key="i" className="tpl-kr-label tpl-kr-label--blue">Рассрочка</span>,
  promo: <Steppe.Label key="p" label="Акции" type="success" />,
}

const serviceIcon: Record<KrishaService, string> = {
  top: 'round-top-fill-custom1', hot: 'round-fire-fill-custom1', sale: 'round-price-tag-fill-custom1',
}

/** Buttons Set новостройки: «Заказать звонок» и «Позвонить». */
export function KrishaButtonsSet({ onCallback, onCall }: { onCallback?: () => void; onCall?: () => void }) {
  return (
    <div className="tpl-kr-btns">
      <Steppe.Button label="Заказать звонок" color="white" priority="secondary-outline" onClick={onCallback} />
      <Steppe.Button label="Позвонить" color="green" onClick={onCall} />
    </div>
  )
}

/** 🟢 Ad Card (ключ 117ce49e…): объявление в ленте. Type Resale | New Build — по seller; фото Small | Medium | Large. */
export function KrishaAdCard({ ad, onClick, onCall, onCallback }: { ad: KrishaAd; onClick?: () => void; onCall?: () => void; onCallback?: () => void }) {
  const photo = ad.photo ?? 'small'
  const urgent = ad.urgent && <span className="tpl-kr-card__urgent"><Steppe.Label label="Срочно торг" type="alt-accent" /></span>
  const builder = ad.builder && (
    <p className="tpl-kr-card__builder"><span>ЖК {ad.builder.complex} ·</span> застройщик {ad.builder.developer}</p>
  )
  const info = (
    <div className="tpl-kr-card__info">
      <p className="tpl-kr-card__address">{ad.address}</p>
      {ad.complex && photo === 'small' && <p className="tpl-kr-card__line">{ad.complex}</p>}
      <p className="tpl-kr-card__line tpl-kr-card__line--muted">{ad.city}</p>
      {ad.complex && photo !== 'small' && <p className="tpl-kr-card__line">{ad.complex}</p>}
      {photo === 'large' && builder}
    </div>
  )
  const stats = (
    <div className="tpl-kr-card__stats">
      <span>{ad.date ?? '10 июня'}</span>
      {ad.views && <span className="tpl-kr-card__views"><Steppe.Icon name="eye" size={16} />{ad.views}</span>}
      {ad.services && ad.services.length > 0 && (
        <span className="tpl-kr-card__services">{ad.services.map((s) => <Steppe.Icon key={s} name={serviceIcon[s]} size={20} />)}</span>
      )}
    </div>
  )
  const seller = ad.seller && <div className="tpl-kr-card__labels">{sellerLabel[ad.seller]}</div>
  return (
    <div className="st tpl-kr-card" role="button" tabIndex={0} onClick={onClick}>
      <div className="tpl-kr-card__main">
        <div className="tpl-kr-card__header">
          <p className="tpl-kr-card__price">{ad.price}</p>
          <p className="tpl-kr-card__title">{ad.title}</p>
        </div>
        {ad.newBuildLabels && <div className="tpl-kr-card__labels">{ad.newBuildLabels.map((l) => nbLabel[l])}</div>}
      </div>
      {photo === 'small' ? (
        <div className="tpl-kr-card__row">
          <span className="tpl-kr-card__photo">
            <Photo src={ad.image} width={152} height={110} radius={10} />
            {urgent}
            {ad.photoCount != null && <span className="tpl-kr-card__count">{ad.photoCount}</span>}
          </span>
          {info}
        </div>
      ) : (
        <div className="tpl-kr-card__carousel">
          {[0, 1].map((i) => (
            <span key={i} className="tpl-kr-card__photo">
              <Photo src={ad.image} width={photo === 'large' ? 328 : 252} height={photo === 'large' ? 240 : 184} radius={10} />
              {i === 0 && urgent}
            </span>
          ))}
        </div>
      )}
      {photo === 'small' ? (
        <div className="tpl-kr-card__text">{builder}{seller}{ad.buttons ? null : stats}</div>
      ) : (
        <div className="tpl-kr-card__text">{seller}{photo === 'medium' && info}{photo === 'medium' && stats}</div>
      )}
      {ad.buttons && <KrishaButtonsSet onCall={onCall} onCallback={onCallback} />}
      {(ad.buttons || photo === 'large') && stats}
    </div>
  )
}

/** .Ads (6910:11223): рекламный баннер в ленте, картинка 328×234. */
export function KrishaAdBanner({ image, onClick }: { image?: string; onClick?: () => void }) {
  return (
    <div className="tpl-kr-ads" role="button" tabIndex={0} onClick={onClick}>
      <Photo src={image} height={234} radius={12} />
    </div>
  )
}

/* ───────── Экран ───────── */

export interface KrishaHomeProps {
  /** Заголовок над лентой */
  title?: string
  /** Лента: объявления и рекламные баннеры ({ banner: true }) */
  feed?: KrishaFeedItem[]
  lang?: string
  /** Баннер посуточной аренды в меню */
  bookingBanner?: boolean
  selectedTab?: Steppe.SteppeTab
  onTab?: (tab: Steppe.SteppeTab) => void
  onAdd?: () => void
  onLang?: () => void
  onTile?: (i: number) => void
  onCard?: (i: number) => void
  onBooking?: () => void
  onAd?: (i: number) => void
  onCall?: (i: number) => void
}

/** Главная Krisha: шапка, меню разделов, «Горячие предложения в Казахстане» и нижняя навигация. */
export function KrishaHome({
  title = krishaHomeDefaults.title, feed = krishaHomeDefaults.feed, lang, bookingBanner = true,
  selectedTab = 'main', onTab, onAdd, onLang, onTile, onCard, onBooking, onAd, onCall,
}: KrishaHomeProps) {
  return (
    <ScreenFrame className="st tpl-kr-home" background="var(--st-neutral-container-soft, #f3f6f8)"
      top={<KrishaNavBar lang={lang} onLang={onLang} />}
      bottom={<Steppe.BottomAppBar product="krisha" selected={selectedTab} onSelect={onTab} onAdd={onAdd} />}>
      <KrishaMainMenu banner={bookingBanner} onTile={onTile} onCard={onCard} onBanner={onBooking} />
      <h2 className="tpl-kr-home__title">{title}</h2>
      <div className="tpl-kr-home__feed">
        {feed.map((it, i) => 'banner' in it
          ? <KrishaAdBanner key={i} image={it.image} />
          : <KrishaAdCard key={i} ad={it} onClick={() => onAd?.(i)} onCall={() => onCall?.(i)} />)}
      </div>
    </ScreenFrame>
  )
}
