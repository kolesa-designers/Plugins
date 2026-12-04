// Шаблоны монетизации — Templates 2.0 (y6jS12lk7TKj4gNIn0HyFx):
//  • T.PaymentSheet        — «Bottom sheet» оплаты услуг, набор 692:22862 (payment-sheets/payment-sheet):
//                            Тип → service, «Способы оплаты» → methods, «Успех» → success;
//  • T.PaymentMethodsSheet — «Bottom sheet» способов оплаты, 889:20337 (payment-sheets/payment-sheet-simple);
//  • T.PromoSheet          — «Bottom sheet» акции на продвижение, 1309:57892 (promo/promo-sheet);
//  • T.KolesaPlus          — «Подписка Kolesa Plus», 886:2111 (kolesa-plus/podpiska-kolesa-plus);
//  • T.PlusFeatureSheet    — «Bottom sheet/preimushestva», 901:11167 (kolesa-plus/bottom-sheet-preimushestva), вид → feature.
// Варианты «VIP _ old» и «Горячие _ old» устарели и не переносятся. Боттомшиты рисуются как сам лист (без экрана под ним).
import type { ReactNode } from 'react'
import * as Steppe from '../../steppe'
import '../shared.css'
import './styles.css'
import adPhoto from '../assets/msg-ava-car.png'
import plusHero from '../assets/plus-hero.png'

export type PaymentService = 'top' | 'top-card' | 'vip' | 'hot' | '3in1' | 'overlimit' | 'overlimit-2' | 'overlimit-unpaid'
  | 'renew' | 'renew-pro' | 'plus' | 'turbo-x10' | 'fast-x5' | 'restore' | 'restore-pro' | 'posting-pro' | 'posting-dealer' | 'car-history'

interface ServiceSpec { title: string; name: string; lines?: string[]; bullets?: string[]; later?: boolean; resetViews?: boolean; success: string }

/** Тексты вариантов из макета (Тип=…). */
export const paymentServices: Record<PaymentService, ServiceSpec> = {
  'top': { title: 'Оплата покупки', name: '15 дней / 30 ТОПов', success: 'Услуга ТОП подключена' },
  'top-card': { title: 'Оплата покупки', name: 'Продвижение', lines: ['15 дней / 30 ТОПов', 'Premium объявление'], success: 'Продвижение подключено' },
  'turbo-x10': { title: 'Оплата покупки', name: 'Продвижение', lines: ['Пакет Турбо х10', 'Premium объявление'], success: 'Пакет Турбо х10 подключён' },
  'fast-x5': { title: 'Оплата покупки', name: 'Продвижение', lines: ['Пакет Быстро х5', 'Premium объявление'], success: 'Пакет Быстро х5 подключён' },
  'vip': { title: 'Оплата покупки', name: 'Объявления в VIP', bullets: ['На 3 дня в специальном блоке', 'В 2 раза крупнее остальных объявлений в списке', 'Покупатели не пропускают и поэтому звонят чаще'], success: 'Услуга VIP подключена' },
  'hot': { title: 'Оплата покупки', name: 'Объявления в Горячих', bullets: ['Размещены на главной Kolesa.kz и подогревают интерес', 'Видны всем покупателям и повышают шанс на быструю продажу', 'Получают больше звонков и сообщений'], success: 'Услуга Горячие подключена' },
  '3in1': { title: 'Оплата покупки', name: 'VIP + В горячие + ТОП', bullets: ['1 день выше бесплатных в поиске', '1 размещение на Главной', '3 дня в специальном блоке'], success: 'Услуга «3 в 1» подключена' },
  'overlimit': { title: 'Оплата покупки', name: 'Объявление сверх лимита', lines: ['Достигнут лимит бесплатных объявлений'], later: true, success: 'Сверхлимит оплачен' },
  'overlimit-2': { title: 'Оплата покупки', name: 'Объявление сверх лимита', lines: ['Объявление будет опубликовано после оплаты и проверки модератором'], success: 'Сверхлимит оплачен' },
  'overlimit-unpaid': { title: 'Объявление сохранено в разделе «В неоплаченных»', name: '', success: '' },
  'renew': { title: 'Продлить объявление', name: 'Продлить на 7 дней', lines: ['Продлите ваше объявление, чтобы покупатели его видели'], success: 'Объявление продлено' },
  'renew-pro': { title: 'Продлить объявление', name: 'Продлить на 7 дней', lines: ['Кабинет Продавца'], resetViews: true, success: 'Объявление продлено' },
  'restore': { title: 'Восстановить', name: 'Восстановление на 7 дней', lines: ['Восстановите объявление, чтобы покупатели его видели'], success: 'Объявление восстановлено' },
  'restore-pro': { title: 'Восстановить', name: 'Восстановление на 7 дней', lines: ['Кабинет Продавца'], success: 'Объявление восстановлено' },
  'posting-pro': { title: 'Оплата покупки', name: 'Подача объявления', lines: ['Кабинет Профи'], later: true, success: 'Объявление оплачено' },
  'posting-dealer': { title: 'Оплата покупки', name: 'Подача объявления', lines: ['Кабинет Дилера'], later: true, success: 'Объявление оплачено' },
  'plus': { title: 'Оплата покупки', name: 'Plus на 1 месяц', lines: ['Оплачивается 1 раз, без ежемесячных списаний'], success: 'Kolesa Plus подключён' },
  'car-history': { title: 'Оплата покупки', name: 'Plus на 1 месяц', lines: ['Оплачивается 1 раз, без ежемесячных списаний'], success: 'Отчёт оплачен' },
}

export interface PaymentMethod { id: string; label: string; icon: ReactNode }
const brand = (bg: string, text: string, color = '#fff') =>
  <span className="tpl-pay__brand" style={{ background: bg, color }}>{text}</span>
export const paymentMethods: PaymentMethod[] = [
  { id: 'kaspi', label: 'Kaspi.kz', icon: <Steppe.Icon name="kaspi" size={24} color="#f14635" /> },
  { id: 'visa', label: 'Visa •••• 7846', icon: brand('#1a1f71', 'VISA') },
  { id: 'card', label: 'Карта Visa/MasterCard', icon: <Steppe.Icon name="card" size={24} color="var(--st-accent-default)" /> },
  { id: 'account', label: 'Личный счёт (0 ₸)', icon: <Steppe.Icon name="wallet" size={24} color="var(--st-accent-default)" /> },
]

export function AdChip({ title = 'Hyundai Accent', price = '5 млн ₸' }: { title?: string; price?: string }) {
  return <div className="tpl-pay__ad"><img src={adPhoto} alt="" /><div><b>{title}</b><span>{price}</span></div></div>
}

export interface PaymentSheetProps {
  service?: PaymentService
  /** «Способы оплаты»=Yes — выбор способа; No — оплата со счёта */
  methods?: boolean
  success?: boolean
  price?: string
  ad?: { title: string; price: string }
  method?: string
  onPay?: () => void
  onLater?: () => void
  onMethod?: (id: string) => void
}

/** Боттомшит оплаты услуги (Steppe). */
export function PaymentSheet({ service = 'top', methods = true, success = false, price = '1 500 ₸', ad, method = 'account', onPay, onLater, onMethod }: PaymentSheetProps) {
  const s = paymentServices[service]
  if (service === 'overlimit-unpaid') return (
    <div className="st tpl-pay"><span className="tpl-pay__grip" />
      <div className="tpl-pay__note"><Steppe.Icon name="info" size={24} color="#ff8a00" /><div><b>{s.title}</b><span>После оплаты будет размещено на сайте</span></div></div>
      <Steppe.Button label="Хорошо" size="l" fill onClick={onPay} />
    </div>
  )
  if (success) return (
    <div className="st tpl-pay tpl-pay--ok"><span className="tpl-pay__grip" />
      <div className="tpl-pay__okhead"><Steppe.Icon name="checkmark-circle-fill" size={24} color="#2fb344" /><b>{s.success}</b></div>
      <div className="tpl-pay__ad tpl-pay__ad--ok"><img src={adPhoto} alt="" /><div><b>{ad?.title ?? 'Hyundai Accent'}</b><span>5 000 000 ₸</span><span>Алматы</span></div></div>
    </div>
  )
  return (
    <div className="st tpl-pay"><span className="tpl-pay__grip" />
      <h3>{methods ? 'Выбор способа оплаты' : s.title}</h3>
      <AdChip {...ad} />
      <div className="tpl-pay__sum"><b>{s.name}</b><b>{price}</b></div>
      {s.lines?.map((l, i) => <p key={i} className="tpl-pay__line">{l}</p>)}
      {s.bullets && <ul className="tpl-pay__bullets">{s.bullets.map((b, i) => <li key={i}>{b}</li>)}</ul>}
      {s.resetViews && <div className="tpl-pay__check"><span>Сбросить просмотры</span><Steppe.Checkbox /></div>}
      {methods && <div className="tpl-pay__methods">
        {paymentMethods.map(m => <button key={m.id} className="tpl-pay__method" onClick={() => onMethod?.(m.id)}>
          {m.icon}<span>{m.label}</span><Steppe.Radio selected={m.id === method} checkmark />
        </button>)}
      </div>}
      <div className="tpl-pay__btns">
        <Steppe.Button label={methods ? `Оплатить ${price.replace(' ', '')}` : `Оплатить со счёта ${price}`} size="l" color={methods && method === 'kaspi' ? 'red-kaspi' : 'blue'} fill onClick={onPay} />
        {s.later && <Steppe.Button label="Оплатить потом" size="l" priority="tertiary" fill onClick={onLater} />}
      </div>
    </div>
  )
}

/** Боттомшит «Способы оплаты» (список без суммы). */
export function PaymentMethodsSheet({ value = 'kaspi', onChange }: { value?: string; onChange?: (id: string) => void }) {
  const list: PaymentMethod[] = [paymentMethods[0], { ...paymentMethods[1], label: 'Visa •••• 4343' }, paymentMethods[2],
    { ...paymentMethods[3], label: 'Личный счёт (0 ед.)' }, { id: 'qiwi', label: 'QIWI-кошелёк', icon: <Steppe.Icon name="qiwi" size={24} color="#ff8c00" /> },
    { id: 'apple', label: 'Apple pay', icon: brand('#000', 'Pay') }]
  return (
    <div className="st tpl-pay"><span className="tpl-pay__grip" />
      <h3>Способы оплаты</h3>
      <div className="tpl-pay__methods">{list.map(m => <button key={m.id} className="tpl-pay__method" onClick={() => onChange?.(m.id)}>
        {m.icon}<span>{m.label}</span><Steppe.Radio selected={m.id === value} checkmark /></button>)}</div>
    </div>
  )
}

/** Promo — карточка пакета 3 в 1 на голубом фоне (объявление, цена, иконки услуг) */
export function PromoCard({ price = '850 ₸' }: { price?: string }) {
  return (
    <div className="tpl-promo__card">
      <AdChip />
      <div className="tpl-pay__sum"><b>VIP + В горячие + ТОП</b><b>{price}</b></div>
      <div className="tpl-promo__icons"><Steppe.Icon name="round-crown" size={18} color="#f04438" /><Steppe.Icon name="round-top" size={18} color="#ff8a00" /><Steppe.Icon name="round-fire" size={18} color="#f04438" /><span>3 услуги на 72 часа</span></div>
    </div>
  )
}

/** .Function Description — верх шита акции: карточка Promo и текст «Акция на продвижение» */
export function PromoDescription({ price = '850 ₸', title = 'Акция на продвижение', text = 'Пакет 3 в 1 с выгодой 60% – подключите услугу и продавайте в кратчайшие сроки!' }: { price?: string; title?: string; text?: string }) {
  return (
    <div className="st tpl-pay tpl-promo tpl-promo--desc">
      <PromoCard price={price} />
      <h3>{title}</h3>
      <p className="tpl-promo__text">{text}</p>
    </div>
  )
}

/** Боттомшит «Акция на продвижение» (пакет 3 в 1). */
export function PromoSheet({ price = '850 ₸', onAction }: { price?: string; onAction?: () => void }) {
  return (
    <div className="st tpl-pay tpl-promo"><span className="tpl-pay__grip" />
      <PromoCard price={price} />
      <h3>Акция на продвижение</h3>
      <p className="tpl-promo__text">Пакет 3 в 1 с выгодой 60% – подключите услугу и продавайте в кратчайшие сроки!</p>
      <Steppe.Button label="Рекламировать" size="l" fill onClick={onAction} />
    </div>
  )
}

const plusFeatures: [string, string][] = [
  ['tenge', 'Поиск авто по фильтру «Ниже средней цены»'], ['bell', 'Уведомления о новых объявлениях'],
  ['sort', 'Точное время публикации объявлений'], ['eye-off', 'Скрытие баннерной рекламы в приложении'],
  ['chart-line-down', 'История изменений цены в объявлении'], ['check-people', 'Выбор авто только от частных продавцов'],
  ['eye-off', 'Скрытие количества ваших объявлений'],
]

export interface KolesaPlusProps { active?: boolean; button?: boolean; price?: string; onBack?: () => void; onFeature?: (i: number) => void; onBuy?: () => void }

/** Шаблон экрана подписки Kolesa Plus. «Plus active» → active, «Button» → button. */
export function KolesaPlus({ active = false, button = true, price = '2 300 ₸', onBack, onFeature, onBuy }: KolesaPlusProps) {
  return (
    <div className="st tpl-plus">
      <Steppe.StatusBar mode="dark" />
      <div className="tpl-plus__hero">
        <button className="tpl-plus__back" aria-label="Назад" onClick={onBack}><Steppe.Icon name="arrow-left" size={20} /></button>
        <h1>Kolesa Plus</h1>
        <p>{active ? 'Подписка активна — все расширенные функции уже доступны' : 'Находите выгодные предложения раньше всех с расширенными функциями'}</p>
        <img src={plusHero} alt="" />
      </div>
      <div className="tpl-plus__sheet">
        <h2>Преимущества</h2>
        {plusFeatures.map(([icon, text], i) => (
          <button key={i} className="tpl-plus__row" onClick={() => onFeature?.(i)}>
            <span className="tpl-plus__ic"><Steppe.Icon name={icon} size={20} color="var(--st-accent-default)" /></span>
            <span>{text}</span><Steppe.Icon name="chevron-right" size={20} color="var(--st-fg-muted)" />
          </button>
        ))}
        {button && !active && <Steppe.Button label={`Подключить на 1 месяц / ${price}`} size="l" fill onClick={onBuy} />}
      </div>
    </div>
  )
}

export type PlusFeature = 'price-history' | 'below-average' | 'private-sellers' | 'no-ads' | 'hide-ads-count' | 'notifications' | 'fresh-ads' | 'reports'
export const featureSlides: Record<PlusFeature, { title: string; text: string; card: ReactNode }> = {
  'price-history': { title: 'Изменение цены', text: 'Смотрите, как и когда менялась цена, и предлагайте справедливую цену', card: <>
    <div className="tpl-pf__cardhead"><b>Изменение цены</b><span className="tpl-pf__plus">PLUS</span><Steppe.Icon name="close" size={16} color="var(--st-fg-muted)" /></div>
    <div className="tpl-pf__price tpl-pf__price--hl"><span>12 февраля 2025</span><span><b>9 050 000 ₸</b><i className="is-down">−500 000 ₸</i></span></div>
    <div className="tpl-pf__price"><span>10 января 2025</span><span><b>9 550 000 ₸</b><i className="is-up">+50 000 ₸</i></span></div></> },
  'below-average': { title: 'Ниже средней цены', text: 'Новый фильтр «Ниже средней цены» поможет найти самые выгодные авто', card: <>
    <div className="tpl-pf__cardhead"><b>Средняя цена на Kolesa.kz</b></div><p className="tpl-pf__p">Это авто на 900 000 ₸ (15%) дешевле похожих</p></> },
  'private-sellers': { title: 'Только от частных продавцов', text: 'Фильтр поможет найти авто от частных продавцов — без дилеров и профессионалов', card: <>
    <div className="tpl-pf__cardhead"><b>Фильтр</b></div><div className="tpl-pf__toggle"><span>Только от частных продавцов</span><Steppe.Toggle selected /></div></> },
  'no-ads': { title: 'Без рекламы', text: 'Ищите авто без отвлекающих рекламных баннеров', card: <div className="tpl-pf__cardhead"><b>Реклама</b><Steppe.Icon name="eye-off" size={20} color="var(--st-fg-muted)" /></div> },
  'hide-ads-count': { title: 'Скрытие количества объявлений', text: 'Покупатели не увидят, что вы продаёте несколько авто сразу', card: <>
    <div className="tpl-pf__cardhead"><b>Другие объявления продавца</b><span>4</span></div><p className="tpl-pf__p">Легковые</p></> },
  'notifications': { title: 'Уведомление о новых объявлениях', text: 'Настройте подписку на поиск и получайте моментальные уведомления по нему', card: <>
    <div className="tpl-pf__cardhead"><b>Новые объявления</b><span>2 мин назад</span></div><p className="tpl-pf__p">5 объявлений с параметрами: Kia Optima, Алматы</p></> },
  'fresh-ads': { title: 'Точное время публикации', text: 'Узнавайте точное время публикации объявления, чтобы не упустить выгодное предложение', card: <div className="tpl-pf__cardhead"><b>Опубликовано сегодня в 12:04</b></div> },
  'reports': { title: 'История авто со скидкой 30%', text: 'Подключите Plus и получите скидку на 3 отчёта. Проверяйте авто по выгодной цене', card: <>
    <div className="tpl-pf__cardhead"><b>3 отчёта</b><span>со скидкой</span></div><p className="tpl-pf__p">Kia Sportage · 15 000 000 ₸</p></> },
}
export const featureOrder = Object.keys(featureSlides) as PlusFeature[]

/** Боттомшит преимущества Kolesa Plus (вид → feature). */
export function PlusFeatureSheet({ feature = 'price-history', button = true, price = '2 300 ₸', onBuy }: { feature?: PlusFeature; button?: boolean; price?: string; onBuy?: () => void }) {
  const f = featureSlides[feature]
  return (
    <div className="st tpl-pf">
      <div className="tpl-pf__top"><span className="tpl-pay__grip tpl-pay__grip--light" /><div className="tpl-pf__card">{f.card}</div></div>
      <div className="tpl-pf__body">
        <h3>{f.title}</h3><p>{f.text}</p>
        <div className="tpl-pf__dots">{featureOrder.map(k => <i key={k} className={k === feature ? 'is-active' : ''} />)}</div>
        {button && <Steppe.Button label={`Подключить на 1 месяц / ${price}`} size="l" fill onClick={onBuy} />}
      </div>
    </div>
  )
}
export * from './blocks'
