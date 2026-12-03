// Шаблон «Подача» (первый шаг: выбор категории) — Templates 2.0 (y6jS12lk7TKj4gNIn0HyFx), набор 62:165927
// (ключ da749b4ecc0973fab5e2b0d415ba70c9ef064328, id каталога posting/podacha).
// Ось Figma: Category = Машины | Запчасти | Коммерческие | Ремонт и услуги — какая группа раскрыта → проп category.
// Собран на Steppe (NavigationBar, TableCell, Icon) — как в макете. Группы раскрываются по нажатию.
import { useState } from 'react'
import * as Steppe from '../../steppe'
import { ScreenFrame } from '../shared'
import '../shared.css'
import './styles.css'
import cars from '../assets/post-cars.png'
import moto from '../assets/post-moto.png'
import water from '../assets/post-water.png'
import parts from '../assets/post-parts.png'
import tires from '../assets/post-tires.png'
import dismantle from '../assets/post-dismantle.png'
import accessories from '../assets/post-accessories.png'
import oils from '../assets/post-oils.png'
import lcv from '../assets/post-lcv.png'
import trucks from '../assets/post-trucks.png'
import tractors from '../assets/post-tractors.png'
import trailers from '../assets/post-trailers.png'
import buses from '../assets/post-buses.png'
import agri from '../assets/post-agri.png'
import construction from '../assets/post-construction.png'
import cranes from '../assets/post-cranes.png'
import loaders from '../assets/post-loaders.png'
import bulldozers from '../assets/post-bulldozers.png'
import municipal from '../assets/post-municipal.png'
import rent from '../assets/post-rent.png'
import services from '../assets/post-services.png'

export type PostingCategory = 'cars' | 'parts' | 'commercial' | 'services'

export interface PostingSubcategory { title: string; subtitle?: string; image?: string }
export interface PostingGroup { id: PostingCategory; title: string; items: PostingSubcategory[] }

/** Категории подачи из макета (порядок и картинки как в Templates). */
export const postingGroups: PostingGroup[] = [
  { id: 'cars', title: 'Машины', items: [
    { title: 'Легковые', image: cars }, { title: 'Мототехника', image: moto }, { title: 'Водный транспорт', image: water },
  ] },
  { id: 'parts', title: 'Запчасти', items: [
    { title: 'Запчасти', image: parts }, { title: 'Шины и диски', image: tires }, { title: 'Авто на разбор', image: dismantle },
    { title: 'Аксессуары и мультимедиа', image: accessories }, { title: 'Масла и автохимия', image: oils },
  ] },
  { id: 'commercial', title: 'Коммерческие', items: [
    { title: 'Лёгкие коммерческие', subtitle: 'До 3,5 тонн', image: lcv }, { title: 'Грузовики', image: trucks },
    { title: 'Тягачи', image: tractors }, { title: 'Прицепы и полуприцепы', image: trailers }, { title: 'Автобусы', image: buses },
    { title: 'Сельскохозяйственная', image: agri }, { title: 'Строительная', image: construction },
    { title: 'Краны и установки', image: cranes }, { title: 'Погрузчики', image: loaders }, { title: 'Бульдозеры', image: bulldozers },
    { title: 'Коммунальная', image: municipal }, { title: 'Аренда', image: rent }, { title: 'Услуги', image: services },
  ] },
  { id: 'services', title: 'Ремонт и услуги', items: [
    { title: 'Ремонт' }, { title: 'Услуги' }, { title: 'Тюнинг' }, { title: 'Другое' },
  ] },
]

export interface PostingProps {
  /** Раскрытая группа (ось Category); null — все свёрнуты */
  category?: PostingCategory | null
  groups?: PostingGroup[]
  title?: string
  onClose?: () => void
  onSelect?: (category: PostingCategory, item: PostingSubcategory) => void
  onRules?: () => void
}

/** Шаблон экрана «Новое объявление → Выберите категорию» Kolesa.kz, Steppe, 360 px. */
export function Posting({ category = 'cars', groups = postingGroups, title = 'Выберите категорию', onClose, onSelect, onRules }: PostingProps) {
  const [open, setOpen] = useState<PostingCategory | null>(category)
  const top = <Steppe.NavigationBar title="Новое объявление" navigation="close-right" onNavigation={onClose} />
  return (
    <ScreenFrame className="st tpl-posting" top={top}>
      <h1 className="tpl-posting__title">{title}</h1>
      <div className="tpl-posting__list">
        {groups.map((g, i) => {
          const isOpen = open === g.id
          return (
            <div key={g.id} className="tpl-posting__group">
              <Steppe.TableCell title={<span className="tpl-posting__group-title">{g.title}</span>} right="text"
                rightText={<Steppe.Icon name={isOpen ? 'chevron-up' : 'chevron-down'} size={20} color="var(--st-fg-muted)" />}
                topSeparator={i > 0} bottomSeparator={i < groups.length - 1 || isOpen}
                onClick={() => setOpen(isOpen ? null : g.id)} />
              {isOpen && (
                <div className="tpl-posting__subs">
                  {g.items.map((it) => (
                    <Steppe.TableCell key={it.title} title={it.title} subtitle={it.subtitle} size="l"
                      image={it.image} imageSize="big" right="arrow" bottomSeparator={false} onClick={() => onSelect?.(g.id, it)} />
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </div>
      <p className="tpl-posting__rules">
        Подавая объявление, вы соглашаетесь<br />
        <button type="button" className="tpl-posting__link" onClick={onRules}>с правилами Kolesa.kz</button>
      </p>
    </ScreenFrame>
  )
}
