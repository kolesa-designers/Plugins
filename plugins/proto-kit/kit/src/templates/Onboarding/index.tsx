// Шаблон «Онбординг» — Templates 2.0 (y6jS12lk7TKj4gNIn0HyFx), экран 3169:1755 (id каталога onboarding/onbording).
// Герой-картинка в макете — растровый мокап телефона; здесь он собран из HTML (логотип, сетка категорий, карточка),
// чтобы не тащить большую картинку. Шаги онбординга — проп step (точки пагинации) и тексты.
import type { ReactNode } from 'react'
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
  /** Подпись «Пропустить» */
  skip?: string
  /** Своя картинка-герой вместо мокапа с категориями */
  hero?: ReactNode
  onSkip?: () => void
  onNext?: () => void
}

/** Шаблон экрана онбординга (Steppe, 360 px). */
export function Onboarding({ title = 'Выбирайте машины, запчасти, услуги и сервисы', subtitle = '1 000 000+ объявлений',
  step = 0, steps = 5, button = 'Далее', skip = 'Пропустить', hero, onSkip, onNext }: OnboardingProps) {
  return (
    <ScreenFrame className="st tpl-onb" top={<Steppe.StatusBar />}
      bottom={<div className="tpl-onb__btn"><Steppe.Button label={button} size="l" fill onClick={onNext} /></div>}>
      <div className="tpl-onb__hero">
        <button className="tpl-onb__skip" onClick={onSkip}>{skip}</button>
        {hero ?? <><div className="tpl-onb__phone">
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
        </div></>}
      </div>
      <div className="tpl-onb__dots">{Array.from({ length: steps }, (_, i) => <span key={i} className={i === step ? 'is-active' : ''} />)}</div>
      <div className="tpl-onb__text"><h2>{title}</h2><p>{subtitle}</p></div>
    </ScreenFrame>
  )
}

export type OnboardingState = 'search' | 'kolesa-cars' | 'loan' | 'reviews' | 'news'
type L = 'ru' | 'kz' | 'en'
const ONB: Record<OnboardingState, Record<L, [string, string]>> = {
  search: { ru: ['Выбирайте машины, запчасти, услуги и сервисы', '1 000 000+ объявлений'], kz: ['Көлік, қосалқы бөлшек, қызмет және сервис таңдаңыз', '1 000 000+ хабарландыру'], en: ['Choose cars, parts, services and maintenance', '1,000,000+ listings'] },
  'kolesa-cars': { ru: ['Авто от Kolesa.kz', 'Проверенные авто с гарантией и первоначальным взносом от 5%'], kz: ['Kolesa.kz көліктері', 'Кепілдігі бар және бастапқы жарнасы 5% басталатын тексерілген көліктер'], en: ['Cars from Kolesa.kz', 'Verified cars with warranty and down payment from 5%'] },
  loan: { ru: ['Автокредит онлайн', 'Одобрение кредита за 1 минуту. Ключи от авто за 30 минут'], kz: ['Онлайн автонесие', 'Кредитті 1 минутта мақұлдау. 30 минутта көлік кілтін алу'], en: ['Online car loan', 'Loan approval in 1 minute. Get your car keys in 30 minutes'] },
  reviews: { ru: ['Отзывы', '45 000+ уникальных отзывов на все марки и модели'], kz: ['Пікірлер', 'Барлық марка мен модельге 45 000+ пікір'], en: ['Reviews', '45 000+ unique reviews for all makes and models'] },
  news: { ru: ['Новости и сторис', 'Всё самое важное в мире авто, статьи, обзоры и тест-драйвы'], kz: ['Жаңалықтар және сторис', 'Көлік әлеміндегі маңызды жаңалықтар, мақалалар, шолулар мен тест-драйвтар'], en: ['News & Stories', 'Everything important in the automotive world – articles, reviews and test drives'] },
}
const BTN: Record<L, [string, string, string]> = { ru: ['Далее', 'Понятно', 'Пропустить'], kz: ['Әрі қарай', 'Түсінікті', 'Өткізу'], en: ['Continue', 'Got it', 'Skip'] }
const ORDER: OnboardingState[] = ['search', 'kolesa-cars', 'loan', 'reviews', 'news']

function OnbHero({ state, lang }: { state: OnboardingState; lang: L }) {
  const t = (ru: string, kz: string, en: string) => (lang === 'kz' ? kz : lang === 'en' ? en : ru)
  if (state === 'kolesa-cars') return (
    <div className="tpl-onb__phone tpl-onb__phone--ad">
      <img src={cars} alt="" className="tpl-onb__bigimg" />
      <div className="tpl-onb__adinfo"><span>Toyota Corolla, 2022</span><b>8 870 000 ₸</b>
        <div className="tpl-onb__kv"><span>{t('Ежемесячный платёж', 'Ай сайынғы төлем', 'Monthly payment')}</span><i>273 022 ₸</i></div>
        <div className="tpl-onb__perks"><b>{t('Преимущества Авто от Kolesa.kz', 'Kolesa.kz көліктерінің артықшылығы', 'The advantages of Cars from Kolesa.kz')}</b>
          <span><Steppe.Icon name="checkmark" size={14} />{t('Проверенные авто', 'Тексерілген авто', 'Verified cars')}</span><span><Steppe.Icon name="checkmark" size={14} />{t('Гарантия от Kolesa.kz', 'Kolesa.kz кепілдігі', 'Guarantee from Kolesa.kz')}</span></div>
      </div>
    </div>
  )
  if (state === 'loan') return (
    <div className="tpl-onb__phone tpl-onb__phone--loan">
      <div className="tpl-onb__pay"><span>{t('Ежемесячный платёж', 'Ай сайынғы төлем', 'Monthly payment')}</span><b>125 755 ₸</b></div>
      <Steppe.Input label={t('Стоимость авто', 'Көлік бағасы', 'Car cost')} defaultValue="4 500 000 ₸" />
      <Steppe.Input label={t('Первоначальный взнос', 'Бастапқы жарна', 'Down payment')} defaultValue="420 000 ₸" />
      <Steppe.SegmentedControl segments={['12', '24', '36', '48', '60']} value="60" />
      <Steppe.Button label={t('Узнать Решение', 'Шешімін білу', 'Get a loan decision')} icon="kaspi" color="red-kaspi" fill />
    </div>
  )
  if (state === 'reviews') return (
    <div className="tpl-onb__phone tpl-onb__phone--rev">
      <div className="tpl-onb__revhead"><b>{t('Отзывы владельцев', 'Көлік иелерінің пікірі', 'Owners reviews')}</b><span>123 {t('отзыва', 'пікір', 'reviews')} ›</span></div>
      <img src={cars} alt="" className="tpl-onb__bigimg" />
      <b>2021 {t('год, 3 л, КПП Автомат', 'жыл, 2 л, АКК Автомат', 'year, 2 L, Automatic')}</b>
      <span className="tpl-onb__muted">{t('Срок владения: 2 года', 'Иелік ету мерзімі: 2 жыл', 'Ownership period: more than 2 years')}</span>
      <span className="tpl-onb__link">{t('Смотреть все отзывы', 'Барлық пікірді қарау', 'See all reviews')}</span>
    </div>
  )
  return null
}

/** _Screen — экран онбординга (State: Search | Cars from Kolesa.kz | Car loan online | Reviews | News and stories; Language RU | KZ | EN) */
export function OnboardingScreen({ state = 'search', lang = 'ru', onSkip, onNext }: { state?: OnboardingState; lang?: L; onSkip?: () => void; onNext?: () => void }) {
  const [title, subtitle] = ONB[state][lang]
  const [next, gotIt, skip] = BTN[lang]
  const hero = state === 'search' || state === 'news' ? undefined : <OnbHero state={state} lang={lang} />
  return <Onboarding title={title} subtitle={subtitle} step={ORDER.indexOf(state)} steps={5} button={state === 'news' ? gotIt : next} skip={skip} hero={hero} onSkip={onSkip} onNext={onNext} />
}
