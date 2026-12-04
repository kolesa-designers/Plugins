// Сабкомпоненты «Избранного» из «🏛 Templates 2.0» (страница «Избранное»).
import { useState } from 'react'
import * as Steppe from '../../steppe'
import emptyAds from '../assets/fav-empty-ads.png'
import emptySearches from '../assets/fav-empty-searches.png'
import emptySellers from '../assets/fav-empty-sellers.png'
import emptyNews from '../assets/fav-empty-news.png'
import './styles.css'

export type FavKind = 'ads' | 'searches' | 'sellers' | 'news'
const imgs: Record<FavKind, string> = { ads: emptyAds, searches: emptySearches, sellers: emptySellers, news: emptyNews }

/** _Image / _vector — иллюстрация пустого раздела (Объявления | Поиски | Продавцы | Новости), 159×114 */
export const FavIllustration = ({ kind = 'ads' }: { kind?: FavKind }) => <img src={imgs[kind]} alt="" width={159} height={114} />

/** _Badge — счётчик 16 px (Default — серый, active — красный) */
export const FavBadge = ({ active, count = 1 }: { active?: boolean; count?: number }) =>
  <span className="tpl-fav__badge" style={{ background: active ? '#f23d3d' : '#b2b8c6' }}>{count}</span>

/** _Table cell_favourites — сохранённый поиск: название, параметры и «…» */
export function FavSearchCell({ title = 'Toyota Camry, Toyota Corolla', params = 'Цена от 5 млн ло 10 млн, Алматы', notification }: { title?: string; params?: string; notification?: boolean }) {
  return (
    <div className="st tpl-fav__search-head tpl-fav__cell">
      <div><b>{title}{notification && <> <FavBadge active /></>}</b><span>{params}</span></div>
      <button type="button" className="tpl-fav__dots" aria-label="Ещё"><Steppe.Icon name="menu-point" size={20} color="var(--st-fg-muted)" /></button>
    </div>
  )
}

/** _Уведомления — тумблер уведомлений поиска (On — с периодом «Каждые 4 часа» | off) */
export function FavNotifications({ on: o0 = false, period = 'Каждые 4 часа' }: { on?: boolean; period?: string }) {
  const [on, setOn] = useState(o0)
  return <div className="st"><Steppe.TableCell title="Уведомления" subtitle={on ? period : undefined} right="toggle" checked={on} onClick={() => setOn(!on)} bottomSeparator={false} /></div>
}

/** _Favorite search item — сохранённый поиск с уведомлениями */
export function FavSearchItem(p: { title?: string; params?: string; notify?: boolean }) {
  return <div className="st tpl-fav__search"><FavSearchCell {...p} /><FavNotifications on={p.notify} /></div>
}

/** _Empty state — пустой раздел избранного */
export function FavEmpty({ kind = 'ads', button = true, onAction }: { kind?: FavKind; button?: boolean; onAction?: () => void }) {
  const t = kind === 'news' ? ['Избранные новости', 'Сохраняйте новости, чтобы вернуться к ним позже', 'К новостям'] : ['Избранные объявления', 'Сохраняйте объявления в избранное, чтобы следить за ценой', 'Искать объявления']
  return (
    <div className="st tpl-fav__empty">
      <FavIllustration kind={kind} /><h2>{t[0]}</h2><p>{t[1]}</p>
      {button && <Steppe.Button label={t[2]} size="m" priority="secondary" onClick={onAction} />}
    </div>
  )
}
