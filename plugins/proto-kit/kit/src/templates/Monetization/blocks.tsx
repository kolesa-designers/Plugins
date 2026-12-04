// Саб-компоненты «Способы оплаты» (payment-sheets) из «🏛 Templates 2.0». Steppe, 360 px.
// Варианты «_Top content», «_Услуга», «_Item and price» со страницы «Архив» устарели и не переносятся.
import type { ReactNode } from 'react'
import * as Steppe from '../../steppe'
import { paymentMethods, featureSlides, featureOrder, type PaymentMethod, type PlusFeature } from './index'
import adPhoto from '../assets/msg-ava-car.png'
import './styles.css'

const brand = (bg: string, text: string, color = '#fff') => <span className="tpl-pay__brand" style={{ background: bg, color }}>{text}</span>
const Up = () => <Steppe.Icon name="round-top-fill" size={20} color="#ff8a00" />

/** _icons — иконки подключённых услуг на карточке (Number Many | One) */
export function PayIcons({ many }: { many?: boolean }) {
  return <span className="tpl-payb__icons">{many ? <><Steppe.Icon name="round-crown-fill" size={20} color="#f04438" /><Steppe.Icon name="round-fire-fill" size={20} color="#f04438" /><Up /></> : <Up />}</span>
}

/** _Card — карточка объявления в шите (Size M — с городом | S — компактная; булево Icon — иконки услуг) */
export function PayAdCard({ size = 'm', icon = true, title = 'Hyundai Accent', image = adPhoto }: { size?: 'm' | 's'; icon?: boolean; title?: string; image?: string }) {
  return (
    <div className={`st tpl-payb__card tpl-payb__card--${size}`}>
      <img src={image} alt="" />
      <div><b>{title}</b>{size === 'm' ? <><span className="tpl-payb__dark">5 000 000 ₸</span><span>Алматы</span></> : <span>5 млн ₸</span>}</div>
      {icon && <PayIcons />}
    </div>
  )
}

/** _Line — строка услуги в «пузыре» (Icon Yes | No; булево Price) */
export const PayLine = ({ text = 'Text', price = '000 ₸', icon = true, showPrice = true }: { text?: string; price?: string; icon?: boolean; showPrice?: boolean }) => (
  <div className="tpl-payb__line">{icon && <Up />}<span>{text}</span>{showPrice && <b>{price}</b>}</div>
)

/** _Bubble — серая плашка со списком услуг (Type With icons | Without icons; булево Подзаголовок) */
export function PayBubble({ icons = true, subtitle = 'Подзаголовок', items = ['Text', 'Text', 'Text', 'Text', 'Text', 'Text'] }: { icons?: boolean; subtitle?: string | false; items?: string[] }) {
  return <div className="st tpl-payb__bubble">{subtitle && <b>{subtitle}</b>}{items.map((t, i) => <PayLine key={i} text={t} icon={icons} showPrice={icons} />)}</div>
}

/** _Услуга_2 — название и цена услуги (Type Описание | Описание + чекбокс | Плашка | Сверхлимит) */
export function PayService({ type = 'description', title = 'Название', price = '1 500 ₸', description = 'Описание' }: { type?: 'description' | 'checkbox' | 'bubble' | 'overlimit'; title?: string; price?: string; description?: string }) {
  if (type === 'overlimit') return <div className="st tpl-payb__svc"><PayBanner /></div>
  return (
    <div className="st tpl-payb__svc">
      <div className="tpl-pay__sum"><b>{title}</b><b>{price}</b></div>
      {type !== 'bubble' && <p className="tpl-pay__line">{description}</p>}
      {type === 'checkbox' && <div className="tpl-pay__check"><span>Сбросить просмотры</span><Steppe.Checkbox /></div>}
      {type === 'bubble' && <PayBubble />}
    </div>
  )
}

/** _Banner — «Объявление сверх лимита», 750 ₸ */
export function PayBanner({ price = '750 ₸' }: { price?: string }) {
  return (
    <div className="st tpl-payb__banner">
      <Steppe.Icon name="info-fill" size={20} color="#ff8a00" />
      <div><b>Объявление сверх лимита</b><span>Достигнут лимит бесплатных объявлений</span></div><b>{price}</b>
    </div>
  )
}

const MethodsList = ({ list, value, onChange }: { list: PaymentMethod[]; value?: string; onChange?: (id: string) => void }) => (
  <div className="tpl-pay__methods">{list.map((m) => <button type="button" key={m.id} className="tpl-pay__method" onClick={() => onChange?.(m.id)}>
    {m.icon}<span>{m.label}</span>{value !== undefined && <Steppe.Radio selected={m.id === value} checkmark />}</button>)}</div>
)

/** _Методы оплаты — Kaspi, Visa, карта, личный счёт (с радио) */
export function PayMethods({ value = 'kaspi', onChange }: { value?: string; onChange?: (id: string) => void }) {
  return <div className="st tpl-payb__methods"><MethodsList list={paymentMethods} value={value} onChange={onChange} /></div>
}

const topUpList = (): PaymentMethod[] => [paymentMethods[0], { ...paymentMethods[1], label: 'Visa •••• 4343' }, paymentMethods[2],
  { id: 'qiwi', label: 'QIWI-кошелёк', icon: <Steppe.Icon name="qiwi" size={24} color="#ff8c00" /> },
  { id: 'beeline', label: 'Баланс Beeline', icon: brand('#ffc800', 'B', '#000') },
  { id: 'activ', label: 'Баланс Activ/KCell', icon: brand('#f04438', 'a') },
  { id: 'more', label: 'Другие способы', icon: <i className="tpl-payb__more">•••</i> }]
const methodsList = (): PaymentMethod[] => [paymentMethods[0], { ...paymentMethods[1], label: 'Visa •••• 4343' }, paymentMethods[2],
  { ...paymentMethods[3], label: 'Личный счёт (0 ед.)' }, { id: 'qiwi', label: 'QIWI-кошелёк', icon: <Steppe.Icon name="qiwi" size={24} color="#ff8c00" /> },
  { id: 'apple', label: 'Apple pay', icon: brand('#1a7beb', 'A') }]

export type PayTopType = 'overlimit-paid' | 'service-on' | 'renewed' | 'methods' | 'top-up' | 'precheck'
/** _Top content_2 — верх боттомшита оплаты (Type: Сверхлимит оплачен | Услуга подключена | Объявление продлено | Способы оплаты | Пополнение | Предчек и оплата) */
export function PayTopContent({ type = 'precheck', onClose, children }: { type?: PayTopType; onClose?: () => void; children?: ReactNode }) {
  const ok: Partial<Record<PayTopType, string>> = { 'overlimit-paid': 'Сверхлимит оплачен', 'service-on': 'Услуга подключена', renewed: 'Объявление продлено' }
  if (ok[type]) return (
    <div className="st tpl-pay tpl-payb__top"><span className="tpl-pay__grip" />
      <div className="tpl-pay__okhead"><Steppe.Icon name="checkmark-circle-fill" size={24} color="#2fb344" /><b>{ok[type]}</b></div>
      {type === 'overlimit-paid' && <p className="tpl-pay__line">Объявление будет опубликовано после проверки</p>}
      <PayAdCard icon={type === 'service-on'} />
    </div>
  )
  const close = <button type="button" className="tpl-payb__close" aria-label="Закрыть" onClick={onClose}><Steppe.Icon name="close" size={24} color="var(--st-fg-muted)" /></button>
  return (
    <div className="st tpl-pay tpl-payb__top"><span className="tpl-pay__grip" />
      <div className="tpl-payb__head"><h3>{type === 'precheck' ? 'Выбор способа оплаты' : 'Способы оплаты'}</h3>{close}</div>
      {type === 'precheck' ? <><PayAdCard size="s" /><PayService />{children}<MethodsList list={paymentMethods} value="kaspi" /></>
        : <MethodsList list={type === 'top-up' ? topUpList() : methodsList()} />}
    </div>
  )
}

/** _Button set — кнопки шита (Type Kaspi — красная | Primary — синяя; булево «2 button» — + «Оплатить потом») */
export function PayButtonSet({ kaspi, two, price = '1 500 ₸', onPay, onLater }: { kaspi?: boolean; two?: boolean; price?: string; onPay?: () => void; onLater?: () => void }) {
  return (
    <div className="st tpl-payb__btns">
      <Steppe.Button label={`Оплатить ${price}`} size="l" color={kaspi ? 'red-kaspi' : 'blue'} fill onClick={onPay} />
      {two && <Steppe.Button label="Оплатить потом" size="l" priority="tertiary" fill onClick={onLater} />}
    </div>
  )
}

/** _Оплата на стороне — экран внешней оплаты (Оплата выбранным способом | Каспи — «Kaspi Оплачено» + кнопка) */
export function PayExternal({ kaspi, button = 'Вернуться в Kolesa.kz', onDone }: { kaspi?: boolean; button?: string; onDone?: () => void }) {
  return (
    <div className="st tpl-payb__ext">
      <Steppe.StatusBar />
      <div className="tpl-payb__extbody">{kaspi ? <><Steppe.Icon name="kaspi" size={48} color="#f14635" /><b>Kaspi<br />Оплачено</b></> : <b>Оплата выбранным<br />способом</b>}</div>
      {kaspi && <div className="tpl-payb__extbtn"><Steppe.Button label={button} size="l" fill onClick={onDone} /></div>}
    </div>
  )
}

/** _Placeholder — заглушка экрана 360×800 под шитом */
export const PayPlaceholder = ({ text = 'Placeholder' }: { text?: string }) => <div className="st tpl-payb__ph"><span>{text}</span></div>

// ── Kolesa Plus: саб-компоненты шита преимуществ и экрана подписки

/** _BG — фиолетово-синий градиент верха шита преимуществ */
export const PlusBg = ({ children }: { children?: ReactNode }) => <div className="st tpl-pf__top tpl-plusb__bg">{children}</div>

/** _image/Content — иллюстрация преимущества на градиенте (вид 1–8 / История авто → feature) */
export const PlusImageContent = ({ feature = 'price-history' }: { feature?: PlusFeature }) => (
  <div className="st tpl-pf tpl-plusb"><PlusBg><div className="tpl-pf__card">{featureSlides[feature].card}</div></PlusBg></div>
)

/** _Dots — точка (Current | Default); _Carousel — 8 точек (Selected 1–8) */
export const PlusDots = ({ current }: { current?: boolean }) => <i className={`tpl-plusb__dot${current ? ' is-active' : ''}`} />
export const PlusCarousel = ({ selected = 1 }: { selected?: number }) => (
  <span className="st tpl-plusb__dots">{featureOrder.map((k, i) => <PlusDots key={k} current={i + 1 === selected} />)}</span>
)

/** _Function Description — заголовок и описание преимущества, точки, кнопка подключения */
export function PlusFunctionDescription({ feature = 'price-history', button = true, price = '2 300 ₸', onBuy }: { feature?: PlusFeature; button?: boolean; price?: string; onBuy?: () => void }) {
  const f = featureSlides[feature]
  return (
    <div className="st tpl-pf tpl-plusb">
      <div className="tpl-pf__body">
        <h3>{f.title}</h3><p>{f.text}</p>
        <PlusCarousel selected={featureOrder.indexOf(feature) + 1} />
        {button && <Steppe.Button label={`Подключить на 1 месяц / ${price}`} size="l" fill onClick={onBuy} />}
      </div>
    </div>
  )
}

/** _Преимущества — строка преимущества в экране подписки (булево Label — плашка «Новое») */
export function PlusAdvantage({ icon = 'tenge', text = 'Выгодные объявления ниже средней цены', label, onClick }: { icon?: string; text?: string; label?: boolean; onClick?: () => void }) {
  return (
    <button type="button" className="st tpl-plus__row tpl-plusb__row" onClick={onClick}>
      <span className="tpl-plus__ic"><Steppe.Icon name={icon} size={20} color="var(--st-accent-default)" /></span>
      <span>{text}{label && <em className="tpl-plusb__new">Новое</em>}</span><Steppe.Icon name="chevron-right" size={20} color="var(--st-fg-muted)" />
    </button>
  )
}

/** _Banner_Plus — плашка PLUS (Статус inactive — «Подробнее» на градиенте | active — «Активен до …»; Платформа Android | web) */
export function PlusBanner({ active, web, until = '23.09.24', onClick }: { active?: boolean; web?: boolean; until?: string; onClick?: () => void }) {
  return (
    <button type="button" className={`st tpl-plusb__banner${active ? ' is-active' : ''}${web ? ' is-web' : ''}`} onClick={onClick}>
      <i>PLUS</i><span>{active ? `Активен до ${until}` : 'Подробнее'}</span>
    </button>
  )
}
