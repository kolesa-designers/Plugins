// Шаблон «Главная» — Templates 2.0 (y6jS12lk7TKj4gNIn0HyFx), страница «Главная», набор «Главная»
// (ключ 92869b7b7f4da23014a1de73eb51fa6ea45615b2, id каталога home/glavnaya).
// Оси Figma: State Default | Skeleton | Что-то пошло не так; Loan banner, MTZ promo, Price drop.
// В опубликованной библиотеке пока старая ось «Property 1» — в каталоге это publishedVariants.
// Собран из новой ДС (NavBar, CategoryCard, ProductCard, StepBar, StoriesGroup, TabBar, UnavailableState)
// + блоки шаблона (_Promo, _Podborka, _Recommendations, тултип снижения цены) на кнопках Steppe — как в макете.
import type { ReactNode } from 'react'
import {
  NavBar, CategoryCard, ProductCard, StepBar, StoriesGroup, TabBar, UnavailableState, Icon,
  type ProductCardProps, type TabItem,
} from '../../core-ui'
import * as Steppe from '../../steppe'
import { ScreenFrame, AndroidStatusBar, Photo, Ill } from '../shared'
import '../shared.css'
import './styles.css'
import catCars from '../assets/home-cars.png'
import catParts from '../assets/home-parts.png'
import catTrucks from '../assets/home-trucks.png'
import catCarLoan from '../assets/home-car-loan.png'
import catNewCars from '../assets/home-new-cars.png'
import catMoto from '../assets/home-moto.png'
import catWater from '../assets/home-water.png'
import catRepair from '../assets/home-repair.png'
import svcHistory from '../assets/home-car-history.png'
import svcValuation from '../assets/home-car-valuation.png'
import svcNews from '../assets/home-news.png'
import svcPlus from '../assets/home-kolesa-plus.png'
import storyFree from '../assets/story-free-posting.png'
import storyHyundai from '../assets/story-hyundai.jpg'
import clipboard from '../assets/clipboard.png'

export type HomeState = 'default' | 'skeleton' | 'error'

export interface HomeCategory { title: string; image?: string; isNew?: boolean }
export interface HomeRecommendation { title: string; price: string; loan?: string; params?: string; image?: string }

export interface HomeProps {
  state?: HomeState
  /** Loan banner: «Вам одобрен Автокредит» со StepBar */
  loanBanner?: boolean
  /** MTZ promo: промо своего объявления «Увеличить просмотры» */
  mtzPromo?: boolean
  /** Price drop: тултип «Продавец снизил цену авто» */
  priceDrop?: boolean
  /** Карточки ленты (по умолчанию — данные из макета) */
  cards?: ProductCardProps[]
  categories?: HomeCategory[]
  carousel?: HomeCategory[]
  services?: HomeCategory[]
  recommendations?: HomeRecommendation[]
  stories?: { label: string; image?: string; state?: 'new' | 'viewed' }[]
  tabs?: TabItem[]
  activeTab?: number
  onTab?: (i: number) => void
  onCategory?: (title: string) => void
  onCard?: (i: number) => void
  onLoan?: () => void
  onPromo?: () => void
  onPriceDrop?: () => void
  onPodborka?: () => void
  onRetry?: () => void
}

export const homeDefaults = {
  categories: [
    { title: 'Легковые авто', image: catCars }, { title: 'Коммер\u00adческие', image: catTrucks },
    { title: 'Запчасти, автотовары', image: catParts },
  ] as HomeCategory[],
  carousel: [
    { title: 'Авто в кредит', image: catCarLoan }, { title: 'Новые авто', image: catNewCars },
    { title: 'Мототехника', image: catMoto }, { title: 'Водный транспорт', image: catWater }, { title: 'Ремонт и услуги', image: catRepair },
  ] as HomeCategory[],
  services: [
    { title: 'История авто', image: svcHistory }, { title: 'Оценка авто', image: svcValuation },
    { title: 'Новости', image: svcNews }, { title: 'Kolesa Plus', image: svcPlus },
  ] as HomeCategory[],
  cards: [
    { title: 'Toyota Camry, 2021', price: '10 900 000 ₸', loan: { amount: '318 877 ₸', term: '×60' }, photoCount: 15, lines: ['Б/у седан • 2.5 л • бензин • 45 000 км', 'Алматы'] },
    { title: 'Hyundai Tucson Prime, 2026', price: '14 790 000 ₸', photoCount: 15, lines: ['новый кроссовер • 2 л • бензин • 4WD', 'Алматы'], badges: [{ text: 'Новая', kind: 'new' }, { text: 'От дилера', kind: 'neutral' }] },
    { title: 'Mercedes-Benz G 500, 2011', price: '20 000 000 ₸', photoCount: 15, lines: ['Б/у внедорожник • 5.5 л • бензин • 160 000 км', 'Усть-Каменогорск'], badges: [{ text: 'История авто', kind: 'blue' }] },
    { title: 'Hyundai Palisade, 2023', price: '19 700 000 ₸', loan: { amount: '575 176 ₸', term: '×60' }, photoCount: 15, lines: ['Б/у кроссовер • 3.5 л • бензин • 30 000 км', 'Астана'] },
    { title: 'Toyota Land Cruiser, 2008', price: '18 000 000 ₸', loan: { amount: '525 541 ₸', term: '×60' }, photoCount: 15, lines: ['Б/у внедорожник • 4 л • бензин • 250 000 км', 'Алматы'] },
    { title: 'ВАЗ (Lada) Lada 2121, 2011', price: '2 600 000 ₸', loan: { amount: '84 395 ₸', term: '×60' }, photoCount: 15, lines: ['Б/у кроссовер • 1.7 л • бензин • 120 000 км', 'Астана'] },
    { title: 'Zeekr 9X Hyper, 2026', price: '61 990 000 ₸', photoCount: 15, lines: ['На заказ • 2 л • бензин • 4WD', 'Алматы'], badges: [{ text: 'Новая', kind: 'new' }] },
    { title: 'Mercedes-Benz G 55 AMG, 2007', price: '14 000 000 ₸', loan: { amount: '364 060 ₸', term: '×60' }, photoCount: 15, lines: ['Б/у внедорожник • 5.5 л • бензин • 210 000 км', 'Алматы'] },
  ] as ProductCardProps[],
  recommendations: [
    { title: 'Toyota Corolla, 2007', price: '4 850 000 ₸', loan: '134 011 ₸', params: '1.6 л, механика' },
    { title: 'Hyundai Elantra, 2019', price: '8 300 000 ₸', loan: '229 352 ₸', params: '2 л, автомат' },
    { title: 'Kia Rio, 2020', price: '7 100 000 ₸', loan: '196 192 ₸', params: '1.6 л, автомат' },
    { title: 'Chevrolet Cobalt, 2022', price: '6 200 000 ₸', loan: '171 323 ₸', params: '1.5 л, автомат' },
  ] as HomeRecommendation[],
  stories: [
    { label: 'А если я добавлю техпаспорт?' }, { label: 'Бесплатная подача объявлений', image: storyFree },
    { label: 'Кроссоверы из салона до 15 млн', image: storyHyundai }, { label: 'Новый Maserati Grecale' },
  ],
  tabs: [
    { icon: 'kolesa', label: 'Kolesa.kz' }, { icon: 'like', label: 'Избранное' }, { icon: 'add', label: 'Подать', accent: true },
    { icon: 'message', label: 'Сообщения' }, { icon: 'profile', label: 'Кабинет' },
  ] as TabItem[],
}

const Island = ({ children, className = '' }: { children: ReactNode; className?: string }) =>
  <div className={`tpl-home__island ${className}`}>{children}</div>

function Categories({ items, carousel, onCategory, skeleton }: { items: HomeCategory[]; carousel: HomeCategory[]; onCategory?: (t: string) => void; skeleton?: boolean }) {
  const [xl, ...ls] = items
  const card = (c: HomeCategory, size: 'xl' | 'l' | 'm') => (
    <CategoryCard key={c.title} size={size} title={c.title} isNew={c.isNew} skeleton={skeleton}
      image={c.image ? <Ill src={c.image} /> : undefined} onClick={onCategory ? () => onCategory(c.title) : undefined} />
  )
  return (
    <Island className="tpl-home__cats">
      <div className="tpl-home__grid">
        {xl && card(xl, 'xl')}
        <div className="tpl-home__grid-col">{ls.slice(0, 2).map((c) => card(c, 'l'))}</div>
      </div>
      <div className="tpl-home__carousel">{carousel.map((c) => card(c, 'm'))}</div>
    </Island>
  )
}

/** сar loan — «Вам одобрен Автокредит» (State Default | Recording) */
export function HomeLoanBanner({ state = 'default', onClick }: { state?: 'default' | 'recording'; onClick?: () => void }) {
  const rec = state === 'recording'
  return (
    <div className="tpl-home__loan" onClick={onClick} role={onClick ? 'button' : undefined}>
      <div className="tpl-home__loan-head">
        <div>
          <div className="tpl-home__loan-title">{rec ? 'Вы записаны в отделение Kolesa.kz' : 'Вам одобрен Автокредит'}</div>
          <div className="tpl-home__loan-text">{rec ? 'Подойдите с продавцом в отделение Kolesa.kz: 30 ноября, 12:00' : 'Запишитесь в отделение Kolesa.kz до 30 ноября для оформления сделки'}</div>
        </div>
        <Icon name="chevron-right" size={24} color="#b2b8c6" />
      </div>
      <StepBar completed={rec ? 2 : 1} icons={['checkmark', 'calendar-clock-fill', 'maps-point']} />
    </div>
  )
}
const LoanBanner = HomeLoanBanner

/** _Promo — своё объявление «Увеличить просмотры» (cостояние photo | no photo) */
export function HomePromo({ photo = true, title = 'Hyundai Accent', price = '7 831 461 ₸', views = '9 просмотров', image, onClick }: { photo?: boolean; title?: string; price?: string; views?: string; image?: string; onClick?: () => void }) {
  return (
    <div className={`tpl-home__promo${photo ? '' : ' tpl-home__promo--nophoto'}`}>
      {photo && <Photo src={image} height={204} />}
      <div className="tpl-home__promo-content">
        <div className="tpl-home__promo-title">{title}</div>
        <div className="tpl-home__promo-line"><span>{price}</span><span>•</span><span>{views}</span></div>
        <div className="st tpl-home__promo-btn"><Steppe.Button label="Увеличить просмотры" size="m" color="white" fill onClick={onClick} /></div>
      </div>
    </div>
  )
}
const Promo = HomePromo

/** _снижение цены — тултип «Продавец снизил цену авто» */
export function HomePriceDrop({ onClick }: { onClick?: () => void }) {
  return (
    <div className="tpl-home__tip">
      <div className="tpl-home__tip-box">
        <div className="tpl-home__tip-title">Продавец снизил цену авто</div>
        <div className="st"><Steppe.Button label="Узнать на сколько" size="s" priority="secondary-outline" fill onClick={onClick} /></div>
      </div>
      <svg className="tpl-home__tip-arrow" width="16" height="8" viewBox="0 0 16 8" aria-hidden><path d="M0 0h16L8 8 0 0Z" fill="#fff" /></svg>
    </div>
  )
}

function Recommendations({ items }: { items: HomeRecommendation[] }) {
  return (
    <div className="tpl-home__recs st">
      <div className="tpl-home__recs-head">
        <div className="tpl-home__recs-title">Вас могут заинтересовать</div>
        <div className="tpl-home__recs-sub">Авто в кредит за 30 минут</div>
      </div>
      <div className="tpl-home__recs-list">
        {items.map((r, i) => (
          <div key={i} className="tpl-home__rec">
            <Photo src={r.image} height={120} radius={12} />
            <div className="tpl-home__rec-title">{r.title}</div>
            <div className="tpl-home__rec-price">{r.price}</div>
            {r.loan && <div className="tpl-home__rec-loan"><b>{r.loan}</b> x60</div>}
            {r.params && <div className="tpl-home__rec-params">{r.params}</div>}
          </div>
        ))}
        <div className="tpl-home__rec tpl-home__rec--all">Смотреть все рекомендации</div>
      </div>
    </div>
  )
}

const podborkaTexts = {
  ru: ['Подборка с Историей авто', 'ДТП, утильсбор, юридическая чистота — узнайте всё перед покупкой', 'Перейти к подборке'],
  kz: ['Көлік тарихы бар топтама', 'ЖКО, утиль алымы, заң тұрғысынан тазалығы – сатып алмай тұрып біліңіз', 'Топтамаға өту'],
  eng: ['Selection with vehicle history', 'Accidents, utilization fee, and legal status — find out everything before buying', 'Go to selection'],
}
export type HomeLang = 'ru' | 'kz' | 'eng'
/** _Podborka — «Подборка с Историей авто» (ru | kz | eng) */
export function HomePodborka({ lang = 'ru', onClick }: { lang?: HomeLang; onClick?: () => void }) {
  const [t, d, b] = podborkaTexts[lang]
  return (
    <Island className="tpl-home__pad">
      <div className="tpl-home__podborka st">
        <div className="tpl-home__podborka-title">{t}</div>
        <div className="tpl-home__podborka-text">{d}</div>
        <Steppe.Button label={b} size="m" onClick={onClick} />
        <img className="tpl-home__podborka-ill" src={clipboard} alt="" />
      </div>
    </Island>
  )
}
const Podborka = HomePodborka

const creditTexts = { ru: ['Купить авто в кредит', 'Одобрение за 1 минуту', 'Выбрать авто'], kz: ['Несиеге көлік алу', '1 минутада мақұлдау', 'Көлік таңдау'], eng: ['Buy a car on credit', 'Approval in 1 minute', 'Choose a car'] }
/** _kredit — баннер «Купить авто в кредит» (ru | kz | eng) */
export function HomeCreditBanner({ lang = 'ru', image, onClick }: { lang?: HomeLang; image?: string; onClick?: () => void }) {
  const [t, d, b] = creditTexts[lang]
  return (
    <div className="st tpl-home__credit">
      <div className="tpl-home__credit-text"><b>{t}</b><span>{d}</span><Steppe.Button label={b} size="s" color="white" onClick={onClick} /></div>
      <span className="tpl-home__credit-pct" aria-hidden>%</span>
      {image ? <img className="tpl-home__credit-car" src={image} alt="" /> : <Photo className="tpl-home__credit-car" width={150} height={70} radius={8} />}
    </div>
  )
}

/** _add — рекламный блок (banner — крупный баннер с кнопкой «Открыть», text — объявление-тизер «Реклама») */
export function HomeAd({ type = 'banner', image }: { type?: 'banner' | 'text'; image?: string }) {
  if (type === 'text') {
    return (
      <div className="tpl-home__adtext">
        <div className="tpl-home__adtext-title">Chery Arrizo 8 от 91 513 тг/мес<Icon name="menu-point-vertical" size={20} color="#b2b8c6" /></div>
        <div className="tpl-home__adtext-row"><Photo src={image} width={162} height={110} radius={6} /><div><span>Первоначальный взнос 0% и выгода 1 000 000 тенге на Chery Arizzo</span><small>Chery.kz</small></div></div>
        <div className="tpl-home__adtext-foot"><i>Реклама</i><a>Перейти на сайт</a></div>
      </div>
    )
  }
  return (
    <div className="tpl-home__adbanner">
      <Photo src={image} height={172} />
      <b>Исключительный уровень стандартного оснащения</b>
      <div className="tpl-home__adbanner-foot"><span>TOYOTA</span><a>Открыть <Icon name="chevron-right" size={16} /></a></div>
    </div>
  )
}

/** _нет интернета — ошибка блока (Платформа IOS: «Что-то пошло не так» + кнопка; Android: текст и ссылка) */
export function HomeOffline({ platform = 'android', onRetry }: { platform?: 'ios' | 'android'; onRetry?: () => void }) {
  return platform === 'ios' ? (
    <div className="st tpl-home__offline tpl-home__offline--ios">
      <Icon name="update" size={28} /><span>Что-то пошло не так</span>
      <div style={{ width: "100%" }}><Steppe.Button label="Попробовать снова" size="m" fill onClick={onRetry} /></div>
    </div>
  ) : (
    <div className="tpl-home__offline"><span>Нет подключения к интернету</span><button type="button" onClick={onRetry}>Попробовать снова</button></div>
  )
}

/** Шаблон экрана «Главная» Kolesa.kz (360 px). */
export function Home({
  state = 'default', loanBanner = true, mtzPromo = true, priceDrop = true,
  cards = homeDefaults.cards, categories = homeDefaults.categories, carousel = homeDefaults.carousel,
  services = homeDefaults.services, recommendations = homeDefaults.recommendations, stories = homeDefaults.stories,
  tabs = homeDefaults.tabs, activeTab = 0, onTab, onCategory, onCard, onLoan, onPromo, onPriceDrop, onPodborka, onRetry,
}: HomeProps) {
  const top = <div className="tpl-home__top"><AndroidStatusBar /><NavBar platform="android" mode="logo" right={[{ icon: 'globe', label: 'Язык' }]} /></div>
  const bottom = <TabBar items={tabs} active={activeTab} onChange={onTab} />
  const card = (i: number) => cards[i % cards.length] && (
    <ProductCard key={`c${i}`} size="s" promo={false} date="12 ноября" {...cards[i % cards.length]} onClick={onCard ? () => onCard(i % cards.length) : undefined} />
  )

  if (state === 'error') {
    return (
      <ScreenFrame className="tpl-home" top={top} bottom={bottom}>
        <div className="tpl-home__error"><UnavailableState variant="something-wrong" onAction={onRetry} /></div>
      </ScreenFrame>
    )
  }
  if (state === 'skeleton') {
    return (
      <ScreenFrame className="tpl-home" top={top} bottom={bottom}>
        <div className="tpl-home__feed">
          <Categories items={categories} carousel={carousel} skeleton />
          <Island className="tpl-home__pad"><StoriesGroup items={[0, 1, 2, 3].map(() => ({ state: 'skeleton' as const }))} /></Island>
          {[0, 1, 2].map((i) => <ProductCard key={i} recipe="skeleton" size="s" title="" price="" />)}
        </div>
      </ScreenFrame>
    )
  }
  return (
    <ScreenFrame className="tpl-home" top={top} bottom={bottom}>
      <div className="tpl-home__feed">
        <Categories items={categories} carousel={carousel} onCategory={onCategory} />
        <Island className="tpl-home__services">
          {services.map((c) => (
            <CategoryCard key={c.title} size="s" title={c.title} image={c.image ? <Ill src={c.image} /> : undefined}
              onClick={onCategory ? () => onCategory(c.title) : undefined} />
          ))}
        </Island>
        {loanBanner && <LoanBanner onClick={onLoan} />}
        {card(0)}{card(1)}
        {mtzPromo && <Promo onClick={onPromo} />}
        {priceDrop && <HomePriceDrop onClick={onPriceDrop} />}
        {card(2)}
        <Recommendations items={recommendations} />
        <Podborka onClick={onPodborka} />
        {card(3)}{card(4)}
        <div className="tpl-home__ad"><Photo height={273} /><span className="tpl-home__ad-label">Реклама</span></div>
        {card(5)}{card(6)}{card(7)}
        <Island className="tpl-home__pad"><StoriesGroup items={stories} /></Island>
        {card(3)}
      </div>
    </ScreenFrame>
  )
}

export default Home
