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

/** _.Step — сегмент прогресса (Состояние on | off) */
export const StoryStep = ({ on }: { on?: boolean }) => <span className={`tpl-story__step${on ? ' is-done' : ''}`} />

/** _Horisontal steps — прогресс историй (кол-во степов 1–5) */
export const StorySteps = ({ count = 3, current = 0 }: { count?: number; current?: number }) => (
  <div className="tpl-story__steps">{Array.from({ length: count }, (_, i) => <StoryStep key={i} on={i <= current} />)}</div>
)

/** _Navigation bar — статус-бар, прогресс, «Поделиться» и «Закрыть» */
export function StoryNavBar({ count = 3, current = 0, onShare, onClose }: { count?: number; current?: number; onShare?: () => void; onClose?: () => void }) {
  return (
    <div className="tpl-story__nav">
      <Steppe.StatusBar mode="dark" />
      <StorySteps count={count} current={current} />
      <div className="tpl-story__actions">
        <button aria-label="Поделиться" onClick={onShare}><Steppe.Icon name="share-ios" size={24} /></button>
        <button aria-label="Закрыть" onClick={onClose}><Steppe.Icon name="close" size={24} /></button>
      </div>
    </div>
  )
}

/** _Text content — лейбл, заголовок и список преимуществ с жёлтыми галочками */
export function StoryText({ label = 'Авто от Kolesa.kz', title = 'Автокредит онлайн в один клик',
  points = ['Одобрение за 1 минуту прямо из объявления', 'Оформление онлайн за 30 минут', 'Первоначальный взнос от 5%'] }: { label?: string | null; title?: string; points?: string[] }) {
  return (
    <div className="tpl-story__text">
      {label && <span className="tpl-story__label">{label}</span>}
      <h2>{title}</h2>
      <ul>{points.map((p, i) => <li key={i}><Steppe.Icon name="checkmark-circle-fill" size={24} color="#ffd338" /><span>{p}</span></li>)}</ul>
    </div>
  )
}

/** _image — картинка истории 360×258 */
export const StoryImage = ({ src = car }: { src?: string }) => <img className="tpl-story__img" src={src} alt="" />

/** _bottom bar — кнопка внизу истории (жёлтая) */
export const StoryBottomBar = ({ button = 'Выбрать авто', onButton }: { button?: string; onButton?: () => void }) => (
  <div className="tpl-story__btn"><Steppe.Button label={button} size="l" color="yellow" fill onClick={onButton} /></div>
)

/** Шаблон экрана сторис (Steppe, 360×800). */
export function Stories({ label = 'Авто от Kolesa.kz', title = 'Автокредит онлайн в один клик',
  points = ['Одобрение за 1 минуту прямо из объявления', 'Оформление онлайн за 30 минут', 'Первоначальный взнос от 5%'],
  image = car, button = 'Выбрать авто', count = 3, current = 0, background = 'var(--st-accent-default)',
  onShare, onClose, onButton }: StoriesProps) {
  return (
    <div className="st tpl-story">
      <div className="tpl-story__card" style={{ background }}>
        <StoryNavBar count={count} current={current} onShare={onShare} onClose={onClose} />
        <StoryText label={label} title={title} points={points} />
        {image && <StoryImage src={image} />}
        {button && <StoryBottomBar button={button} onButton={onButton} />}
      </div>
    </div>
  )
}
