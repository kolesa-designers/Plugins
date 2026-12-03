// Шаблон «Онбординг» — Templates 2.0 (y6jS12lk7TKj4gNIn0HyFx), экран 3169:1755 (id каталога onboarding/onbording).
// Герой-картинка в макете — растровый мокап телефона; здесь он собран из HTML (логотип, сетка категорий, карточка),
// чтобы не тащить большую картинку. Шаги онбординга — проп step (точки пагинации) и тексты.
import * as Steppe from '../../steppe'
import { ScreenFrame, Photo } from '../shared'
import '../shared.css'
import './styles.css'
import cars from '../assets/cat-cars.png'
import newCars from '../assets/cat-new-cars.png'
import loan from '../assets/cat-car-loan.png'
import parts from '../assets/cat-parts.png'
import trucks from '../assets/cat-trucks.png'
import history from '../assets/svc-car-history.png'

const GRID: [string, string | undefined][] = [
  ['Машины', cars], ['Новые авто', newCars], ['Авто в кредит', loan], ['Запчасти', parts],
  ['Коммерческие', trucks], ['Ремонт и услуги', undefined], ['Авто в кредит', loan], ['История авто', history],
]

export interface OnboardingProps {
  title?: string
  subtitle?: string
  /** Текущий шаг (0…steps-1) — активная точка пагинации */
  step?: number
  steps?: number
  button?: string
  onSkip?: () => void
  onNext?: () => void
}

/** Шаблон экрана онбординга (Steppe, 360 px). */
export function Onboarding({ title = 'Выбирайте машины, запчасти, услуги и сервисы', subtitle = '1 000 000+ объявлений',
  step = 0, steps = 5, button = 'Далее', onSkip, onNext }: OnboardingProps) {
  return (
    <ScreenFrame className="st tpl-onb" top={<Steppe.StatusBar />}
      bottom={<div className="tpl-onb__btn"><Steppe.Button label={button} size="l" fill onClick={onNext} /></div>}>
      <div className="tpl-onb__hero">
        <button className="tpl-onb__skip" onClick={onSkip}>Пропустить</button>
        <div className="tpl-onb__phone">
          <div className="tpl-onb__head"><Steppe.ProjectLogo project="kolesa" height={20} /><span>Новости</span></div>
          <div className="tpl-onb__grid">
            {GRID.map(([label, img], i) => (
              <div key={i} className="tpl-onb__cat">
                <span className="tpl-onb__catimg">{img ? <img src={img} alt="" /> : <Steppe.Icon name="settings" size={28} />}</span>
                <span className="tpl-onb__catlabel">{label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="tpl-onb__card">
          <Photo width={64} height={48} radius={6} />
          <div><div className="tpl-onb__cardt">Toyota Camry, 2019</div><div className="tpl-onb__cardp">8 300 000 ₸</div></div>
        </div>
      </div>
      <div className="tpl-onb__dots">{Array.from({ length: steps }, (_, i) => <span key={i} className={i === step ? 'is-active' : ''} />)}</div>
      <div className="tpl-onb__text"><h2>{title}</h2><p>{subtitle}</p></div>
    </ScreenFrame>
  )
}
