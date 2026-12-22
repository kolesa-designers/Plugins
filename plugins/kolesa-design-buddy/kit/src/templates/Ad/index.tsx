// Шаблоны «Объявление_*» — Templates 2.0 (y6jS12lk7TKj4gNIn0HyFx), страница «Страница объявления».
// Один компонент T.Ad, вариант экрана — проп type (соответствует мастер-компоненту Figma):
//   cars              Объявление_Легковые                672:12375  ad/obyavlenie-legkovye
//   resale            Объявление_Resale                  672:10030  ad/obyavlenie-resale
//   new               Объявление_Новые авто              675:10953  ad/obyavlenie-novye-avto
//   moto              Объявление_Мототехника             677:12542  ad/obyavlenie-mototekhnika
//   commercial-dealer Объявление_Комтранс — Дилер        677:13382  ad/obyavlenie-komtrans-diler
//   commercial        Объявление_Комтранс — Частник      683:15461  ad/obyavlenie-komtrans-chastnik
//   water             Объявление_Водный транспорт        683:19918  ad/obyavlenie-vodnyy-transport
//   preview-cabinet   Объявление_Предпросмотр из ЛК      760:12014  ad/obyavlenie-predprosmotr-iz-lk
//   preview-favorites Объявление_Предпросмотр из Избранное 760:15618 ad/obyavlenie-predprosmotr-iz-izbrannoe
// Экран собирается из блоков ./blocks (каждый — сабкомпонент Figma, экспортируется отдельно как T.Ad*).
// Собран на Steppe (Button, Label, TableCell, Input, SegmentedControl, BottomSheet, Icon Tanba) — как в макете.
import { useState } from 'react'
import { ScreenFrame } from '../shared'
import '../shared.css'
import './styles.css'
import * as B from './blocks'
import type { AdCar, AdAvgPrice, AdCtaType } from './blocks'

export * from './blocks'

export type AdType = 'cars' | 'resale' | 'new' | 'moto' | 'commercial-dealer' | 'commercial' | 'water' | 'preview-cabinet' | 'preview-favorites'

export interface AdProps {
  type?: AdType
  title?: string
  price?: string
  photos?: string[]
  photoCount?: number
  specs?: [string, string][]
  comment?: string
  monthly?: string
  downPayment?: string
  seller?: string
  avgPrice?: AdAvgPrice
  /** Блоки страницы легковых — можно выключать */
  loanCalc?: boolean
  carHistory?: boolean
  averagePrice?: boolean
  loanRecs?: boolean
  similar?: boolean
  newCars?: boolean
  reviews?: boolean
  /** Backdrop call: шторка контактов поверх экрана */
  backdropCall?: boolean
  /** Автокредит доступен (Предпросмотр из ЛК / Избранного) */
  loanAvailable?: boolean
  phones?: string[]
  loanOffers?: AdCar[]
  similarCars?: AdCar[]
  onBack?: () => void
  onWrite?: () => void
  onCall?: () => void
  onCloseCall?: () => void
  onCredit?: () => void
  onHistory?: () => void
  onEdit?: () => void
  onUnpublish?: () => void
}

const presets: Record<AdType, { title: string; price: string; cta: AdCtaType | null }> = {
  cars: { title: 'BMW 750, 2008 года', price: '10 500 000 ₸', cta: 'private' },
  resale: { title: 'Toyota Camry, 2019 года', price: '38 000 000 ₸', cta: 'call' },
  new: { title: 'Toyota Corolla Style, 2024 года', price: '10 500 000 ₸', cta: 'dealer' },
  moto: { title: 'BMW S 1000 XR, 2022 года', price: '10 500 000 ₸', cta: 'private' },
  'commercial-dealer': { title: 'Forland L5e, 2025 года', price: '14 800 000 ₸', cta: 'call' },
  commercial: { title: 'Scania 2-Series, 2008 года', price: '19 500 000 ₸', cta: 'private' },
  water: { title: 'Катер', price: '12 000 000 ₸', cta: 'private' },
  'preview-cabinet': { title: 'BMW 750, 2008 года', price: '10 500 000 ₸', cta: 'owner' },
  'preview-favorites': { title: 'BMW 750, 2008 года', price: '10 500 000 ₸', cta: null },
}

const D = B.AdDivider

/** Шаблон экрана «Объявление» Kolesa.kz, Steppe (360 px). */
export function Ad(props: AdProps) {
  const { type = 'cars', photos = [], photoCount = 15, comment = B.adComment, monthly = '246 961 ₸', downPayment = '800 000 ₸', seller = 'Ekibas',
    loanCalc = true, carHistory = true, averagePrice = true, loanRecs = true, similar = true, newCars = true, reviews = true,
    backdropCall = false, loanAvailable = true, phones, loanOffers = B.adLoanOffers, similarCars = B.adSimilarCars,
    onBack, onWrite, onCall, onCloseCall, onCredit, onHistory, onEdit, onUnpublish } = props
  const p = presets[type]
  const title = props.title ?? p.title, price = props.price ?? p.price
  const [, setOptions] = useState(false)
  const top = (badge: B.AdBadge, extra?: Partial<B.AdTopMainProps>) => <B.AdTopMain title={title} price={price} photo={photos[0]} photoCount={photoCount} badge={badge} {...extra} />
  const cta = p.cta && <B.AdCta type={p.cta} onWrite={onWrite} onCall={onCall} onEdit={onEdit} onUnpublish={onUnpublish} />
  const bottom = backdropCall ? <B.AdCallSheet type={type === 'new' || type === 'resale' || type === 'commercial-dealer' ? 'dealer' : 'seller'} phones={phones} onCall={onCall} onClose={onCloseCall} /> : cta
  const footer = <B.AdFooter cabinet={type === 'preview-cabinet' || type === 'preview-favorites'} />
  const avg = props.avgPrice

  let body
  switch (type) {
    case 'resale': body = <>
      {top(null, { badge: 'resale', priceDrop: '−500 000 ₸' })}<D />
      <B.AdLoan state="calc" monthly={monthly} downPayment={downPayment} onCredit={onCredit} /><D />
      <B.AdResaleBenefits /><D />
      <B.AdSpecs specs={props.specs ?? [['Город', 'Алматы'], ['Поколение', '2017 - 2021 XV70'], ['Кузов', 'Седан'], ['Двигатель', '2 (бензин)'], ['Пробег', '184 301 км'],
        ['Коробка передач', 'Автомат'], ['Привод', 'Передний привод'], ['Руль', 'Слева'], ['Цвет', 'Черный'], ['Растаможен в Казахстане', 'Да']]} onLink={() => setOptions(o => !o)} /><D />
      <B.AdInspection /><D />
      <B.AdLoan state="calculator" price={price} onCredit={onCredit} />
      <B.AdSellerCard option="business" type="resale" />
      <B.AdRecommendations title="Похожие авто от Kolesa.kz" cars={[{ title: 'Toyota Camry, 2017', price: '12 530 000 ₸' }, { title: 'Toyota Camry, 2021', price: '12 000 000 ₸' },
        { title: 'Toyota Camry, 2018', price: '10 950 000 ₸' }, { title: 'Toyota Corolla, 2021', price: '10 140 000 ₸' }, { title: 'Hyundai Accent, 2021', price: '7 600 000 ₸' }]} />
      <B.AdReviews /><D />
      <B.AdAveragePrice price="10 730 000 ₸" position={38.4} photo={photos[0]} avg={avg ?? { title: 'Toyota Camry 2019 г.', count: 'сравнили 143 объявления', avg: '11 849 331 ₸', diff: 'Это авто на 1 119 331 ₸ (9.4%) дешевле похожих' }} /><D />
      {footer}
    </>; break
    case 'new': body = <>
      {top('new', { brandLogo: true })}<D />
      <B.AdDealerOffers /><D />
      <B.AdSpecs specs={props.specs ?? [['Город', 'Алматы'], ['Поколение', '2017 - 2021 XV70'], ['Кузов', 'Седан'], ['Двигатель', '2.5 (бензин)'], ['Пробег', '215 010 км'],
        ['Коробка передач', 'Автомат'], ['Привод', 'Передний привод'], ['Руль', 'Слева'], ['Цвет', 'Белый'], ['Растаможен в Казахстане', 'Да']]} link="Технические характеристики" /><D />
      <B.AdComment who="dealer" text={comment} newCar="Toyota Corolla" />
      <B.AdSellerCard option="business" type="dealer" />
      <B.AdRecommendations cars={similarCars} /><D />
      <B.AdReviews /><D />
      {footer}
    </>; break
    case 'moto': body = <>
      {top(null)}<D />
      <B.AdSpecs specs={props.specs ?? B.adSpecsByCategory.moto} link={null} /><D />
      <B.AdComment text={comment === B.adComment ? 'В идеальном техническом состоянии. Покупался и обслуживается у официального дилера.' : comment} more={false} />
      <B.AdSellerCard option="business" type="parts" business={{ name: 'Дмитрий', meta: '6 лет на Kolesa.kz • 1 объявление' }} />
      <B.AdRecommendations cars={[{ title: 'Harley-Davidson… , 2017', price: '12 500 000 ₸' }, { title: 'Harley-Davidson… , 2017', price: '12 500 000 ₸' }, { title: 'Harley-Davidson… , 2017', price: '12 500 000 ₸' }]} /><D />
      {footer}
    </>; break
    case 'commercial-dealer': body = <>
      {top('new')}<D />
      <B.AdSpecs specs={props.specs ?? [['Город', 'Алматы'], ['Состояние', 'Новая, без пробега'], ['Тип техники', 'Рефрижератор'], ...B.adSpecsByCategory.commercial.slice(3)]} link={null} /><D />
      <B.AdComment who="dealer" text="В идеальном техническом состоянии. Покупался и обслуживается у официального дилера." more={false} />
      <B.AdSellerCard option="business" type="dealer" business={{ tag: 'Дилер', name: 'FORLAND.kz', meta: '6 лет на Kolesa.kz • 12 объявлений' }} />
      <B.AdSellerCard option="owner" name="Другие объявления продавца" meta="" others={[['Грузовики', '12']]} />
      <B.AdRecommendations cars={[{ title: 'Hino 300 – Фургон-мороженица, 2017', price: '14 500 000 ₸' }, { title: 'ГАЗ ГАЗель NEXT – рефрижератор, 2023', price: '16 959 000 ₸' }, { title: 'Isuzu, 2024', price: '18 000 000 ₸' }]} /><D />
      {footer}
    </>; break
    case 'commercial': case 'water': body = <>
      {top(null)}<D />
      <B.AdSpecs specs={props.specs ?? B.adSpecsByCategory[type]} link={null} /><D />
      <B.AdComment text={type === 'water' ? 'Продам в исключительном состоянии катер, 45 моточасов, в данный момент на хранении.' : 'В технически исправном состоянии, требует косметический ремонт кабины.'} more={false} /><D />
      <B.AdSellerCard option="owner" name="Даурен" others={type === 'water' ? [['Гидроцикл', '1'], ['Катер', '1']] : [['Автозапчасти', '1'], ['Грузовики', '1']]} /><D />
      <B.AdRecommendations cars={type === 'water' ? [{ title: 'Катер', price: '12 500 000 ₸' }, { title: 'Катер', price: '12 500 000 ₸' }, { title: 'Катер', price: '12 500 000 ₸' }]
        : [{ title: 'Scania, 2008', price: '23 500 000 ₸' }, { title: 'Volvo FM, 2010', price: '24 000 000 ₸' }, { title: 'Renault, 2008', price: '21 000 000 ₸' }]} /><D />
      {footer}
    </>; break
    case 'preview-cabinet': case 'preview-favorites': body = <>
      {top('history')}
      {loanAvailable && <B.AdLoan state="owner" monthly={monthly} downPayment={downPayment} />}<D />
      <B.AdSpecs specs={props.specs ?? B.adSpecsByCategory.cars} /><D />
      <B.AdComment text={comment} /><D />
      {type === 'preview-favorites' && <><B.AdPaidServices /><D /><B.AdRecsGrid /><D /><B.AdReviews /><D /></>}
      {footer}
    </>; break
    default: body = <>
      {top('history')}<D />
      <B.AdLoan state="calc" monthly={monthly} downPayment={downPayment} onCredit={onCredit} /><D />
      <B.AdSpecs specs={props.specs ?? B.adSpecsByCategory.cars} history onHistory={onHistory} /><D />
      <B.AdComment text={comment} />
      {loanCalc && <><D /><B.AdLoan state="calculator" price={price} onCredit={onCredit} /></>}
      {carHistory && <><D /><B.AdCarHistory onBuy={onHistory} /></>}
      {averagePrice && <><D /><B.AdAveragePrice price={price} avg={avg} photo={photos[0]} /></>}
      <D />
      <B.AdSellerCard option="owner" name={seller} others={[['Легковые', '1']]} />
      {loanRecs && <B.AdLoanRecs cars={loanOffers} />}
      {similar && <B.AdRecommendations cars={similarCars} />}
      {newCars && <><D /><B.AdRecommendations title="Новые авто для вас" subtitle="Без пробега, по похожей цене" cars={similarCars.map(c => ({ ...c, label: 'Новая' }))} label /></>}
      {reviews && <><D /><B.AdReviews /></>}
      <D />
      {footer}
    </>
  }
  return <ScreenFrame className="st tpl-ad" top={<B.AdHeader onBack={onBack} />} bottom={bottom}>{body}</ScreenFrame>
}

/** Совместимость: старое имя данных по умолчанию. */
export const adDefaults = { specs: B.adSpecsByCategory.cars, comment: B.adComment, loanOffers: B.adLoanOffers, similarCars: B.adSimilarCars, historyChecks: B.adHistoryChecks }

export default Ad
