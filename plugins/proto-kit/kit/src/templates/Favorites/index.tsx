// Шаблон «Избранные» — Templates 2.0 (y6jS12lk7TKj4gNIn0HyFx), набор 62:79444
// (ключ 832bf6e59fcb2e412f93ae96ec79b7010f5e67e1, id каталога favorites/izbrannye).
// Оси Figma: Chapter = Объявления | Поиски | Продавцы | Новости → проп chapter; Empty → проп empty.
// «Новости» в библиотеке пока не опубликованы — в ките свёрстаны, в Figma вставляются только первые три.
// Список объявлений в макете собран из устаревших «_Карточки объявления OLD» — в ките вместо них актуальная Steppe.Card.
import { useState } from 'react'
import * as Steppe from '../../steppe'
import { ScreenFrame, Photo } from '../shared'
import '../shared.css'
import './styles.css'
export * from './blocks'
import emptyAds from '../assets/fav-empty-ads.png'
import emptySearches from '../assets/fav-empty-searches.png'
import emptySellers from '../assets/fav-empty-sellers.png'
import emptyNews from '../assets/fav-empty-news.png'

export type FavoritesChapter = 'ads' | 'searches' | 'sellers' | 'news'

const chapters: { id: FavoritesChapter; label: string }[] = [
  { id: 'ads', label: 'Объявления' }, { id: 'searches', label: 'Поиски' },
  { id: 'sellers', label: 'Продавцы' }, { id: 'news', label: 'Новости' },
]

// Тексты пустых состояний как в макете (у «Поиски» и «Продавцы» в Templates пока текст объявлений).
const empties: Record<FavoritesChapter, { img: string; title: string; text: string; button: string }> = {
  ads: { img: emptyAds, title: 'Избранные объявления', text: 'Сохраняйте объявления в избранное, чтобы следить за ценой', button: 'Искать объявления' },
  searches: { img: emptySearches, title: 'Избранные объявления', text: 'Сохраняйте объявления в избранное, чтобы следить за ценой', button: 'Искать объявления' },
  sellers: { img: emptySellers, title: 'Избранные объявления', text: 'Сохраняйте объявления в избранное, чтобы следить за ценой', button: 'Искать объявления' },
  news: { img: emptyNews, title: 'Избранные новости', text: 'Сохраняйте новости, чтобы вернуться к ним позже', button: 'К новостям' },
}

export interface FavoriteAd { title: string; price: string; monthly?: { amount: string; term?: string }; params?: string; city?: string; date?: string; images?: string[] }
export interface FavoriteSearch { title: string; params: string; notify?: boolean; period?: string }
export interface FavoriteSeller { name: string; address: string; image?: string }
export interface FavoriteNews { title: string; image?: string; views?: number; comments?: number; date?: string }

export const favoriteAds: FavoriteAd[] = [
  { title: 'Subaru Outback', price: '5 500 000 ₸', monthly: { amount: '151 971 ₸/мес' }, params: '2012 г., 2.5 л, бензин, вариатор', city: 'Алматы', date: '18 мая' },
  { title: 'Toyota Camry', price: '12 000 000 ₸', params: '2019 г., 2.5 л, бензин, автомат', city: 'Астана', date: '18 мая' },
  { title: 'DAF XF 480', price: '23 000 000 ₸', params: '2018 г., седельный тягач', city: 'Актобе', date: '17 мая' },
  { title: 'Yamaha MT-07', price: '2 800 000 ₸', params: '2020 г., 689 см³', city: 'Алматы', date: '17 мая' },
  { title: 'Sea-Doo GTX', price: '10 650 000 ₸', params: '2021 г., гидроцикл', city: 'Алматы', date: '16 мая' },
  { title: 'Двигатель на Toyota', price: '253 500 ₸', params: 'Запчасти, б/у', city: 'Шымкент', date: '16 мая' },
]
export const favoriteSearches: FavoriteSearch[] = [
  { title: 'Toyota Camry, Toyota Corolla', params: 'Цена от 5 млн до 10 млн, Алматы', notify: true, period: 'Каждые 4 часа' },
  { title: 'Hyundai Accent', params: 'С пробегом, 2018–2022 г., Астана', notify: false, period: 'Каждые 4 часа' },
]
export const favoriteSellers: FavoriteSeller[] = [
  { name: 'TOP ELECTRO', address: 'Шашкина 24' },
  { name: 'Пупкин ИП', address: 'г.Алматы, ул. Шевченко,175' },
  { name: 'Adal detailing', address: 'Жибек жолы, 25' },
]
export const favoriteNews: FavoriteNews[] = [
  { title: 'Rimac намерена целиком выкупить Bugatti у Volkswagen Group', views: 123, comments: 123, date: 'Сегодня' },
  { title: 'Как выбрать зимние шины: советы экспертов Kolesa.kz', views: 123, comments: 123, date: 'Вчера' },
]

export interface FavoritesProps {
  /** Раздел (ось Chapter) */
  chapter?: FavoritesChapter
  /** Пустое состояние (ось Empty) */
  empty?: boolean
  ads?: FavoriteAd[]
  searches?: FavoriteSearch[]
  sellers?: FavoriteSeller[]
  news?: FavoriteNews[]
  onChapterChange?: (c: FavoritesChapter) => void
  onEmptyAction?: (c: FavoritesChapter) => void
  onTab?: (tab: 'main' | 'favorites' | 'messages' | 'profile') => void
}

/** Шаблон экрана «Избранные» Kolesa.kz (Steppe, 360 px): объявления, поиски, продавцы, новости и пустые состояния. */
export function Favorites({ chapter = 'ads', empty = false, ads = favoriteAds, searches = favoriteSearches,
  sellers = favoriteSellers, news = favoriteNews, onChapterChange, onEmptyAction, onTab }: FavoritesProps) {
  const [cur, setCur] = useState<FavoritesChapter>(chapter)
  const pick = (id: FavoritesChapter) => { setCur(id); onChapterChange?.(id) }
  const top = <Steppe.NavigationBar title="Избранное" navigation="none" separator={false} />
  const bottom = <Steppe.BottomAppBar selected="favorites" onSelect={onTab} />
  const e = empties[cur]
  return (
    <ScreenFrame className="st tpl-fav" top={top} bottom={bottom}>
      {empty ? (
        <>
          <div className="tpl-fav__chips">
            {chapters.map((c) => <Steppe.Chip key={c.id} label={c.label} selected={c.id === cur} onClick={() => pick(c.id)} />)}
          </div>
          <div className="tpl-fav__empty">
            <img src={e.img} alt="" width={159} height={114} />
            <h2>{e.title}</h2>
            <p>{e.text}</p>
            <Steppe.Button label={e.button} size="m" priority="secondary" onClick={() => onEmptyAction?.(cur)} />
          </div>
        </>
      ) : (
        <>
          <div className="tpl-fav__seg">
            <Steppe.SegmentedControl segments={chapters.map((c) => c.label)}
              value={chapters.find((c) => c.id === cur)!.label}
              onChange={(l) => pick(chapters.find((c) => c.label === l)!.id)} />
          </div>
          <div className="tpl-fav__list">
            {cur === 'ads' && ads.map((a) => (
              <Steppe.Card key={a.title} title={a.title} price={a.price} monthly={a.monthly} params={a.params}
                city={a.city} date={a.date} images={a.images} liked />
            ))}
            {cur === 'searches' && searches.map((s) => (
              <div key={s.title} className="tpl-fav__search">
                <div className="tpl-fav__search-head">
                  <div><b>{s.title}</b><span>{s.params}</span></div>
                  <button type="button" className="tpl-fav__more" aria-label="Ещё"><Steppe.Icon name="menu-point-vertical" size={24} color="var(--st-fg-muted)" /></button>
                </div>
                <Steppe.TableCell title="Уведомления" subtitle={s.period} right="toggle" checked={s.notify} bottomSeparator={false} />
              </div>
            ))}
            {cur === 'sellers' && sellers.map((s, i) => (
              <Steppe.TableCell key={s.name} title={s.name} subtitle={s.address} size="l"
                left={<Photo src={s.image} width={48} height={48} radius={24} />}
                rightText={<Steppe.Icon name="like-fill" size={24} color="#f23d3d" />} right="text"
                topSeparator={i === 0 ? false : undefined} />
            ))}
            {cur === 'news' && news.map((n) => (
              <article key={n.title} className="tpl-fav__news">
                <Photo src={n.image} height={180} radius={8} />
                <h3>{n.title}</h3>
                <div className="tpl-fav__news-meta">
                  <span>{n.date}</span>
                  <span><Steppe.Icon name="eye" size={16} /> {n.views}</span>
                  <span><Steppe.Icon name="message" size={16} /> {n.comments}</span>
                  <Steppe.Icon name="like-fill" size={20} color="#f23d3d" />
                </div>
              </article>
            ))}
          </div>
        </>
      )}
    </ScreenFrame>
  )
}
