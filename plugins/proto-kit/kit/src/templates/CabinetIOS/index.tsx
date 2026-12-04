// iOS-шаблоны кабинета из «🏛 Templates 2.0» (y6jS12lk7TKj4gNIn0HyFx), страница «ЛК»:
//  • «ЛК iOS» 35:31667 (ключ 6d9e436db5…, id каталога cabinet/lk-ios) — boolean «Show Resale Реактивационный баннер» → проп resaleBanner;
//  • «Мои объявления iOS» 54:92238 (ключ 7005acda7a…) — ось Chapter → проп chapter;
//  • саб-компоненты: _Top block, _Wallet, _Resale Реактивационные баннеры, _Adverts, _Card (iOS, оси Category × Chapter).
// Кадр 375 px, системный шрифт iOS, цвета — токены Steppe. Фото объявлений — заглушки.
import type { ReactNode } from 'react'
import * as Steppe from '../../steppe'
import { Photo } from '../shared'
import '../shared.css'
import './styles.css'

/* ── iOS-обвязка ─────────────────────────────────────────── */
export function IOSStatusBar({ time = '9:41' }: { time?: string }) {
  return (
    <div className="tpl-ios__status">
      <span>{time}</span>
      <span className="tpl-ios__status-icons" aria-hidden>
        <svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor"><rect x="0" y="8" width="3" height="4" rx="1" /><rect x="5" y="5.5" width="3" height="6.5" rx="1" /><rect x="10" y="3" width="3" height="9" rx="1" /><rect x="15" y="0" width="3" height="12" rx="1" /></svg>
        <svg width="16" height="12" viewBox="0 0 16 12" fill="currentColor"><path d="M8 12 5.6 9.4a3.4 3.4 0 0 1 4.8 0L8 12Zm-4-4.2L2.3 6a8 8 0 0 1 11.4 0L12 7.8a5.6 5.6 0 0 0-8 0ZM.6 4.3 0 3.7l-.1-.1A11.4 11.4 0 0 1 16 3.6l-1.7 1.7a9 9 0 0 0-13.7-1Z" /></svg>
        <svg width="26" height="12" viewBox="0 0 26 12" fill="none"><rect x=".5" y=".5" width="22" height="11" rx="3.5" stroke="currentColor" opacity=".4" /><rect x="2" y="2" width="19" height="8" rx="2" fill="currentColor" /><path d="M24 4v4c.8-.3 1.3-1.1 1.3-2S24.8 4.3 24 4Z" fill="currentColor" opacity=".4" /></svg>
      </span>
    </div>
  )
}

/** Navigation bar iOS: заголовок слева (корневой экран) или «назад» + заголовок */
export function IOSNavBar({ title, back, right, onBack }: { title: string; back?: boolean; right?: ReactNode; onBack?: () => void }) {
  return (
    <header className="tpl-ios__nav">
      <IOSStatusBar />
      <div className="tpl-ios__nav-row">
        {back && <button type="button" className="tpl-ios__icon-btn" aria-label="Назад" onClick={onBack}><Steppe.Icon name="arrow-left" size={20} /></button>}
        <h1>{title}</h1>
        {right}
      </div>
    </header>
  )
}

export type IOSTab = 'main' | 'favorites' | 'add' | 'messages' | 'profile'
/** Bottom app bar iOS: Kolesa.kz, Избранное, Подать, Сообщения, Кабинет + home indicator */
export function IOSTabBar({ selected = 'profile', onSelect }: { selected?: IOSTab; onSelect?: (t: IOSTab) => void }) {
  const tabs: [IOSTab, string, string][] = [['main', 'home', 'Kolesa.kz'], ['favorites', 'like', 'Избранное'], ['add', 'add-circle-fill', 'Подать'], ['messages', 'message', 'Сообщения'], ['profile', 'profile-fill', 'Кабинет']]
  return (
    <nav className="tpl-ios__tabs">
      <div className="tpl-ios__tabs-row">
        {tabs.map(([k, icon, label]) => (
          <button type="button" key={k} className={`tpl-ios__tab${selected === k ? ' is-on' : ''}${k === 'add' ? ' tpl-ios__tab--add' : ''}`} onClick={() => onSelect?.(k)}>
            <Steppe.Icon name={icon} size={k === 'add' ? 28 : 24} />{label}
          </button>
        ))}
      </div>
      <span className="tpl-ios__home" />
    </nav>
  )
}

const Chevron = () => <Steppe.Icon name="chevron-right" size={20} color="var(--st-fg-muted)" />

/* ── Блоки «ЛК iOS» ──────────────────────────────────────── */
/** _Top block: имя, телефон, плашка Kolesa Plus, «История авто» */
export function CabinetIOSTop({ name = 'Имя пользователя', phone = '+7 777 123 45 67', onItem }: { name?: string; phone?: string; onItem?: (k: string) => void }) {
  return (
    <section className="tpl-ios__card tpl-ios__top">
      <h2 className="tpl-ios__name">{name}</h2>
      <button type="button" className="tpl-ios__row" onClick={() => onItem?.('phone')}><Steppe.Icon name="phone" size={24} color="var(--st-fg-muted)" /><span>{phone}</span><Chevron /></button>
      <button type="button" className="tpl-ios__plus" onClick={() => onItem?.('kolesa-plus')}><i>PLUS</i><span>Подробнее</span></button>
      <button type="button" className="tpl-ios__row" onClick={() => onItem?.('car-history')}><Steppe.Icon name="sheet" size={24} color="var(--st-fg-muted)" /><span>История авто</span><Chevron /></button>
    </section>
  )
}

/** _Wallet: баланс, номер счёта, «Пополнить счёт» */
/** _Plus block (iOS) — плашка PLUS: Promo («Подробнее», градиент) | Active («Активен до …», светлая) */
export function CabinetIOSPlusBlock({ active, until = '23.09.24', onClick }: { active?: boolean; until?: string; onClick?: () => void }) {
  return active
    ? <button type="button" className="tpl-ios__plus tpl-ios__plus--active" onClick={onClick}><i>PLUS</i><span>Активен до {until}</span></button>
    : <button type="button" className="tpl-ios__plus" onClick={onClick}><i>PLUS</i><span>Подробнее</span></button>
}

/** _Username (iOS) — имя (Filled) или «Напишите имя ✎» (Empty) */
export function CabinetIOSUsername({ name = 'Имя пользователя', empty, onEdit }: { name?: string; empty?: boolean; onEdit?: () => void }) {
  return (
    <div className="tpl-ios__card">
      {empty ? <button type="button" className="tpl-ios__editname" onClick={onEdit}>Напишите имя <Steppe.Icon name="edit" size={18} color="currentColor" /></button> : <h2 className="tpl-ios__name">{name}</h2>}
    </div>
  )
}

/** _User block (iOS) — телефон, PLUS, История авто; Profi/dealer — ещё «Мои компании», «Спецпредложения», PLUS Business */
export function CabinetIOSUserBlock({ type = 'default', phone = '+7 777 123 45 67', companies = true, plusActive, onItem }: {
  type?: 'default' | 'seller' | 'dealer'; phone?: string; companies?: boolean; plusActive?: boolean; onItem?: (k: string) => void
}) {
  const go = (k: string) => () => onItem?.(k)
  const dealer = type === 'dealer'
  return (
    <section className="tpl-ios__card tpl-ios__top">
      <button type="button" className="tpl-ios__row" onClick={go('phone')}><Steppe.Icon name="phone" size={24} color="var(--st-fg-muted)" /><span>{phone}</span><Chevron /></button>
      <CabinetIOSPlusBlock active={plusActive} onClick={go('kolesa-plus')} />
      {dealer && companies && <button type="button" className="tpl-ios__row" onClick={go('companies')}><Steppe.Icon name="shop-parts" size={24} color="var(--st-fg-muted)" /><span>Мои компании</span><Chevron /></button>}
      {dealer && <button type="button" className="tpl-ios__row" onClick={go('offers')}><Steppe.Icon name="price-tag" size={24} color="var(--st-fg-muted)" /><span>Спецпредложения</span><Chevron /></button>}
      <button type="button" className="tpl-ios__row" onClick={go('car-history')}><Steppe.Icon name="sheet" size={24} color="var(--st-fg-muted)" /><span>История авто</span><Chevron /></button>
      {dealer && <button type="button" className="tpl-ios__row tpl-ios__row--top" onClick={go('plus-business')}><span className="tpl-ios__pb">+</span><span><b>Перейти на PLUS Business</b><small>Новые функции для эффективных продаж</small></span><Chevron /></button>}
    </section>
  )
}

/** _Resale status banner (iOS) — «Выкуп авто от Kolesa.kz», ожидание звонка */
export function CabinetIOSResaleStatus({ image, onClick }: { image?: string; onClick?: () => void }) {
  return (
    <section className="tpl-ios__resale">
      <div className="tpl-ios__resale-row"><div><b>Выкуп авто от Kolesa.kz</b><span>Ожидайте звонка от Kolesa.kz в течение <b>15 минут</b></span></div><Photo src={image} width={48} height={48} radius={6} /></div>
      <button type="button" className="tpl-ios__btn tpl-ios__btn--white" onClick={onClick}>Узнать подробнее</button>
    </section>
  )
}

export function CabinetIOSWallet({ balance = '20 583 ед.', account = '№1293043', onItem }: { balance?: string; account?: string; onItem?: (k: string) => void }) {
  return (
    <section className="tpl-ios__card tpl-ios__wallet">
      <div className="tpl-ios__wallet-row"><b>{balance}</b><button type="button" onClick={() => onItem?.('account')}>Счёт <Chevron /></button></div>
      <span className="tpl-ios__acc">{account} <Steppe.Icon name="copy" size={18} color="var(--st-accent-default)" /></span>
      <button type="button" className="tpl-ios__btn tpl-ios__btn--secondary" onClick={() => onItem?.('top-up')}>Пополнить счёт</button>
    </section>
  )
}

/** _Resale Реактивационные баннеры: «Продайте авто за 1 час» */
export function CabinetIOSResaleBanner({ title = 'Продайте авто за 1 час', price = '15 500 000 ₸', image, onClick }: { title?: string; price?: string; image?: string; onClick?: () => void }) {
  return (
    <section className="tpl-ios__resale">
      <div className="tpl-ios__resale-row"><Photo src={image} width={48} height={48} radius={6} /><div><b>{title}</b><span>Предварительная цена — <b>{price}</b></span></div></div>
      <button type="button" className="tpl-ios__btn tpl-ios__btn--white" onClick={onClick}>Узнать подробнее</button>
    </section>
  )
}

export const myAdsChapters = ['На сайте', 'У модератора', 'В архиве', 'В неоплаченных', 'Черновики', 'Удалённые'] as const
/** _Adverts: список разделов «Мои объявления» со счётчиками и «Подать объявление» */
export function CabinetIOSAdverts({ counts = [2, 1, 6, 3, 34, 14], onChapter, onPost }: { counts?: number[]; onChapter?: (c: string) => void; onPost?: () => void }) {
  return (
    <section className="tpl-ios__card tpl-ios__adverts">
      <h3>Мои объявления</h3>
      {myAdsChapters.map((c, i) => (
        <button type="button" key={c} className="tpl-ios__row tpl-ios__row--line" onClick={() => onChapter?.(c)}><span>{c}</span><em>{counts[i]}</em><Chevron /></button>
      ))}
      <button type="button" className="tpl-ios__btn tpl-ios__btn--primary" onClick={onPost}>Подать объявление</button>
    </section>
  )
}

export interface CabinetIOSProps {
  /** boolean «Show Resale Реактивационный баннер» */
  resaleBanner?: boolean
  name?: string
  phone?: string
  balance?: string
  account?: string
  counts?: number[]
  onSettings?: () => void
  onItem?: (k: string) => void
  onChapter?: (c: string) => void
  onTab?: (t: IOSTab) => void
}

/** Шаблон «ЛК iOS» — Мой кабинет на iOS (375 px). */
export function CabinetIOS({ resaleBanner = true, name, phone, balance, account, counts, onSettings, onItem, onChapter, onTab }: CabinetIOSProps) {
  return (
    <div className="st tpl-ios tpl-ios--cab">
      <div className="tpl-ios__sticky"><IOSNavBar title="Мой кабинет" right={<button type="button" className="tpl-ios__icon-btn" aria-label="Настройки" onClick={onSettings}><Steppe.Icon name="settings" size={24} color="var(--st-accent-default)" /></button>} /></div>
      <div className="tpl-ios__body">
        <CabinetIOSTop name={name} phone={phone} onItem={onItem} />
        <CabinetIOSWallet balance={balance} account={account} onItem={onItem} />
        {resaleBanner && <CabinetIOSResaleBanner onClick={() => onItem?.('reactivation')} />}
        <CabinetIOSAdverts counts={counts} onChapter={onChapter} onPost={() => onItem?.('post')} />
      </div>
      <div className="tpl-ios__sticky tpl-ios__sticky--bottom"><IOSTabBar selected="profile" onSelect={onTab} /></div>
    </div>
  )
}

/* ── «Мои объявления iOS» ────────────────────────────────── */
export type MyAdIOSCategory = 'cars' | 'moto' | 'water' | 'parts' | 'commercial' | 'services'
export type MyAdIOSChapter = 'site-xl' | 'site-s' | 'moderation' | 'archive-limit' | 'archive' | 'unpaid' | 'draft-full' | 'draft-min' | 'draft-year' | 'draft-price' | 'deleted'

const catTitle: Record<MyAdIOSCategory, [string, string]> = {
  cars: ['Hyundai Accent', '4 млн ₸, Шымкент'], moto: ['Yamaha YZF-R7 2020 года', '4 млн ₸, Шымкент'], water: ['Катер', '4 млн ₸, Шымкент'],
  parts: ['Свеча', '10 000 ₸, Шымкент'], commercial: ['Avia A75 2020 года', '4 млн ₸, Шымкент'], services: ['Ремонт кузова', '4 млн ₸, Шымкент'],
}

const Btn = ({ kind = 'secondary', children, onClick }: { kind?: 'primary' | 'secondary'; children: ReactNode; onClick?: () => void }) =>
  <button type="button" className={`tpl-ios__btn tpl-ios__btn--${kind}`} onClick={onClick}>{children}</button>

const svcIcons = ['round-crystal-fill', 'round-crown-fill', 'round-cup-fill', 'round-top-fill', 'round-fire-fill']
const svcColors = ['#1a7beb', '#ff6e00', '#fc2e2b', '#fc2e2b', '#fc2e2b']

/** _Promotion iOS: «Продать выгодно» — пакеты и разовые услуги (в _Card «На сайте XL») */
export function MyAdIOSPromotion({ onBuy }: { onBuy?: (s: string) => void }) {
  const packs = [['round-rocket-fill', '#f23d3d', 'Пакет услуг Турбо х10', 'Объявление просматривают в 10 раз больше', '-83%'], ['round-crystal-fill', '#1a7beb', 'Пакет услуг Быстро х5', 'Объявление просматривают в 5 раз больше', '-78%']]
  const single = [['round-extend-fill', '#1a7beb', 'Продлить на неделю', '', '215 ₸'], ['round-crown-fill', '#f23d3d', 'Стать VIP на 3 дня', 'Выше и заметнее всех', '1000 ₸'], ['round-fire-fill', '#f23d3d', 'Отправить в горячие', 'На главной Kolesa.kz', '1000 ₸'], ['round-top-fill', '#ff8a00', 'Отправить в «ТОП»', 'Выше бесплатных объявлений', '1000 ₸']]
  return (
    <div className="tpl-ios__promo">
      <h4>Продать выгодно</h4>
      {packs.map(([i, c, t, s, off]) => (
        <button type="button" key={t} className="tpl-ios__svc tpl-ios__svc--pack" onClick={() => onBuy?.(t)}>
          <Steppe.Icon name={i} size={24} color={c} /><span><b>{t} <em>{off}</em></b><small>{s}</small><span className="tpl-ios__svc-price"><s>14 575 ₸</s><b>12 600 ₸</b></span></span>
        </button>
      ))}
      {single.map(([i, c, t, s, p]) => (
        <button type="button" key={t} className="tpl-ios__svc" onClick={() => onBuy?.(t)}>
          <Steppe.Icon name={i} size={24} color={c} /><span><b>{t}</b>{s && <small>{s}</small>}</span><span className="tpl-ios__pill">{p}</span>
        </button>
      ))}
    </div>
  )
}

export interface MyAdIOSCardProps {
  chapter?: MyAdIOSChapter
  category?: MyAdIOSCategory
  title?: string
  /** Для «На сайте»: «4 млн ₸, Шымкент»; для остальных — характеристики */
  params?: string
  image?: string
  onAction?: (a: string) => void
  /** android — та же карточка в Android-кабинете (Roboto, 360 px); оборачивается в .tpl-ios сама */
  platform?: 'ios' | 'android'
}

/** _Card (iOS / Android) — карточка объявления в «Мои объявления»: оси Category × Chapter */
export function MyAdIOSCard({ platform = 'ios', ...p }: MyAdIOSCardProps) {
  return platform === 'android'
    ? <div className="tpl-ios tpl-ios--card tpl-ios--android"><MyAdCardBody {...p} /></div>
    : <MyAdCardBody {...p} />
}

/** _Card (iOS) — карточка объявления в «Мои объявления»: оси Category × Chapter */
function MyAdCardBody({ chapter = 'site-s', category = 'cars', title, params, image, onAction }: MyAdIOSCardProps) {
  const act = (a: string) => () => onAction?.(a)
  const [t0, p0] = catTitle[category]
  const name = title ?? t0
  if (chapter === 'site-s' || chapter === 'site-xl') {
    const xl = chapter === 'site-xl'
    return (
      <article className="tpl-ios__ad">
        <div className="tpl-ios__ad-head">
          <Photo src={image} width={120} height={84} radius={6} />
          <div>
            <Steppe.Label label="Активно до 18 мая" type="success" size="2xs" />
            <b className="tpl-ios__ad-link">{name}</b>
            <span className="tpl-ios__muted">{params ?? p0}</span>
            <span className="tpl-ios__svcs">{svcIcons.map((n, i) => <Steppe.Icon key={n} name={n} size={14} color={svcColors[i]} />)}</span>
          </div>
        </div>
        <button type="button" className="tpl-ios__tp" onClick={act('techpassport')}>
          <span className="tpl-ios__ring"><Steppe.Icon name="sheet-fill" size={16} color="var(--st-accent-default)" /></span>
          <span><b>Добавьте техпаспорт</b><small>И получите значок «История авто»</small></span><Chevron />
        </button>
        <dl className="tpl-ios__stats">
          <div><dt>Просмотры</dt><dd><b>291</b> / 10 за нед.</dd></div><div><dt>Просмотры телефона</dt><dd><b>21</b> / 3 за нед.</dd></div>
          <div><dt>Добавили в избранное</dt><dd><b>1</b></dd></div><div><dt>Место в поиске</dt><dd><b>14</b> из 15</dd></div>
        </dl>
        {xl && (
          <>
            <div className="tpl-ios__warn"><Steppe.Icon name="info" size={20} color="var(--st-accent-default)" /><div><b>Через 23 часа объявление снимается с продажи</b><span>Продлите, если оно актуально</span></div><button type="button" onClick={act('extend')}>Продлить</button></div>
            <div className="tpl-ios__warn"><Steppe.Icon name="eye" size={20} color="var(--st-accent-default)" /><div><b>У объявления мало просмотров</b><span>Вот несколько советов как это исправить</span></div><button type="button" onClick={act('extend')}>Продлить</button></div>
          </>
        )}
        <div className="tpl-ios__btns"><Btn onClick={act('edit')}>Редактировать</Btn><Btn onClick={act('unpublish')}>Снять с продажи</Btn></div>
        {xl ? (
          <>
            <div className="tpl-ios__auto"><div><b>Автопродление за 19 ₸</b><span>Автоматически продлевать это объявление каждую неделю</span></div><Steppe.Toggle onChange={() => onAction?.('autorenew')} /></div>
            <MyAdIOSPromotion onBuy={(s) => onAction?.(s)} />
          </>
        ) : (
          <>
            <Btn kind="primary" onClick={act('promote')}>Рекламировать</Btn>
            <button type="button" className="tpl-ios__extend" onClick={act('extend-week')}><Steppe.Icon name="round-extend-fill" size={20} color="#1a7beb" /><span>Продлить на неделю</span><span className="tpl-ios__pill">215 ₸</span></button>
          </>
        )}
      </article>
    )
  }
  if (chapter.startsWith('draft')) {
    const year = chapter === 'draft-full' || chapter === 'draft-year'
    const price = chapter === 'draft-full' || chapter === 'draft-price'
    return (
      <article className="tpl-ios__ad">
        <div className="tpl-ios__ad-head">
          <Photo src={chapter === 'draft-min' ? undefined : image} width={120} height={84} radius={6} />
          <div>
            <b>{name === 'Hyundai Accent' ? 'Toyota Camry' : name}{year && ', 2024 г.'}</b>
            <span className="tpl-ios__dark">{price ? '11 500 000 ₸' : 'Нет цены'}</span>
            <span className="tpl-ios__chip">Удалится через 7 дней</span>
          </div>
        </div>
        <div className="tpl-ios__btns"><Btn onClick={act('continue')}>Продолжить заполнение</Btn><button type="button" className="tpl-ios__trash" aria-label="Удалить" onClick={act('delete')}><Steppe.Icon name="trash" size={20} color="var(--st-accent-default)" /></button></div>
      </article>
    )
  }
  const short = params ?? '2020 г., кроссовер, 2 л., автомат'
  return (
    <article className="tpl-ios__ad">
      <div className="tpl-ios__ad-head">
        <Photo src={image} width={120} height={84} radius={6} />
        <div>
          <b>{name}</b>
          <span className="tpl-ios__dark tpl-ios__ellipsis">{short}</span>
          <span className="tpl-ios__muted">Шымкент, 8 января</span>
          {chapter === 'moderation' && <span className="tpl-ios__muted">ID: 65694733</span>}
        </div>
        <span className="tpl-ios__price-tag">4 млн ₸</span>
      </div>
      {chapter === 'archive-limit' && <span className="tpl-ios__limit"><Steppe.Icon name="round-currency-tenge-fill" size={16} color="var(--st-success-default)" />Достигнут лимит объявлений. Цена изменилась</span>}
      {chapter === 'archive-limit' && <><Btn kind="primary" onClick={act('restore')}>Восстановить за 100 ₸</Btn><div className="tpl-ios__btns"><Btn onClick={act('edit')}>Редактировать</Btn><Btn onClick={act('delete')}>Удалить</Btn></div></>}
      {chapter === 'archive' && <><Btn kind="primary" onClick={act('restore')}>Восстановить</Btn><div className="tpl-ios__btns"><Btn onClick={act('edit')}>Редактировать</Btn><Btn onClick={act('delete')}>Удалить</Btn></div></>}
      {chapter === 'unpaid' && <><Btn kind="primary" onClick={act('restore')}>Восстановить</Btn><Btn onClick={act('delete')}>Удалить</Btn></>}
    </article>
  )
}

export type MyAdsIOSChapter = 'site' | 'moderation' | 'archive' | 'unpaid' | 'draft' | 'deleted'
const chapterView: Record<MyAdsIOSChapter, [string, MyAdIOSChapter[]]> = {
  site: ['На сайте', ['site-s', 'site-s']], moderation: ['У модератора', ['moderation', 'moderation']],
  archive: ['В архиве', ['archive-limit', 'archive-limit']], unpaid: ['В неоплаченных', ['unpaid', 'unpaid']],
  draft: ['Черновики', ['draft-full', 'draft-min']], deleted: ['Удалённые', ['deleted', 'deleted']],
}

export interface MyAdsIOSProps {
  /** Ось Chapter: На сайте | У модератора | В архиве | В неоплаченных | Черновик | Удалённые */
  chapter?: MyAdsIOSChapter
  /** Свои карточки; по умолчанию — две из макета */
  cards?: MyAdIOSCardProps[]
  onBack?: () => void
  onAction?: (a: string, i: number) => void
}

/** Шаблон «Мои объявления iOS» — список объявлений раздела кабинета (375 px). */
export function MyAdsIOS({ chapter = 'site', cards, onBack, onAction }: MyAdsIOSProps) {
  const [title, kinds] = chapterView[chapter]
  const list = cards ?? kinds.map((k) => ({ chapter: k }))
  return (
    <div className="st tpl-ios tpl-ios--ads">
      <div className="tpl-ios__sticky"><IOSNavBar title={title} back onBack={onBack} /></div>
      <div className="tpl-ios__search"><Steppe.Icon name="search" size={20} color="var(--st-fg-muted)" /><span>Поиск</span></div>
      <div className="tpl-ios__body">{list.map((c, i) => <MyAdIOSCard key={i} {...c} onAction={(a) => onAction?.(a, i)} />)}</div>
    </div>
  )
}
