// Саб-компоненты «Галереи» из «🏛 Templates 2.0»: шапка, кнопки, контакты, контент бэкдропа и сам бэкдроп. Steppe.
import { useState } from 'react'
import * as Steppe from '../../steppe'
import '../Ad/styles.css'
import './styles.css'

/** Navigation bar — «Закрыть», «1 из 15», настройки, поделиться (тёмная) */
export function GalleryNavBar({ index = 1, total = 15, onClose, onSettings, onShare }: { index?: number; total?: number; onClose?: () => void; onSettings?: () => void; onShare?: () => void }) {
  return (
    <div className="st tpl-gal__bar tpl-galb__bar">
      <button aria-label="Закрыть" onClick={onClose}><Steppe.Icon name="close" size={20} /></button>
      <span className="tpl-gal__count">{index} из {total}</span>
      <button aria-label="Настройки" onClick={onSettings}><Steppe.Icon name="settings" size={24} /></button>
      <button aria-label="Поделиться" onClick={onShare}><Steppe.Icon name="share-android" size={24} /></button>
    </div>
  )
}

/** Кнопки — Позвонить | Написать и позвонить | Рассчитать кредит */
export function GalleryButtons({ type = 'write-call', onCall, onWrite, onCredit }: { type?: 'call' | 'write-call' | 'credit'; onCall?: () => void; onWrite?: () => void; onCredit?: () => void }) {
  return (
    <div className="st tpl-galb__btns">
      {type === 'credit' ? <Steppe.Button label="Рассчитать Кредит" icon="kaspi" color="red-kaspi" fill onClick={onCredit} />
        : <>{type === 'write-call' && <Steppe.Button label="Написать" fill onClick={onWrite} />}<Steppe.Button label="Позвонить" color="green" fill onClick={onCall} /></>}
    </div>
  )
}

/** Контакты — низ галереи: название, цена, платёж в месяц, кнопки (булевы Кнопки, Платёж в месяц, Цена, Год выпуска) */
export function GalleryContacts({ title = 'Toyota Corolla', year = '2021', price = '4 100 000 ₸', monthly = '136 498 ₸', showYear = true, showPrice = true, showMonthly = true, buttons = true, onCall, onWrite }: {
  title?: string; year?: string; price?: string; monthly?: string; showYear?: boolean; showPrice?: boolean; showMonthly?: boolean; buttons?: boolean; onCall?: () => void; onWrite?: () => void
}) {
  return (
    <div className="st tpl-galb__contacts">
      <span>{title}{showYear && `, ${year}`}</span>
      {(showPrice || showMonthly) && <div className="tpl-galb__price">{showPrice && <b>{price}</b>}{showPrice && showMonthly && <i />}{showMonthly && <><span className="tpl-galb__monthly">{monthly}</span><small>x60</small></>}</div>}
      {buttons && <GalleryButtons onCall={onCall} onWrite={onWrite} />}
    </div>
  )
}

export type GalleryContentType = 'calculator' | 'callback' | 'private'
/** Контент — содержимое бэкдропа: Калькулятор | Обратный звонок | Частный продавец (контакты); булево «З/П проект в Kaspi.kz» */
export function GalleryContent({ type = 'calculator', kaspiSalary, price = '10 500 000 ₸', monthly = '290 017 ₸', phones = ['+ 7 777 123 45 67', '+ 7 777 123 45 67'], onSubmit, onClose, onCredit }: {
  type?: GalleryContentType; kaspiSalary?: boolean; price?: string; monthly?: string; phones?: string[]; onSubmit?: () => void; onClose?: () => void; onCredit?: () => void
}) {
  const [term, setTerm] = useState('60')
  const close = <button type="button" className="tpl-galb__close" aria-label="Закрыть" onClick={onClose}><Steppe.Icon name="close" size={20} color="var(--st-fg-muted)" /></button>
  if (type === 'callback') return (
    <div className="st tpl-galb__content">
      <div className="tpl-galb__head"><b>Заказать обратный звонок</b>{close}</div>
      <p>Оставьте контакты и менеджер автосалона вам перезвонит</p>
      <Steppe.Input label="Номер телефона" required defaultValue="+7 705 287 55 44" inputMode="tel" />
      <Steppe.Input label="Имя" required />
      <Steppe.Button label="Отправить" fill onClick={onSubmit} />
    </div>
  )
  if (type === 'private') return (
    <div className="st tpl-galb__content">
      <div className="tpl-galb__head"><b>Контакты продавца</b>{close}</div>
      <div className="tpl-galb__warn">Внимание! Покупая, никогда не отправляйте предоплату. Вы можете потерять свои деньги! <span>Подробнее</span></div>
      {phones.map((p, i) => <Steppe.TableCell key={i} title={p} icon="phone-fill" right="arrow" bottomSeparator={i < phones.length - 1} />)}
    </div>
  )
  return (
    <div className="st tpl-galb__content">
      <div className="tpl-ad__plate"><span>Ежемесячный платёж</span><Steppe.Label label={monthly} type="alt-accent" /></div>
      <Steppe.Input label="Стоимость авто" defaultValue={price} />
      <Steppe.Input label="Первоначальный взнос" defaultValue="1 050 000 ₸" />
      <div className="tpl-ad__term"><span>Срок кредита, месяцев</span><Steppe.SegmentedControl segments={['12', '24', '36', '48', '60']} value={term} onChange={setTerm} /></div>
      {kaspiSalary && <div className="tpl-galb__salary"><span>Получаю зарплату на Kaspi.kz</span><Steppe.Toggle /></div>}
      <Steppe.Button label="Рассчитать Кредит" icon="kaspi" color="red-kaspi" fill onClick={onCredit} />
    </div>
  )
}

/** Backdrop — затемнённый экран галереи с шитом снизу (Вариант Калькулятор | Контакты | Обратный звонок) */
export function GalleryBackdrop({ variant = 'calculator' }: { variant?: 'calculator' | 'contacts' | 'callback' }) {
  return (
    <div className="st tpl-galb__backdrop">
      <div className="tpl-galb__sheet"><span className="tpl-gal__grip" /><GalleryContent type={variant === 'contacts' ? 'private' : variant} /></div>
      {variant === 'callback' && <div className="tpl-galb__kbd" aria-hidden>{['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', ''].map((k, i) => <span key={i}>{k}</span>)}</div>}
    </div>
  )
}
