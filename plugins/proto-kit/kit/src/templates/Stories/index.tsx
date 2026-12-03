// Шаблон «Сторис» — Templates 2.0 (y6jS12lk7TKj4gNIn0HyFx), экран 76:2588 (id каталога stories/storis).
// Полноэкранная история: прогресс шагов, «Поделиться» и «Закрыть», лейбл, заголовок, список преимуществ, картинка и кнопка.
import * as Steppe from '../../steppe'
import '../shared.css'
import './styles.css'
import car from '../assets/story-car.png'

export interface StoriesProps {
  label?: string | null
  title?: string
  points?: string[]
  image?: string | null
  button?: string | null
  /** Количество историй и текущая (прогресс сверху) */
  count?: number
  current?: number
  /** Фон истории */
  background?: string
  onShare?: () => void
  onClose?: () => void
  onButton?: () => void
}

/** Шаблон экрана сторис (Steppe, 360×800). */
export function Stories({ label = 'Авто от Kolesa.kz', title = 'Автокредит онлайн в один клик',
  points = ['Одобрение за 1 минуту прямо из объявления', 'Оформление онлайн за 30 минут', 'Первоначальный взнос от 5%'],
  image = car, button = 'Выбрать авто', count = 3, current = 0, background = 'var(--st-accent-default)',
  onShare, onClose, onButton }: StoriesProps) {
  return (
    <div className="st tpl-story">
      <div className="tpl-story__card" style={{ background }}>
        <Steppe.StatusBar mode="dark" />
        <div className="tpl-story__steps">
          {Array.from({ length: count }, (_, i) => <span key={i} className={i <= current ? 'is-done' : ''} />)}
        </div>
        <div className="tpl-story__actions">
          <button aria-label="Поделиться" onClick={onShare}><Steppe.Icon name="share-ios" size={24} /></button>
          <button aria-label="Закрыть" onClick={onClose}><Steppe.Icon name="close" size={24} /></button>
        </div>
        <div className="tpl-story__text">
          {label && <span className="tpl-story__label">{label}</span>}
          <h2>{title}</h2>
          <ul>{points.map((p, i) => <li key={i}><Steppe.Icon name="checkmark-circle-fill" size={24} color="#ffd338" /><span>{p}</span></li>)}</ul>
        </div>
        {image && <img className="tpl-story__img" src={image} alt="" />}
        {button && <div className="tpl-story__btn"><Steppe.Button label={button} size="l" color="yellow" fill onClick={onButton} /></div>}
      </div>
    </div>
  )
}
