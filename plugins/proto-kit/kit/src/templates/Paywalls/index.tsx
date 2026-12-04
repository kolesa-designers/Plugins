// Шаблоны раздела «Пейволы» — Templates 2.0 (y6jS12lk7TKj4gNIn0HyFx):
//  • T.Paywall          — «Пейвол _ new», набор 37:81183 (paywalls/peyvol-new), Selected → tier;
//  • T.PaywallCabinet   — «Пейвол _ лк», 53:96696 (paywalls/peyvol-lk) — платные услуги из кабинета;
//  • T.OverLimit        — «Сверхлимит», 676:16573 (paywalls/sverkhlimit);
//  • T.CabinetOffer     — «Выбор кабинета», 676:18534 (paywalls/vybor-kabineta) — карусель Продавец / Дилер;
//  • T.PublishCabinet   — «Выбор кабинета», набор 896:27955 (paywalls/vybor-kabineta-tip), Тип → type.
// «Пейвол _ new» в макете собран на сторонней библиотеке (чипсы и кнопки) — здесь Steppe-аналоги.
// Устаревшие «Пейвол _ old» и «Прежний пейвол» не переносятся.
import { useState } from 'react'
import * as Steppe from '../../steppe'
import { ScreenFrame, Photo } from '../shared'
import '../shared.css'
import './styles.css'
import car from '../assets/paywall-car.png'
import accent from '../assets/msg-ava-car.png'

export type PaywallTier = 'start' | 'gold' | 'premium'
export interface PaywallOption { title: string; price: string; note?: string }

const tierPrices: Record<PaywallTier, string[]> = {
  start: ['3 000 ₸', '1 500 ₸', '1 000 ₸', '500 ₸'],
  gold: ['4 000 ₸', '1 900 ₸', '1 200 ₸', '700 ₸'],
  premium: ['5 000 ₸', '2 400 ₸', '1 900 ₸', '900 ₸'],
}
const periods = ['30 дней / 60 ТОПов', '15 дней / 30 ТОПов', '7 дней / 14 ТОПов', '1 день / 2 ТОПа']
const tierLabel: Record<PaywallTier, string> = { start: 'Start', gold: 'Gold', premium: 'Premium' }

/** Мокап карточки объявления на герое пейвола: Start — одно фото, Gold — два, Premium — большое фото и кнопки. */
export function TierMock({ tier }: { tier: PaywallTier }) {
  const ghost = <div className="tpl-pw__ghost"><span>Марка, модель</span><b>20 000 000 ₸</b></div>
  return (
    <div className="tpl-pw__phone">
      <div className="tpl-pw__card">
        <div className="tpl-pw__cardhead"><div><span>Марка, модель</span><b>20 000 000 ₸</b></div><Steppe.Icon name="like" size={16} color="var(--st-accent-default)" /></div>
        {tier === 'start' && <div className="tpl-pw__row"><img src={car} alt="" className="tpl-pw__img tpl-pw__img--s" /><span className="tpl-pw__lines"><i /><i /></span></div>}
        {tier === 'gold' && <div className="tpl-pw__row"><img src={car} alt="" className="tpl-pw__img" /><img src={car} alt="" className="tpl-pw__img" /></div>}
        {tier === 'premium' && <>
          <img src={car} alt="" className="tpl-pw__img tpl-pw__img--l" />
          <div className="tpl-pw__actions"><span>Написать</span><span>Позвонить</span></div>
        </>}
      </div>
      {ghost}
    </div>
  )
}

export interface PaywallProps {
  tier?: PaywallTier
  options?: PaywallOption[]
  title?: string
  onTier?: (t: PaywallTier) => void
  onClose?: () => void
  onBuy?: (tier: PaywallTier, index: number) => void
}

/** Шаблон пейвола «Сделайте объявление заметным» (360 px). */
export function Paywall({ tier: tierProp, options, title = 'Сделайте объявление заметным', onTier, onClose, onBuy }: PaywallProps) {
  const [tierState, setTier] = useState<PaywallTier>(tierProp ?? 'start')
  const tier = tierProp ?? tierState
  const [opt, setOpt] = useState(0)
  const list = options ?? periods.map((p, i) => ({ title: p, price: tierPrices[tier][i], note: i === 0 ? '2 раза в день вверху поиска' : undefined }))
  return (
    <div className={`st tpl-pw tpl-pw--${tier}`}>
      <Steppe.StatusBar mode="dark" />
      <div className="tpl-pw__hero">
        <button className="tpl-pw__close" aria-label="Закрыть" onClick={onClose}><Steppe.Icon name="close" size={20} /></button>
        <h1>{title}</h1>
        <TierMock tier={tier} />
        <div className="tpl-pw__tiers">
          {(Object.keys(tierLabel) as PaywallTier[]).map(t => (
            <button key={t} className={t === tier ? 'is-active' : ''} onClick={() => { setTier(t); onTier?.(t) }}>{tierLabel[t]}</button>
          ))}
        </div>
      </div>
      <div className="tpl-pw__sheet">
        <h2>Продвижение в поиске</h2>
        {list.map((o, i) => (
          <button key={i} className={`tpl-pw__opt${i === opt ? ' is-active' : ''}`} onClick={() => setOpt(i)}>
            <span className="tpl-pw__optmain"><span>{o.title}</span>{o.note && <small>{o.note}</small>}</span>
            <span className="tpl-pw__price">{o.price}</span>
            <Steppe.Radio selected={i === opt} checkmark onSelect={() => setOpt(i)} />
          </button>
        ))}
        <Steppe.Button label={`Выбрать ${tierLabel[tier]} объявление`} size="l" fill onClick={() => onBuy?.(tier, opt)} />
      </div>
    </div>
  )
}

export interface PaywallCabinetProps { onBack?: () => void; onBuy?: (id: string) => void; autoRenew?: boolean }

const lkTops: [string, string][] = [['30 дней / 60 ТОПов', '4 раза в день вверху поиска'], ['15 дней / 30 ТОПов', '2 раза в день вверху поиска'],
  ['7 дней / 14 ТОПов', '2 раза в день вверху поиска'], ['1 день / 2 ТОПа', '2 раза в неделю вверху поиска']]

/** _item (Пейвол в ЛК) — строка услуги: название, подпись, кнопка цены (Separator — линия сверху) */
export function PaywallLkItem({ title = '30 дней / 60 ТОПов', subtitle = '4 раза в день вверху поиска', price = '100 ₸', icon, separator, onBuy }: {
  title?: string; subtitle?: string; price?: string; icon?: { name: string; color: string }; separator?: boolean; onBuy?: () => void
}) {
  return (
    <div className={`tpl-pwl__item${separator ? ' tpl-pwl__item--sep' : ''}`}>
      {icon && <Steppe.Icon name={icon.name} size={20} color={icon.color} />}
      <div><b>{title}</b><span>{subtitle}</span></div><Steppe.Button label={price} size="s" onClick={onBuy} />
    </div>
  )
}

/** _TOP — группа пакетов ТОП (булево «7 дней / 14 топов») */
export function PaywallLkTop({ sevenDays = true, onBuy }: { sevenDays?: boolean; onBuy?: (id: string) => void }) {
  return <div className="st tpl-pwl__group">{lkTops.filter((_, i) => sevenDays || i !== 2).map(([t, s], i) => <PaywallLkItem key={t} title={t} subtitle={s} separator={i > 0} onBuy={() => onBuy?.('top-' + i)} />)}</div>
}

/** _3 in 1 — акция «VIP + В горячие + ТОП» */
export function PaywallLk3in1({ onBuy }: { onBuy?: () => void }) {
  return (
    <div className="st tpl-pwl__promo">
      <div className="tpl-pwl__promohead">
        <span className="tpl-pwl__icons"><Steppe.Icon name="round-crown" size={18} /><Steppe.Icon name="round-top" size={18} /><Steppe.Icon name="round-fire" size={18} /></span>
        <b>VIP + В горячие + ТОП</b><span className="tpl-pwl__off">-90%</span>
      </div>
      <div className="tpl-pwl__promosub"><span className="tpl-pwl__tag">Акция</span>150 ₸ за три услуги на 72 часа</div>
      <Steppe.Button label="Подключить три услуги за 150" size="s" color="yellow" fill onClick={onBuy} />
    </div>
  )
}

/** _VIP and Hot — «Стать VIP на 3 дня», «Отправить в горячие» */
export function PaywallLkVipHot({ onBuy }: { onBuy?: (id: string) => void }) {
  return (
    <div className="st tpl-pwl__group">
      <PaywallLkItem icon={{ name: 'round-crown', color: '#f04438' }} title="Стать VIP на 3 дня" subtitle="Выше и заметнее всех" onBuy={() => onBuy?.('vip')} />
      <PaywallLkItem icon={{ name: 'round-fire', color: '#f04438' }} title="Отправить в горячие" subtitle="На главной Kolesa.kz" separator onBuy={() => onBuy?.('hot')} />
    </div>
  )
}

/** _Auto — автопродление с тумблером */
export function PaywallLkAuto({ on = false, price = '210 ₸', onChange }: { on?: boolean; price?: string; onChange?: (v: boolean) => void }) {
  return (
    <div className="st tpl-pwl__group">
      <div className="tpl-pwl__item"><Steppe.Icon name="round-extend" size={20} color="var(--st-accent-default)" /><div><b>Автопродление за {price}</b><span>Объявление будет продлеваться каждые 7 дней</span></div><Steppe.Toggle selected={on} onChange={onChange} /></div>
    </div>
  )
}

/** Шаблон «Пейвол _ лк» — услуги продвижения из кабинета (Steppe). */
export function PaywallCabinet({ onBack, onBuy, autoRenew = false }: PaywallCabinetProps) {
  return (
    <ScreenFrame className="st tpl-pwl" top={<Steppe.NavigationBar title="Рекламируйте объявление" onNavigation={onBack} />}>
      <PaywallLkTop onBuy={onBuy} />
      <PaywallLk3in1 onBuy={() => onBuy?.('combo')} />
      <PaywallLkVipHot onBuy={onBuy} />
      <PaywallLkAuto on={autoRenew} />
    </ScreenFrame>
  )
}

export interface OverLimitProps { price?: string; onClose?: () => void; onDiscount?: () => void; onPay?: () => void; onMore?: () => void }

/** Шаблон «Сверхлимит» — превышен лимит бесплатных объявлений. */
export function OverLimit({ price = '500 ₸', onClose, onDiscount, onPay, onMore }: OverLimitProps) {
  return (
    <ScreenFrame className="st tpl-ol" top={<Steppe.NavigationBar title="" navigation="none" separator={false} right={{ link: 'Закрыть', onClick: onClose }} />}>
      <div className="tpl-ol__body">
        <h2>Превышен лимит бесплатных объявлений</h2>
        <Steppe.Button label="Подать со скидкой" size="l" fill onClick={onDiscount} />
        <Steppe.Button label={`Оплатить сверхлимит ${price}`} size="l" priority="secondary-outline" fill onClick={onPay} />
        <p>Цены указаны за одно объявление</p>
      </div>
      <button className="tpl-ol__more" onClick={onMore}><Steppe.Icon name="info" size={20} color="var(--st-accent-default)" />Подробнее о лимитах</button>
    </ScreenFrame>
  )
}

export interface CabinetOfferProps { onBack?: () => void; onClose?: () => void; onChoose?: (type: 'seller' | 'dealer') => void }

const offerCards = [
    { id: 'seller' as const, icon: 'cars-history', name: 'Продавец', price: '480 ₸', hint: 'Рекомендуется тем, у кого до 10 объявлений',
      perks: [<><b>Сброс счетчика</b> просмотров</>, <>Публикация объявлений на <b>59% дешевле</b></>], note: 'Цена без кабинета Продавца — 500 ₸', cta: 'Стать Продавцом' },
    { id: 'dealer' as const, icon: 'round-crown', name: 'Дилер', price: '305 ₸', hint: 'Рекомендуется тем, у кого больше 10 объявлений',
      perks: [<>Узнаваемость бренда <span className="tpl-co__chip">От дилера</span></>, <>Подробная статистика</>, <>Кабинет с расширенными функциями</>], link: 'Больше преимуществ', cta: 'Стать Дилером' },
]

/** _Card (Сверхлимит) — карточка предложения кабинета: Продавец (Frame 27299) | Дилер (Frame 27306) */
export function CabinetOfferCard({ type = 'seller', onChoose }: { type?: 'seller' | 'dealer'; onChoose?: (type: 'seller' | 'dealer') => void }) {
  const c = offerCards.find((x) => x.id === type)!
  return (
    <div className="tpl-co__card">
      <div className="tpl-co__head">
        <Steppe.Icon name={c.icon} size={24} color="var(--st-accent-default)" />
        <b>{c.name}</b>
        <span className="tpl-co__price"><b>{c.price}</b><small>за объявление</small></span>
      </div>
      <p className="tpl-co__hint">{c.hint}</p>
      <ul>{c.perks.map((p, i) => <li key={i}><Steppe.Icon name="checkmark" size={16} color="#2fb344" /><span>{p}</span></li>)}</ul>
      {c.note && <p className="tpl-co__hint">{c.note}</p>}
      {c.link && <span className="tpl-co__link">{c.link}</span>}
      <div className="tpl-co__cta"><Steppe.Button label={c.cta} size="l" fill onClick={() => onChoose?.(c.id)} /></div>
    </div>
  )
}

/** Шаблон «Выбор кабинета» — предложения для профессионалов (карусель карточек Продавец / Дилер). */
export function CabinetOffer({ onBack, onClose, onChoose }: CabinetOfferProps) {
  return (
    <ScreenFrame className="st tpl-co" top={<Steppe.NavigationBar title="" separator={false} onNavigation={onBack} right={{ link: 'Закрыть', onClick: onClose }} />}>
      <h2 className="tpl-co__title">Предложения для профессионалов:</h2>
      <div className="tpl-co__cards">
        {offerCards.map(c => <CabinetOfferCard key={c.id} type={c.id} onChoose={onChoose} />)}
      </div>
      <p className="tpl-co__terms">Публикуя объявление,<br />вы соглашаетесь <span>с условиями</span></p>
    </ScreenFrame>
  )
}

export interface PublishCabinetProps {
  type?: 'seller' | 'dealer'
  ad?: { title: string; price: string; image?: string }
  onBack?: () => void
  onSubmit?: (resetViews: boolean) => void
}

/** Шаблон «Опубликовать» — оплата подачи в кабинете Продавца или Дилера. */
export function PublishCabinet({ type = 'seller', ad = { title: 'Hyundai Accent', price: '5 млн ₸', image: accent }, onBack, onSubmit }: PublishCabinetProps) {
  const [reset, setReset] = useState(false)
  const price = type === 'dealer' ? '720 ₸' : '480 ₸'
  return (
    <ScreenFrame className="st tpl-pub" top={<Steppe.NavigationBar title="Опубликовать" separator={false} onNavigation={onBack} />}>
      <div className="tpl-pub__body">
        <div className="tpl-pub__ad">
          {ad.image ? <img src={ad.image} alt="" /> : <Photo width={40} height={40} radius={4} />}
          <div><b>{ad.title}</b><span>{ad.price}</span></div>
        </div>
        <div className="tpl-pub__sum"><h2>Подача объявления</h2><b>{price}</b></div>
        <p>Кабинет {type === 'dealer' ? 'Дилера' : 'Продавца'}</p>
        <div className="tpl-pub__check"><span>Сбросить просмотры</span><Steppe.Checkbox checked={reset} onChange={setReset} /></div>
        <Steppe.Button label="Подключить услугу" subText={price} size="xl" fill onClick={() => onSubmit?.(reset)} />
      </div>
    </ScreenFrame>
  )
}

export * from './blocks'
