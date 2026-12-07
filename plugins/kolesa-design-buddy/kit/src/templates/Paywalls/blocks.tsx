// Саб-компоненты «Новый пейвол» из «🏛 Templates 2.0» (страница «Пейволы»). Basic в Figma = tier 'start'.
// Блоки «Пейвол в ЛК» (PaywallLk*) и карточка «Сверхлимит» (CabinetOfferCard) — в index.tsx, из них собраны экраны.
import { useState } from 'react'
import * as Steppe from '../../steppe'
import { TierMock, type PaywallTier } from './index'
import car from '../assets/paywall-car.png'
import './styles.css'

const label: Record<PaywallTier, string> = { start: 'Start', gold: 'Gold', premium: 'Premium' }
const prices: Record<PaywallTier, string[]> = {
  start: ['3 000 ₸', '1 500 ₸', '1 000 ₸', '500 ₸'], gold: ['4 000 ₸', '1 900 ₸', '1 200 ₸', '700 ₸'], premium: ['5 000 ₸', '2 400 ₸', '1 900 ₸', '900 ₸'],
}
const periods: [string, string][] = [['15 дней / 60 ТОПов', '4 раза в день вверху поиска'], ['15 дней / 30 ТОПов', '2 раза в день вверху поиска'],
  ['7 дней / 14 ТОПов', '2 раза в день вверху поиска'], ['1 день / 2 ТОПа', '2 раза в день вверху поиска']]

/** _Bg — градиентный фон героя (Basic | Gold | Premium) */
export const PaywallBg = ({ tier = 'start' }: { tier?: PaywallTier }) => <div className={`st tpl-pw tpl-pw--${tier} tpl-pwb tpl-pwb__bg`} />

/** _Header — статус-бар и заголовок; Подача — крестик, Лк — стрелка назад */
export function PaywallHeader({ type = 'posting', tier = 'start', title = 'Сделайте объявление заметным', onClose }: { type?: 'posting' | 'cabinet'; tier?: PaywallTier; title?: string; onClose?: () => void }) {
  return (
    <div className={`st tpl-pw tpl-pw--${tier} tpl-pwb tpl-pwb__head`}>
      <Steppe.StatusBar mode="dark" />
      <button type="button" className={`tpl-pwb__nav tpl-pwb__nav--${type}`} aria-label={type === 'posting' ? 'Закрыть' : 'Назад'} onClick={onClose}>
        <Steppe.Icon name={type === 'posting' ? 'close' : 'arrow-left'} size={20} color="#fff" />
      </button>
      <h1>{title}</h1>
    </div>
  )
}

/** _Mockup — телефон с карточкой объявления (Type Start/Basic | Gold | Premium; Size Big | Small) */
export const PaywallMockup = ({ tier = 'start', small }: { tier?: PaywallTier; small?: boolean }) => (
  <div className={`st tpl-pwb tpl-pwb__mock${small ? ' tpl-pwb__mock--s' : ''}`}><TierMock tier={tier} /></div>
)

/** _Cards — карточка объявления внутри мокапа (Basic | Gold | Premium | Muted — бледная) */
export function PaywallCards({ tier = 'start', muted }: { tier?: PaywallTier; muted?: boolean }) {
  return (
    <div className={`st tpl-pwb tpl-pw__card tpl-pwb__card${muted ? ' tpl-pwb__card--muted' : ''}`}>
      <div className="tpl-pw__cardhead"><div><span>Марка, модель</span><b>20 000 000 ₸</b></div><Steppe.Icon name="like" size={16} color="var(--st-accent-default)" /></div>
      {muted || tier === 'start' ? <div className="tpl-pw__row"><img src={car} alt="" className="tpl-pw__img tpl-pw__img--s" /><span className="tpl-pw__lines"><i /><i /></span></div>
        : tier === 'gold' ? <div className="tpl-pw__row"><img src={car} alt="" className="tpl-pw__img" /><img src={car} alt="" className="tpl-pw__img" /></div>
        : <><img src={car} alt="" className="tpl-pw__img tpl-pw__img--l" /><div className="tpl-pw__actions"><span>Написать</span><span>Позвонить</span></div></>}
    </div>
  )
}

/** _Shadow — бледная карточка-тень под мокапом */
export const PaywallShadow = () => <div className="st tpl-pwb tpl-pwb__shadow"><span>Марка, модель</span><b>20 000 000 ₸</b><i /></div>

/** _Type select — переключатель Start | Gold | Premium (Selected 1–3) */
export function PaywallTypeSelect({ tier = 'start', onChange }: { tier?: PaywallTier; onChange?: (t: PaywallTier) => void }) {
  const [v, setV] = useState(tier)
  return (
    <div className="st tpl-pw__tiers tpl-pwb__tiers">
      {(Object.keys(label) as PaywallTier[]).map((t) => <button type="button" key={t} className={t === v ? 'is-active' : ''} onClick={() => { setV(t); onChange?.(t) }}>{label[t]}</button>)}
    </div>
  )
}

/** _Item — вариант пакета (State Default | Pressed | Selected) */
export function PaywallItem({ title = '15 дней / 60 ТОПов', price = '3 000 ₸', note = '4 раза в день вверху поиска', selected, pressed, onClick }: {
  title?: string; price?: string; note?: string; selected?: boolean; pressed?: boolean; onClick?: () => void
}) {
  return (
    <button type="button" className={`st tpl-pw__opt tpl-pwb__opt${selected ? ' is-active' : ''}${pressed ? ' is-pressed' : ''}`} onClick={onClick}>
      <span className="tpl-pw__optmain"><span>{title}</span>{selected && note && <small>{note}</small>}</span>
      <span className="tpl-pw__price">{price}</span>
      <Steppe.Radio selected={!!selected} checkmark />
    </button>
  )
}

/** _Package — список пакетов (Type Basic | Gold | Premium; Selected 1 — первый, 2 — второй, 3 — последний; булево «7 дней») */
export function PaywallPackage({ tier = 'start', selected = 0, sevenDays = true, onSelect }: { tier?: PaywallTier; selected?: number; sevenDays?: boolean; onSelect?: (i: number) => void }) {
  const [v, setV] = useState(selected)
  return (
    <div className="st tpl-pwb__list">
      {periods.map(([t, n], i) => (sevenDays || i !== 2) && <PaywallItem key={t} title={t} note={n} price={prices[tier][i]} selected={i === v} onClick={() => { setV(i); onSelect?.(i) }} />)}
    </div>
  )
}

/** _Button — нижняя кнопка: One — «Выбрать … объявление» | Two — «Другие услуги» + «Рекламировать» */
export function PaywallButton({ two, tier = 'start', onBuy, onOther }: { two?: boolean; tier?: PaywallTier; onBuy?: () => void; onOther?: () => void }) {
  return (
    <div className="st tpl-pwb__btns">
      {two ? <><Steppe.Button label="Другие услуги" size="l" priority="secondary-outline" fill onClick={onOther} /><Steppe.Button label="Рекламировать" size="l" fill onClick={onBuy} /></>
        : <Steppe.Button label={`Выбрать ${label[tier]} объявление`} size="l" fill onClick={onBuy} />}
    </div>
  )
}

/** _Block — белая шторка «Продвижение в поиске» с пакетами */
export function PaywallBlock({ tier = 'start', selected = 0 }: { tier?: PaywallTier; selected?: number }) {
  return <div className="st tpl-pw__sheet tpl-pwb__block"><h2>Продвижение в поиске</h2><PaywallPackage tier={tier} selected={selected} /></div>
}
