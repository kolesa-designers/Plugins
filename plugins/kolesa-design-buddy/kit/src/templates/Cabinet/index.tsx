// Шаблон «ЛК Android» (Мой кабинет) — Templates 2.0 (y6jS12lk7TKj4gNIn0HyFx), набор 454:48822 (ключ e24a4618e1…, id каталога cabinet/lk-android).
// Оси Figma: Тип = Частник | Продавец | Дилер → проп type; boolean «Resale promo banner» → проп resaleBanner.
// Частник: у объявления кнопки «Рекламировать» и «Продлить на неделю»; продавец и дилер: автопродление и блок «Продать выгодно».
// Дилер: добавлены «Мои компании» и «Спецпредложения». Собран на Steppe; карточка объявления кабинета — локальная вёрстка
// (в Steppe её нет), внутри — Steppe.Label, Button, Toggle, TableCell.
import { useState } from 'react'
import * as Steppe from '../../steppe'
import { ScreenFrame, Photo } from '../shared'
import '../shared.css'
import './styles.css'
export * from './blocks'

export type CabinetType = 'private' | 'seller' | 'dealer'

export interface CabinetAd {
  title: string; params: string; activeUntil?: string; image?: string
  stats?: { views: string; phoneViews: string; favorites: string; searchPlace: string }
  /** Предупреждение «объявление снимется с продажи» (у частника) */
  expiring?: boolean
}

export const cabinetAds: CabinetAd[] = [
  { title: 'Hyundai Accent', params: '4 млн ₸, Шымкент', activeUntil: 'Активно до 18 мая', expiring: true,
    stats: { views: '291', phoneViews: '21', favorites: '1', searchPlace: '14' } },
  { title: 'Hyundai Accent', params: '4 млн ₸, Шымкент', activeUntil: 'Активно до 18 мая', expiring: true,
    stats: { views: '291', phoneViews: '21', favorites: '1', searchPlace: '14' } },
]

const services = [
  { icon: 'round-crown', color: '#fc2e2b', title: 'Пакет услуг Турбо x10', text: 'Объявление просматривают в 10 раз больше', old: '14 575 ₸', price: '1 000 ₸', off: '-83%' },
  { icon: 'round-crystal', color: '#1a7beb', title: 'Пакет услуг Быстро x5', text: 'Объявление просматривают в 5 раз больше', old: '14 575 ₸', price: '800 ₸', off: '-78%' },
  { icon: 'round-extend', color: '#1a7beb', title: 'Продлить на неделю', text: 'Сбросить просмотры', price: '19 ₸' },
  { icon: 'round-crown', color: '#f23d3d', title: 'Стать VIP на 3 дня', text: 'Выше и заметнее всех', price: '500 ₸' },
  { icon: 'round-fire', color: '#f23d3d', title: 'Отправить в горячие', text: 'На главной Kolesa.kz', price: '200 ₸' },
  { icon: 'round-top', color: '#ff8a00', title: 'Отправить в «ТОП»', text: 'Выше бесплатных объявлений', price: '250 ₸' },
]

export interface CabinetProps {
  type?: CabinetType
  /** Промо-баннер выкупа авто сверху (boolean «Resale promo banner») */
  resaleBanner?: boolean
  name?: string
  phone?: string
  balance?: string
  account?: string
  promocodes?: number
  counts?: { active: number; archive: number; deleted: number }
  ads?: CabinetAd[]
  onSettings?: () => void
  onItem?: (item: string) => void
  onAdAction?: (action: string, ad: CabinetAd) => void
  onTab?: (tab: 'main' | 'favorites' | 'messages' | 'profile') => void
}

function AdBlock({ ad, type, onAction }: { ad: CabinetAd; type: CabinetType; onAction: (a: string) => void }) {
  const [auto, setAuto] = useState(false)
  const s = ad.stats
  return (
    <article className="tpl-cab__ad">
      <div className="tpl-cab__ad-head">
        <Photo src={ad.image} width={104} height={72} radius={4} />
        <div>
          {ad.activeUntil && <Steppe.Label label={ad.activeUntil} type="success" size="2xs" />}
          <b>{ad.title}</b>
          <span className="tpl-cab__params">{ad.params}</span>
        </div>
      </div>
      <button type="button" className="tpl-cab__promo" onClick={() => onAction('techpassport')}>
        <span className="tpl-cab__ring" aria-hidden />
        <span><b>Добавьте техпаспорт</b><small>И получите значок «История авто»</small></span>
        <Steppe.Icon name="chevron-right" size={20} color="var(--st-fg-muted)" />
      </button>
      {s && (
        <dl className="tpl-cab__stats">
          <div><dt>Просмотры</dt><dd><b>{s.views}</b> / 10 за нед.</dd></div>
          <div><dt>Просмотры телефона</dt><dd><b>{s.phoneViews}</b> / 3 за нед.</dd></div>
          <div><dt>Добавили в избранное</dt><dd><b>{s.favorites}</b></dd></div>
          <div><dt>Место в поиске</dt><dd><b>{s.searchPlace}</b> из 15</dd></div>
        </dl>
      )}
      {type === 'private' && ad.expiring && (
        <div className="tpl-cab__warn">
          <Steppe.Icon name="info" size={20} color="var(--st-accent-default)" />
          <div><b>Через 23 часа объявление снимется с продажи</b><span>Продлите, если оно актуально</span>
            <Steppe.Button label="Продлить" size="s" color="white" onClick={() => onAction('extend')} /></div>
          <Steppe.Icon name="close" size={20} />
        </div>
      )}
      <div className="tpl-cab__btns">
        <Steppe.Button label="Редактировать" size="m" priority="secondary" fill onClick={() => onAction('edit')} />
        <Steppe.Button label="Снять с продажи" size="m" priority="secondary" fill onClick={() => onAction('unpublish')} />
      </div>
      {type === 'private' ? (
        <>
          <div className="tpl-cab__btns"><Steppe.Button label="Рекламировать" size="m" fill onClick={() => onAction('promote')} /></div>
          <div className="tpl-cab__extend">
            <Steppe.Icon name="round-extend" size={20} color="var(--st-accent-default)" />
            <span>Продлить на неделю</span>
            <Steppe.Button label="от 210 ₸" size="s" onClick={() => onAction('extend-week')} />
          </div>
        </>
      ) : (
        <>
          <div className="tpl-cab__auto">
            <Steppe.Icon name="round-extend" size={20} color="var(--st-accent-default)" />
            <div><b>Автопродление за 19 ₸</b><span>Автоматически продлевать это объявление каждую неделю</span></div>
            <Steppe.Toggle selected={auto} onChange={setAuto} />
          </div>
          <h3 className="tpl-cab__h3">Продать выгодно</h3>
          <div className="tpl-cab__services">
            {services.map((sv) => (
              <div key={sv.title} className={`tpl-cab__svc${sv.old ? ' tpl-cab__svc--pack' : ''}`}>
                <Steppe.Icon name={sv.icon} size={20} color={sv.color} />
                <div><b>{sv.title}</b><span>{sv.text}</span></div>
                {sv.off && <em className="tpl-cab__off">{sv.off}</em>}
                <div className="tpl-cab__price">
                  {sv.old && <s>{sv.old}</s>}
                  <Steppe.Button label={sv.price} size="s" onClick={() => onAction(sv.title)} />
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </article>
  )
}

/** Шаблон экрана «Мой кабинет» Kolesa.kz (Steppe, 360 px): частник, продавец, дилер. */
export function Cabinet({ type = 'private', resaleBanner = true, name = 'Константин', phone = '+7 747 411 76 35',
  balance = '20 583 ед.', account = '№1293043', promocodes = 2, counts = { active: 2, archive: 2, deleted: 2 },
  ads = cabinetAds, onSettings, onItem, onAdAction, onTab }: CabinetProps) {
  const [tab, setTab] = useState('На сайте')
  const go = (k: string) => () => onItem?.(k)
  const top = <Steppe.NavigationBar title="Мой кабинет" navigation="none" right={[{ icon: 'settings', label: 'Настройки', onClick: onSettings }]} />
  return (
    <ScreenFrame className="st tpl-cab" top={top} bottom={<Steppe.BottomAppBar selected="profile" onSelect={onTab} />}>
      {resaleBanner && (
        <section className="tpl-cab__card">
          <button type="button" className="tpl-cab__resale" onClick={go('resale')}>
            <div><b>Выкуп авто от Kolesa.kz</b><span>Ожидайте звонка от Kolesa.kz в течение <b>15 минут</b></span></div>
            <Photo width={48} height={48} radius={4} />
            <span className="tpl-cab__resale-link">Узнать подробнее <Steppe.Icon name="chevron-right" size={20} /></span>
          </button>
        </section>
      )}
      <section className="tpl-cab__card">
        <h2 className="tpl-cab__name">{name}</h2>
        {type !== 'private' && (
          <div className="tpl-cab__role">
            <Steppe.Label label={type === 'dealer' ? 'Дилер' : 'Продавец'} type="neutral" size="2xs" />
            <span>7 лет на Kolesa.kz</span>
          </div>
        )}
        <Steppe.TableCell title={phone} icon="phone" right="arrow" onClick={go('phone')} />
        <button type="button" className="tpl-cab__plus" onClick={go('kolesa-plus')}><i>PLUS</i><span>Подробнее</span></button>
        {type === 'dealer' && <Steppe.TableCell title="Мои компании" icon="shop-parts" right="arrow" onClick={go('companies')} />}
        <Steppe.TableCell title="История авто" icon="cars-history" right="arrow" onClick={go('car-history')} />
        {type === 'dealer' && <Steppe.TableCell title="Спецпредложения" icon="price-tag" right="arrow" onClick={go('offers')} />}
        <Steppe.TableCell title="Промокоды" icon="ticket" right="text" rightText={<span className="tpl-cab__count">{promocodes} <Steppe.Icon name="chevron-right" size={20} /></span>} bottomSeparator={false} onClick={go('promocodes')} />
      </section>
      <section className="tpl-cab__card tpl-cab__wallet">
        <div className="tpl-cab__wallet-row"><b>{balance}</b><button type="button" onClick={go('account')}>Счёт <Steppe.Icon name="chevron-right" size={16} /></button></div>
        <span className="tpl-cab__acc">{account} <Steppe.Icon name="copy" size={14} /></span>
        <Steppe.Button label="Пополнить счёт" size="m" priority="secondary" fill onClick={go('top-up')} />
      </section>
      <section className="tpl-cab__react">
        <div className="tpl-cab__react-row"><Photo width={44} height={36} radius={4} /><div><b>Продайте авто за 1 час</b><span>Предварительная цена — 15 500 000 ₸</span></div></div>
        <Steppe.Button label="Узнать подробнее" size="m" color="white" fill onClick={go('reactivation')} />
      </section>
      <section className="tpl-cab__card tpl-cab__ads">
        <h2 className="tpl-cab__h2">Мои объявления</h2>
        <Steppe.TabGroup tabs={[{ label: 'На сайте', counter: counts.active }, { label: 'В архиве', counter: counts.archive }, { label: 'Удалённые', counter: counts.deleted }]}
          value={tab} onChange={setTab} />
        <Steppe.SearchField placeholder="Поиск по названию или цене" />
        {ads.map((ad, i) => <AdBlock key={i} ad={ad} type={type} onAction={(a) => onAdAction?.(a, ad)} />)}
      </section>
    </ScreenFrame>
  )
}
