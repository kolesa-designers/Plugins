// Сабкомпоненты «ЛК Android» из «🏛 Templates 2.0» (страница «ЛК», секция «Сабкомпоненты»). Steppe, 360 px.
// Карточка объявления кабинета (_Card, оси Type × Section × Fill) — T.MyAdIOSCard с platform="android" (CabinetIOS).
import { useState } from 'react'
import * as Steppe from '../../steppe'
import { Photo } from '../shared'
import { MyAdIOSCard } from '../CabinetIOS'
import './styles.css'

/** _Head — шапка «Мой кабинет» (Default | Resale — с баннером выкупа) */
export function CabinetHead({ resale, onSettings }: { resale?: boolean; onSettings?: () => void }) {
  return (
    <div className="st tpl-cab">
      <Steppe.NavigationBar title="Мой кабинет" navigation="none" right={[{ icon: 'settings', label: 'Настройки', onClick: onSettings }]} separator={false} />
      {resale && <div className="tpl-cab__card"><CabinetResaleBanner /></div>}
    </div>
  )
}

/** _Resale banner — «Выкуп авто от Kolesa.kz» */
export function CabinetResaleBanner({ image, onClick }: { image?: string; onClick?: () => void }) {
  return (
    <button type="button" className="st tpl-cab__resale" onClick={onClick}>
      <div><b>Выкуп авто от Kolesa.kz</b><span>Ожидайте звонка от Kolesa.kz в течение <b>15 минут</b></span></div>
      <Photo src={image} width={48} height={48} radius={4} />
      <span className="tpl-cab__resale-link">Узнать подробнее <Steppe.Icon name="chevron-right" size={20} /></span>
    </button>
  )
}

/** _Title — имя (Name) или приглашение «Напишите имя ✎» (Edit) */
export function CabinetTitle({ name = 'Константин', edit }: { name?: string; edit?: boolean }) {
  return edit ? <button type="button" className="st tpl-cab__editname">Напишите имя <Steppe.Icon name="edit" size={16} /></button> : <h2 className="tpl-cab__name">{name}</h2>
}

export type CabinetUserType = 'private' | 'seller' | 'professional' | 'dealer' | 'profi'
const userLabel: Record<CabinetUserType, string> = { private: 'Частник', seller: 'Продавец', professional: 'Профессионал', dealer: 'Дилер', profi: 'Профи' }
/** _Label — тип аккаунта (Privat | Seller | Professional | Dealer | Profi) */
export const CabinetUserLabel = ({ type = 'dealer' }: { type?: CabinetUserType }) => <span className="st"><Steppe.Label label={userLabel[type]} type="neutral" size="2xs" /></span>

/** _Main info — имя, тип аккаунта и стаж («7 лет на Kolesa.kz») */
export function CabinetMainInfo({ name = 'Константин', type = 'dealer', label = true, experience = true }: { name?: string; type?: CabinetUserType; label?: boolean; experience?: boolean }) {
  return (
    <div className="st tpl-cab__card">
      <h2 className="tpl-cab__name">{name}</h2>
      {(label || experience) && <div className="tpl-cab__role">{label && <CabinetUserLabel type={type} />}{experience && <span>7 лет на Kolesa.kz</span>}</div>}
    </div>
  )
}

/** _Plus business — плашка PLUS Business (Disabled — «Подключить» | Promo — «Перейти на PLUS Business» | Active — «Активен до …») */
export function CabinetPlusBusiness({ type = 'promo', until = '30 ноября' }: { type?: 'disabled' | 'promo' | 'active'; until?: string }) {
  const [title, sub] = type === 'promo' ? ['Перейти на PLUS Business', 'Новые функции для эффективных продаж'] : ['PLUS Business', type === 'active' ? `Активен до ${until}` : 'Неактивен']
  return (
    <div className="st">
      <Steppe.TableCell title={title} subtitle={sub} size="l" left={<span className="tpl-cab__pb-ic">+</span>}
        right={type === 'disabled' ? 'primary-action' : 'arrow'} rightText={type === 'disabled' ? 'Подключить' : undefined} bottomSeparator={false} />
    </div>
  )
}

/** _Top block — карточка пользователя (Type Privat | Seller | Dealer; Plus business, Special offers, Companies) */
export function CabinetTop({ type = 'private', name = 'Константин', phone = '+7 747 411 76 35', promocodes = 2, plusBusiness = false, specialOffers, companies, onItem }: {
  type?: 'private' | 'seller' | 'dealer'; name?: string; phone?: string; promocodes?: number; plusBusiness?: boolean; specialOffers?: boolean; companies?: boolean; onItem?: (k: string) => void
}) {
  const go = (k: string) => () => onItem?.(k)
  const dealer = type === 'dealer'
  return (
    <section className="st tpl-cab__card">
      <h2 className="tpl-cab__name">{name}</h2>
      {type !== 'private' && <div className="tpl-cab__role"><CabinetUserLabel type={type} /><span>7 лет на Kolesa.kz</span></div>}
      <Steppe.TableCell title={phone} icon="phone" right="arrow" onClick={go('phone')} />
      <button type="button" className="tpl-cab__plus" onClick={go('kolesa-plus')}><i>PLUS</i><span>Подробнее</span></button>
      {(companies ?? dealer) && <Steppe.TableCell title="Мои компании" icon="shop-parts" right="arrow" onClick={go('companies')} />}
      <Steppe.TableCell title="История авто" icon="cars-history" right="arrow" onClick={go('car-history')} />
      {(specialOffers ?? dealer) && <Steppe.TableCell title="Спецпредложения" icon="price-tag" right="arrow" onClick={go('offers')} />}
      {plusBusiness && <CabinetPlusBusiness />}
      <Steppe.TableCell title="Промокоды" icon="ticket" right="text" rightText={<span className="tpl-cab__count">{promocodes} <Steppe.Icon name="chevron-right" size={20} /></span>} bottomSeparator={false} onClick={go('promocodes')} />
    </section>
  )
}

/** _Wallet — баланс, номер счёта, «Пополнить счёт» */
export function CabinetWallet({ balance = '20 583 ед.', account = '№1293043', onItem }: { balance?: string; account?: string; onItem?: (k: string) => void }) {
  return (
    <section className="st tpl-cab__card tpl-cab__wallet">
      <div className="tpl-cab__wallet-row"><b>{balance}</b><button type="button" onClick={() => onItem?.('account')}>Счёт <Steppe.Icon name="chevron-right" size={16} /></button></div>
      <span className="tpl-cab__acc">{account} <Steppe.Icon name="copy" size={14} /></span>
      <Steppe.Button label="Пополнить счёт" size="m" priority="secondary" fill onClick={() => onItem?.('top-up')} />
    </section>
  )
}

export type CabinetSection = 'site' | 'moderation' | 'archive' | 'unpaid' | 'drafts' | 'deleted'
const sections: [CabinetSection, string][] = [['site', 'На сайте'], ['moderation', 'У модератора'], ['archive', 'В архиве'], ['unpaid', 'В неоплаченных'], ['drafts', 'Черновики'], ['deleted', 'Удалённые']]
/** _Tabs — вкладки разделов со счётчиками (Selecred; булевы «У модератора», «В неоплаченных», «В черновиках» — показывать вкладку) */
export function CabinetTabs({ selected = 'site', moderation = true, unpaid = true, drafts = true, counts = {}, onChange }: {
  selected?: CabinetSection; moderation?: boolean; unpaid?: boolean; drafts?: boolean; counts?: Partial<Record<CabinetSection, number>>; onChange?: (s: CabinetSection) => void
}) {
  const [v, setV] = useState(selected)
  const hidden: Partial<Record<CabinetSection, boolean>> = { moderation: !moderation, unpaid: !unpaid, drafts: !drafts }
  return (
    <div className="st tpl-cab__tabs">
      {sections.filter(([k]) => !hidden[k]).map(([k, l]) => (
        <button type="button" key={k} className={v === k ? 'is-on' : ''} onClick={() => { setV(k); onChange?.(k) }}>{l} <span>{counts[k] ?? 2}</span></button>
      ))}
    </div>
  )
}

/** _Controls — «Мои объявления», вкладки и поиск (Search) */
export function CabinetControls({ search = true, selected = 'site' }: { search?: boolean; selected?: CabinetSection }) {
  return (
    <section className="st tpl-cab__card">
      <h2 className="tpl-cab__h2">Мои объявления</h2>
      <CabinetTabs selected={selected} />
      {search && <Steppe.SearchField placeholder="Поиск по названию или цене" />}
    </section>
  )
}

/** paychart — кольцо прогресса техпаспорта (шаги 1–7: 1–3 синие с документом, 4–7 зелёные с галочкой) */
export function CabinetPaychart({ step = 1 }: { step?: 1 | 2 | 3 | 4 | 5 | 6 | 7 }) {
  const done = step >= 4
  const c = done ? 'var(--st-success-default)' : 'var(--st-accent-default)'
  return (
    <span className="tpl-cab__pay" style={{ borderColor: c, opacity: step === 4 || step === 5 ? 0.7 : 1, boxShadow: step === 3 || step === 6 ? `0 0 0 4px color-mix(in srgb, ${c} 25%, transparent)` : undefined }}>
      <Steppe.Icon name={done ? 'checkmark' : 'sheet-fill'} size={20} color={done ? c : '#8fbcf5'} />
    </span>
  )
}

/** paychart (набор) — плашка «Добавьте техпаспорт» (Add) | «Техпаспорт добавлен» (Done) */
export function CabinetTechPassport({ done, onClick }: { done?: boolean; onClick?: () => void }) {
  return (
    <button type="button" className="st tpl-cab__promo" onClick={onClick}>
      <CabinetPaychart step={done ? 7 : 1} />
      <span><b>{done ? 'Техпаспорт добавлен' : 'Добавьте техпаспорт'}</b>{!done && <small>И получите значок «История авто»</small>}</span>
      {!done && <Steppe.Icon name="chevron-right" size={20} color="var(--st-fg-muted)" />}
    </button>
  )
}

/** _search place — «Место в поиске» (Default — 14 из 15 | Very down — 2500 из 2501, красным) */
export function CabinetSearchPlace({ low }: { low?: boolean }) {
  return <dl className="st tpl-cab__stats"><div><dt>Место в поиске</dt><dd style={low ? { color: 'var(--st-error-default)' } : undefined}><b style={low ? { color: 'inherit' } : undefined}>{low ? '2500' : '14'}</b> из {low ? '2501' : '15'}</dd></div></dl>
}

/** _Banner — подсказка в карточке объявления: expiring («снимается с продажи») | low-views («мало просмотров») */
export function CabinetBanner({ kind = 'expiring', onAction }: { kind?: 'expiring' | 'low-views'; onAction?: () => void }) {
  const [t, s] = kind === 'expiring' ? ['Через 23 часа объявление снимается с продажи', 'Продлите, если оно актуально'] : ['У объявления мало просмотров', 'Вот несколько советов как это исправить']
  return (
    <div className="st tpl-cab__warn">
      <Steppe.Icon name="info" size={20} color="var(--st-accent-default)" />
      <div><b>{t}</b><span>{s}</span><Steppe.Button label="Продлить" size="s" color="white" onClick={onAction} /></div>
      <Steppe.Icon name="close" size={20} />
    </div>
  )
}
/** _Banners — один или несколько баннеров (Number One | Many) */
export const CabinetBanners = ({ many }: { many?: boolean }) => <div className="tpl-cab__banners"><CabinetBanner />{many && <CabinetBanner kind="low-views" />}</div>

export type CabinetPromoType = 'hot' | 'renewal' | 'top' | 'vip' | 'auto-renewal' | 'pack-x5' | 'pack-x10'
const promo: Record<CabinetPromoType, [string, string, string, string, string?, string?]> = {
  'pack-x10': ['round-crown-fill', '#f23d3d', 'Пакет услуг Турбо x10', 'Объявление просматривают в 10 раз больше', '1 000 ₸', '-83%'],
  'pack-x5': ['round-crystal-fill', '#1a7beb', 'Пакет услуг Быстро x5', 'Объявление просматривают в 5 раз больше', '800 ₸', '-78%'],
  'auto-renewal': ['round-extend-fill', '#1a7beb', 'Автопродление за 19 ₸', 'Автоматически продлевать это объявление каждую неделю', ''],
  renewal: ['round-extend-fill', '#1a7beb', 'Продлить на неделю', 'Сбросить просмотры', '19 ₸'],
  vip: ['round-cup-fill', '#f23d3d', 'Стать VIP на 3 дня', 'Выше и заметнее всех', '500 ₸'],
  hot: ['round-fire-fill', '#f23d3d', 'Отправить в горячие', 'На главной Kolesa.kz', '200 ₸'],
  top: ['round-top-fill', '#ff8a00', 'Отправить в «ТОП»', 'Выше бесплатных объявлений', '250 ₸'],
}
/** _Promotion / _Promotion iOS — строка платной услуги (Type; Stroke — рамка; «Сбросить просмотры» у Renewal) */
export function CabinetPromotion({ type = 'renewal', stroke, resetViews = true, onBuy }: { type?: CabinetPromoType; stroke?: boolean; resetViews?: boolean; onBuy?: () => void }) {
  const [icon, color, title, text, price, off] = promo[type]
  const pack = type.startsWith('pack')
  const sub = type === 'renewal' && !resetViews ? undefined : text
  return (
    <div className={`st tpl-cab__svc${pack || stroke || type === 'auto-renewal' ? ' tpl-cab__svc--pack' : ''}`}>
      <Steppe.Icon name={icon} size={20} color={color} />
      <div><b>{title}</b>{sub && <span>{sub}</span>}</div>
      {off && <em className="tpl-cab__off">{off}</em>}
      {type === 'auto-renewal' ? <Steppe.Toggle /> : pack
        ? <span className="tpl-cab__price"><s>14 575 ₸</s><Steppe.Button label={price!} size="s" onClick={onBuy} /></span>
        : <Steppe.Button label={type === 'renewal' && !resetViews ? 'от 210 ₸' : price!} size="s" onClick={onBuy} />}
    </div>
  )
}

/** _Image — фото объявления 128×94 с ценой (Photo Yes | No — заглушка по типу; Price) */
export function CabinetAdImage({ photo = true, price = true, image }: { photo?: boolean; price?: boolean; image?: string }) {
  return (
    <span className="tpl-cab__img">
      {photo ? <Photo src={image} width={128} height={94} radius={6} /> : <span className="tpl-cab__img-ph"><Steppe.Icon name="cars" size={40} color="#c4cad4" /></span>}
      {price && <i>4 млн ₸</i>}
    </span>
  )
}

/** _Adverts — раздел «Мои объявления» (Section; Content Yes — карточки | No — пустое состояние) */
export function CabinetAdverts({ section = 'site', content = true }: { section?: CabinetSection; content?: boolean }) {
  const chapter = ({ site: 'site-s', moderation: 'moderation', archive: 'archive', unpaid: 'unpaid', drafts: 'draft-full', deleted: 'deleted' } as const)[section]
  const empty = section === 'site' ? 'У вас пока нет объявлений на сайте, но это легко исправить' : `У вас пока нет объявлений ${sections.find(([k]) => k === section)![1]}`
  return (
    <section className="st tpl-cab__card">
      <h2 className="tpl-cab__h2">Мои объявления</h2>
      <CabinetTabs selected={section} />
      <Steppe.SearchField placeholder="Поиск по названию или цене" />
      {content ? <><MyAdIOSCard platform="android" chapter={chapter} /><MyAdIOSCard platform="android" chapter={chapter} /></>
        : <div className="tpl-cab__emptyads"><p>{empty}</p>{section === 'site' && <button type="button">ПОДАТЬ ОБЪЯВЛЕНИЕ</button>}</div>}
    </section>
  )
}

/** _Icons — иконки подключённых услуг у объявления (Number Many — все | One — одна «Поднятие») */
export function CabinetIcons({ many = true }: { many?: boolean }) {
  const icons: [string, string][] = many
    ? [['round-crystal-fill', '#1a7beb'], ['round-crown-fill', '#f23d3d'], ['round-cup-fill', '#f23d3d'], ['round-top-fill', '#f23d3d'], ['round-fire-fill', '#f23d3d']]
    : [['round-top-fill', '#ff8a00']]
  return <span className="tpl-cab__icons">{icons.map(([n, c]) => <Steppe.Icon key={n} name={n} size={16} color={c} />)}</span>
}
