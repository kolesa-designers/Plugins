// Боттомшиты — Templates 2.0 (y6jS12lk7TKj4gNIn0HyFx), страница «Боттомшиты»:
//  • T.BottomSheetLayout — «Bottom sheet layout», набор 3350:41138 (bottom-sheets/bottom-sheet-layout): Выравнивание, Изображение, Тип изображения, Carousel, Close icon;
//  • T.SheetCarousel / T.SheetDots — индикатор карусели (Carousel 3350:99875, Dots 3350:99870);
//  • контент из «Примеров по назначению»: SheetAdPreview, SheetRestoreHero, SheetImage, SheetLeasing, SheetTrust, Sheet3in1, SheetPriceHistory, SheetNotifications.
// Шит рисуется как сам лист (без экрана под ним), 360 px, Steppe.
import { useState, type ReactNode } from 'react'
import * as Steppe from '../../steppe'
import { Photo } from '../shared'
import { AdChip } from '../Monetization'
import '../shared.css'
import './styles.css'
import tractor from '../assets/bs-tractor.png'
import percent from '../assets/bs-percent.png'
import refresh from '../assets/bs-refresh.png'
import car from '../assets/story-car.png'

/** Dots — точка индикатора (Current | Default) */
export const SheetDots = ({ current }: { current?: boolean }) => <i className={`tpl-bs__dot${current ? ' is-on' : ''}`} />

/** Carousel — точки карусели (Selected 1–7) */
export const SheetCarousel = ({ count = 7, selected = 1 }: { count?: number; selected?: number }) => (
  <span className="tpl-bs__dots">{Array.from({ length: count }, (_, i) => <SheetDots key={i} current={i + 1 === selected} />)}</span>
)

const Placeholder = ({ full }: { full?: boolean }) => (
  <div className={`tpl-bs__ph${full ? ' tpl-bs__ph--full' : ''}`}><Steppe.Icon name="image" size={32} color="var(--st-accent-default)" /><span>Изображение</span></div>
)

export interface BottomSheetLayoutProps {
  align?: 'center' | 'left'
  /** Тип изображения: top — над заголовком, bottom — под описанием, top-full — во всю ширину; false — без изображения */
  image?: 'top' | 'bottom' | 'top-full' | false
  carousel?: boolean
  close?: boolean
  title?: string
  description?: string
  /** Своё изображение/контент вместо заглушки */
  media?: ReactNode
  button?: string | false
  children?: ReactNode
  onClose?: () => void
  onAction?: () => void
}

/** Bottom sheet layout — каркас шита: заголовок, описание, изображение, карусель, кнопка */
export function BottomSheetLayout({ align = 'center', image = false, carousel, close = true, title = 'Заголовок во всю ширину', description = 'Описание', media, button = 'Выбрать', children, onClose, onAction }: BottomSheetLayoutProps) {
  const pic = image && (media ?? <Placeholder full={image === 'top-full'} />)
  return (
    <div className={`st tpl-bs tpl-bs--${align}${image === 'top-full' ? ' tpl-bs--full' : ''}`}>
      <span className="tpl-bs__grip" />
      {close && <button type="button" className="tpl-bs__close" aria-label="Закрыть" onClick={onClose}><Steppe.Icon name="close" size={20} color="var(--st-fg-muted)" /></button>}
      {(image === 'top' || image === 'top-full') && <div className="tpl-bs__media">{pic}</div>}
      <div className="tpl-bs__text"><h3>{title}</h3>{description && <p>{description}</p>}</div>
      {image === 'bottom' && <div className="tpl-bs__media">{pic}</div>}
      {children}
      {carousel && <SheetCarousel />}
      {button && <div className="tpl-bs__btn"><Steppe.Button label={button} size="l" fill onClick={onAction} /></div>}
    </div>
  )
}

const HistoryChip = () => <span className="tpl-bs__chip"><Steppe.Icon name="sheet-fill" size={16} color="var(--st-accent-default)" />История авто</span>
const AdRow = ({ title, price, badge, chip, image = car }: { title: string; price: string; badge?: string; chip?: boolean; image?: string }) => (
  <div className="tpl-bs__ad">
    <Photo src={image} width={108} height={76} radius={8} />
    <div>{badge && <span className="tpl-bs__badge">{badge}</span>}<span>{title}</span><b>{price}</b>{chip && <HistoryChip />}</div>
  </div>
)

/** Preview frame 2 — превью объявления со статусом («В архиве») */
export const SheetAdPreview = ({ status = 'В архиве', title = 'Toyota Camry, 2021', price = '12 000 000 ₸', image }: { status?: string; title?: string; price?: string; image?: string }) => (
  <div className="st tpl-bs__block"><div className="tpl-bs__card"><AdRow title={title} price={price} badge={status} image={image} /></div></div>
)

/** Content-бото 4 — синий герой с 3D-иконкой «Обновить» и карточкой объявления с «История авто» */
export const SheetRestoreHero = ({ title = 'Haval Dargo, 2023', price = '13 250 000 ₸', image }: { title?: string; price?: string; image?: string }) => (
  <div className="st tpl-bs__hero">
    <img src={refresh} alt="" className="tpl-bs__icon3d" />
    <div className="tpl-bs__card"><AdRow title={title} price={price} chip image={image} /></div>
  </div>
)

/** Bottom sheet img — иллюстрация «% + трактор» */
export const SheetImage = () => <div className="st tpl-bs__img"><img src={percent} alt="" className="tpl-bs__pct" /><img src={tractor} alt="" className="tpl-bs__tractor" /></div>

/** Content — «Техника в лизинг для ТОО от Halyk» с иллюстрацией */
export function SheetLeasing({ onClose }: { onClose?: () => void }) {
  return (
    <div className="st tpl-bs tpl-bs--center tpl-bs__leasing">
      <button type="button" className="tpl-bs__close" aria-label="Закрыть" onClick={onClose}><Steppe.Icon name="close" size={20} color="var(--st-fg-muted)" /></button>
      <div className="tpl-bs__text"><h3>Техника в лизинг<br />для ТОО от <span className="tpl-bs__halyk"><i>✦</i>Halyk</span></h3><p>Онлайн-одобрение за 10 минут<br />и минимум документов</p></div>
      <SheetImage />
    </div>
  )
}

/** Content — «Покупают, когда доверяют»: синий шит с карточкой объявления */
export function SheetTrust({ title = 'Haval Dargo, 2023', price = '13 250 000 ₸', onClose }: { title?: string; price?: string; onClose?: () => void }) {
  return (
    <div className="st tpl-bs__trust">
      <button type="button" className="tpl-bs__close" aria-label="Закрыть" onClick={onClose}><Steppe.Icon name="close" size={20} color="#fff" /></button>
      <h3>Покупают, когда доверяют</h3><p>Добавьте техпаспорт — покупатели выбирают авто с Историей</p>
      <div className="tpl-bs__card"><AdRow title={title} price={price} chip /></div>
    </div>
  )
}

/** 3 в 1 — карточка пакета «VIP + В горячие + ТОП» */
export const Sheet3in1 = ({ price = '1 500 ₸' }: { price?: string }) => (
  <div className="st tpl-bs__block tpl-bs__block--blue">
    <div className="tpl-bs__card tpl-bs__card--col">
      <AdChip />
      <div className="tpl-bs__sum"><b>VIP + В горячие + ТОП</b><b>{price}</b></div>
      <div className="tpl-bs__svcs"><Steppe.Icon name="round-cup-fill" size={18} color="#f04438" /><Steppe.Icon name="round-fire-fill" size={18} color="#f04438" /><Steppe.Icon name="round-top-fill" size={18} color="#ff8a00" /><span>3 услуги на 72 часа</span></div>
    </div>
  </div>
)

const history = { price: [['6.08.24', '13,9'], ['9.09.24', '13,7'], ['10.10.24', '13,5'], ['12.11.24', '13,2'], ['17.12.24', '12,9']], mileage: [['6.08.24', '564 000'], ['9.09.24', '562 000'], ['10.10.24', '576 500'], ['12.11.24', '578 000'], ['17.12.24', '580 000']] }
/** Content info — «История изменений» объявления: фото, сегменты Цена/Пробег, график */
export function SheetPriceHistory({ title = 'Hyundai Elantra 2024 г.', subtitle = '13 декабря 2024, г. Алматы', onClose }: { title?: string; subtitle?: string; onClose?: () => void }) {
  const [tab, setTab] = useState('Пробег')
  const pts = tab === 'Пробег' ? history.mileage : history.price
  const ys = [70, 66, 52, 32, 24]
  const ysP = [24, 32, 44, 56, 66]
  const y = tab === 'Пробег' ? ys : ysP
  const xs = [44, 116, 188, 258, 328]
  const line = `M0 ${y[0] + 10} ` + xs.map((x, i) => `L${x} ${y[i]}`).join(' ') + ' L360 18'
  return (
    <div className="st tpl-bs tpl-bs--left tpl-bs__info">
      <button type="button" className="tpl-bs__close" aria-label="Закрыть" onClick={onClose}><Steppe.Icon name="close" size={20} color="var(--st-fg-muted)" /></button>
      <div className="tpl-bs__text"><h3>{title}</h3><p>{subtitle}</p></div>
      <div className="tpl-bs__photos"><Photo src={car} width={104} height={76} radius={6} /><Photo src={car} width={104} height={76} radius={6} /><Photo src={car} width={104} height={76} radius={6} /></div>
      <b className="tpl-bs__h">История изменений</b>
      <div className="tpl-bs__seg"><Steppe.SegmentedControl segments={['Цена', 'Пробег']} value={tab} onChange={setTab} /></div>
      <span className="tpl-bs__axis">{tab === 'Пробег' ? 'Пробег, тыс, км' : 'Цена, млн ₸'}</span>
      <svg className="tpl-bs__chart" viewBox="0 0 360 140" width="360" height="140" aria-hidden>
        <defs><linearGradient id="bsg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#1a7beb" stopOpacity=".18" /><stop offset="1" stopColor="#1a7beb" stopOpacity=".02" /></linearGradient></defs>
        {xs.map((x) => <line key={x} x1={x} x2={x} y1="0" y2="112" stroke="#d6dbe1" strokeDasharray="3 3" />)}
        <path d={line + ' L360 112 L0 112 Z'} fill="url(#bsg)" />
        <path d={line} fill="none" stroke="#1a7beb" strokeWidth="2" />
        {xs.map((x, i) => <g key={i}><circle cx={x} cy={y[i]} r="5" fill="#1a7beb" stroke="#fff" strokeWidth="2" /><text x={x} y={y[i] - 10} textAnchor="middle" fontSize="11" fill="#1e2329">{pts[i][1]}</text>
          <text x={x} y="132" textAnchor="middle" fontSize="12" fill="#7a8494">{pts[i][0]}</text></g>)}
      </svg>
    </div>
  )
}

/** Conten — частота уведомлений о поиске: чипсы и «Не присылать с 23:00 до 8:00» */
export function SheetNotifications({ value = 'Раз в день', night = false }: { value?: string; night?: boolean }) {
  const [v, setV] = useState(value)
  const opts: [string, ReactNode][] = [['Сразу', <>Сразу <i className="tpl-bs__plus">PLUS</i></>], ['Раз в день', 'Раз в день'], ['Без уведомлений', 'Без уведомлений']]
  return (
    <div className="st tpl-bs__block tpl-bs__notif">
      <div className="tpl-bs__chips">{opts.map(([k, l]) => <button type="button" key={k} className={`tpl-bs__nchip${k === v ? ' is-on' : ''}${k === 'Сразу' ? ' is-out' : ''}`} onClick={() => setV(k)}>{l}</button>)}</div>
      <div className="tpl-bs__row"><span>Не присылать с 23:00 до 8:00</span><Steppe.Toggle selected={night} /></div>
    </div>
  )
}
