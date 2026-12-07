// Саб-компоненты «Саксесс при подаче» из «🏛 Templates 2.0»: превью карточки (новый), заглушка фото, миниатюра (старый экран). Steppe.
import * as Steppe from '../../steppe'
import './styles.css'

const ICON = { cars: 'cars', parts: 'engine', moto: 'moto', commercial: 'truck', water: 'cars', services: 'services' } as const
export type SuccessAdType = keyof typeof ICON

/** _imageplaceholder — заглушка фото с машинкой (size s 72×52 | m 108×78 | l 220×150) */
export function SuccessImagePlaceholder({ size = 'm', type = 'cars' }: { size?: 's' | 'm' | 'l'; type?: SuccessAdType }) {
  return <span className={`tpl-spb__ph tpl-spb__ph--${size}`}><Steppe.Icon name={ICON[type]} size={size === 'l' ? 64 : size === 'm' ? 36 : 24} color="#c4cad4" /></span>
}

/** _Image — фото миниатюры 104×76 (заглушка, если src не задан) */
export const SuccessImage = ({ src, type = 'cars' }: { src?: string; type?: SuccessAdType }) =>
  src ? <img className="tpl-spb__img" src={src} alt="" /> : <SuccessImagePlaceholder size="m" type={type} />

const PARAMS = '2 л • Бензин • Автомат • 68 322 км • Передний привод'
/** _Card preview — превью объявления на экране успеха (Type Start | Gold | Premium; булевы Promo icon, favorites — кнопки «Написать/Позвонить») */
export function SuccessCardPreview({ tier = 'start', promoIcon = true, favorites, title = 'Toyota Camry, 2021', price = '12 000 000 ₸', city = 'Усть-Каменогорск', image }: {
  tier?: 'start' | 'gold' | 'premium'; promoIcon?: boolean; favorites?: boolean; title?: string; price?: string; city?: string; image?: string
}) {
  const start = tier === 'start'
  const ph = (k: number) => <SuccessImage key={k} src={image} />
  return (
    <div className={`st tpl-spb__card tpl-spb__card--${tier}`}>
      <span className="tpl-sp__timer tpl-spb__timer"><Steppe.Icon name="clock" size={20} /></span>
      <span className="tpl-sp__title">{title}</span>
      <b className="tpl-sp__price">{price}</b>
      {start ? <div className="tpl-sp__row">{ph(0)}<span className="tpl-sp__params">{PARAMS}</span></div>
        : <><div className="tpl-spb__gallery">{tier === 'gold' ? [ph(0), ph(1)] : <SuccessImagePlaceholder size="l" />}</div><span className="tpl-sp__params tpl-spb__one">{PARAMS}</span></>}
      <div className="tpl-sp__foot"><span>{city}</span>{promoIcon && <Steppe.Icon name="round-top-fill" size={16} color="#ff8a00" />}</div>
      {favorites && <div className="tpl-spb__btns"><Steppe.Button label="Написать" size="s" priority="secondary" fill /><Steppe.Button label="Позвонить" size="s" color="green" fill /></div>}
    </div>
  )
}

const MINI: Record<SuccessAdType, [string, string, string]> = {
  cars: ['Hundai Accent', '5 500 000 ₸', '2017 г., бензин, КПП автомат, седан, красный'], parts: ['Двигатель', '200 000 ₸', 'На мелкосерийную технику Toyota'],
  moto: ['Мотоцикл Yamaha', '200 000 ₸', '2020г. / скутер / с пробегом / 120 куб.см / бензин'], commercial: ['Автовоз Chevrolet Kodiak', '10 000 000 ₸', '2017 г., бензин, КПП автомат'],
  water: ['Катер Chevrolet Kodiak', '10 000 000 ₸', '2017 г., бензин, КПП автомат'], services: ['Автосервис Chevrolet Kodiak', '10 000 000 ₸', '2017 г., бензин, КПП автомат'],
}
/** _Миниатюра — превью объявления на старом экране успеха (Type Авто | Запчасть | Мототехника | Коммерческая | Водный транспорт | Услуги; булево Service icon) */
export function SuccessMiniature({ type = 'cars', serviceIcon = true, image }: { type?: SuccessAdType; serviceIcon?: boolean; image?: string }) {
  const [t, p, d] = MINI[type]
  return (
    <div className="st tpl-spb__mini">
      <span className="tpl-sp__timer tpl-spb__timer"><Steppe.Icon name="clock" size={20} /></span>
      <b>{t}</b><span className="tpl-spb__mprice">{p}</span>
      <div className="tpl-sp__row"><SuccessImage src={image} type={type} /><span className="tpl-sp__params">{d}</span></div>
      <div className="tpl-sp__foot"><span>Алматы</span>{serviceIcon && <Steppe.Icon name="round-top-fill" size={16} color="#ff8a00" />}</div>
    </div>
  )
}
