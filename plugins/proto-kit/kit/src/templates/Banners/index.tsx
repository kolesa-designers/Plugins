// Баннеры — Templates 2.0 (y6jS12lk7TKj4gNIn0HyFx), страница «Баннеры» (Section 2):
//  • T.Banner — «banner» 3805:60033 / 4145:22712 (Brand Label Top, Content Absolute, Illustration Size);
//  • T.BannerContent — «left-content» / «right-content» (Desctiption, Button, Brand Label Bottom, Inverse);
//  • T.BannerIllustration, T.BannerBrandLabel; T.BannerPromo — «With button»; T.BannerSale / T.BannerSaleContent — «Sale» / «Content» (Language).
// Иллюстрация и партнёр (Kaspi Travel) — примеры из макета, подставляйте свои.
import * as Steppe from '../../steppe'
import '../shared.css'
import './styles.css'
import house from '../assets/bn-house.png'
import verified from '../assets/bn-verified.png'

/** brand-label — логотип партнёра (Kaspi Travel) */
export const BannerBrandLabel = ({ name = 'Kaspi Travel', inverse }: { name?: string; inverse?: boolean }) => (
  <span className={`tpl-bn__brand${inverse ? ' is-inv' : ''}`}><i><Steppe.Icon name="cart" size={12} color="#fff" /></i>{name}</span>
)

/** illustration — картинка справа (Size Small 80 | Medium 120 | Large 160 × 80) */
export const BannerIllustration = ({ size = 'medium', src = house }: { size?: 'small' | 'medium' | 'large'; src?: string }) => (
  <span className={`tpl-bn__ill tpl-bn__ill--${size}`}><img src={src} alt="" /></span>
)

export interface BannerContentProps {
  title?: string
  description?: string | false
  button?: string | false
  brandBottom?: boolean
  inverse?: boolean
  /** right — вариант right-content (тот же состав) */
  side?: 'left' | 'right'
  onAction?: () => void
}
/** left-content / right-content — текст баннера: заголовок, описание, кнопка, логотип партнёра (Inverse — белый текст) */
export function BannerContent({ title = 'Бронируйте проживание в зонах отдыха Казахстана', description = false, button = false, brandBottom, inverse, side = 'left', onAction }: BannerContentProps) {
  return (
    <div className={`st tpl-bn__content tpl-bn__content--${side}${inverse ? ' is-inv' : ''}`}>
      <b>{title}</b>
      {description && <span>{description}</span>}
      {button && <div><Steppe.Button label={button} size="s" onClick={onAction} /></div>}
      {brandBottom && <BannerBrandLabel inverse={inverse} />}
    </div>
  )
}

export interface BannerProps extends BannerContentProps {
  brandTop?: boolean
  /** Content Absolute — текст поверх иллюстрации (без отступа справа) */
  absolute?: boolean
  illustration?: 'small' | 'medium' | 'large'
  image?: string
  background?: string
}
/** banner — баннер 328 px: текст слева, иллюстрация справа */
export function Banner({ brandTop, absolute, illustration = 'medium', image, background, inverse, ...content }: BannerProps) {
  return (
    <div className={`st tpl-bn${absolute ? ' tpl-bn--abs' : ''}${inverse ? ' is-inv' : ''}`} style={background ? { background } : undefined}>
      <div className="tpl-bn__left">{brandTop && <BannerBrandLabel inverse={inverse} />}<BannerContent inverse={inverse} {...content} /></div>
      <BannerIllustration size={illustration} src={image} />
    </div>
  )
}

/** With button — большой промо-баннер: заголовок, кнопка «Оформить заявку», партнёр, иллюстрация */
export function BannerPromo({ title = 'Бронируйте проживание в зонах отдыха Казахстана', button = 'Оформить заявку', image = house, onAction }: { title?: string; button?: string; image?: string; onAction?: () => void }) {
  return (
    <div className="st tpl-bn__promo">
      <b>{title}</b>
      <div><Steppe.Button label={button} size="m" onClick={onAction} /></div>
      <BannerBrandLabel />
      <img src={image} alt="" />
    </div>
  )
}

const saleText = { ru: ['Авто от Kolesa.kz', 'Проверенные авто с гарантией', 'Подробнее'], kz: ['Kolesa.kz-тен авто', 'Кепілдігі бар тексерілген көліктер', 'Толығырақ'], en: ['Cars from Kolesa.kz', 'Verified cars with warranty', 'Learn more'] } as const
/** Content (Sale) — текст тёмного баннера (Language RU | KZ | EN; Subtitle, Button) */
export function BannerSaleContent({ lang = 'ru', subtitle = true, button = true, onAction }: { lang?: 'ru' | 'kz' | 'en'; subtitle?: boolean; button?: boolean; onAction?: () => void }) {
  const [t, s, b] = saleText[lang]
  return (
    <div className="st tpl-bn__sale-c">
      <b>{t}</b>{subtitle && <span>{s}</span>}
      {button && <button type="button" onClick={onAction}>{b}</button>}
    </div>
  )
}

/** Sale — тёмный баннер «Авто от Kolesa.kz» с 3D-значком */
export const BannerSale = ({ lang, onAction }: { lang?: 'ru' | 'kz' | 'en'; onAction?: () => void }) => (
  <div className="st tpl-bn__sale"><BannerSaleContent lang={lang} onAction={onAction} /><img src={verified} alt="" /></div>
)
