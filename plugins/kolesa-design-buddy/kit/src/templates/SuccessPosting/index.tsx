// Шаблон «Success_подача авто_new» — Templates 2.0 (y6jS12lk7TKj4gNIn0HyFx), компонент 65:121909
// (id каталога success-posting/success-podacha-avto-new). Устаревший «Success_подача авто_old» в кит не переносится.
// Собран на Steppe (NavigationBar, Button, Icon); превью объявления — локальная вёрстка по блоку «_Card preview».
import * as Steppe from '../../steppe'
import { ScreenFrame, Photo } from '../shared'
import '../shared.css'
import './styles.css'

export interface SuccessPostingProps {
  title?: string
  price?: string
  params?: string
  city?: string
  image?: string
  onCabinet?: () => void
  onHome?: () => void
}

/** Шаблон экрана «Спасибо! Объявление на проверке» после подачи (Steppe, 360 px). */
export function SuccessPosting({ title = 'Toyota Camry, 2021', price = '12 000 000 ₸',
  params = '2 л · Бензин · Автомат · 68 322 км · Передний привод', city = 'Усть-Каменогорск', image, onCabinet, onHome }: SuccessPostingProps) {
  const bottom = (
    <div className="tpl-sp__btns">
      <Steppe.Button label="Перейти в личный кабинет" size="l" fill onClick={onCabinet} />
      <Steppe.Button label="Вернуться на главную" size="l" priority="secondary-outline" fill onClick={onHome} />
    </div>
  )
  return (
    <ScreenFrame className="st tpl-sp" top={<Steppe.StatusBar />} bottom={bottom}>
      <div className="tpl-sp__head">
        <h1>Спасибо!<br />Объявление на проверке</h1>
        <p>Среднее время проверки 5 - 15 минут, после чего его увидят покупатели</p>
      </div>
      <div className="tpl-sp__preview">
        <span className="tpl-sp__halo" aria-hidden />
        <span className="tpl-sp__timer"><Steppe.Icon name="clock" size={20} /></span>
        <div className="tpl-sp__card">
          <span className="tpl-sp__title">{title}</span>
          <b className="tpl-sp__price">{price}</b>
          <div className="tpl-sp__row">
            <Photo src={image} width={108} height={78} radius={6} />
            <div className="tpl-sp__col">
              <span className="tpl-sp__params">{params}</span>
              <div className="tpl-sp__foot"><span>{city}</span><Steppe.Icon name="round-top" size={16} color="#ff6e00" /></div>
            </div>
          </div>
        </div>
      </div>
    </ScreenFrame>
  )
}
export * from './blocks'
