// CategoryCard — Figma: Assets/CategoryCard (a66de1a2620c51ababf31f3ce881c15d33487fb0), мастер Categories (AMfrGA17bl2Y1sGjh1KxEq).
// Size XL 132×144 (текст сверху, иллюстрация 132×108 снизу) | L 188×68 (текст слева, иллюстрация 112×68 справа)
// | M 104 (плашка 104×40, иллюстрация 96×50 выступает вверх на 14, подпись по центру)
// | S 72 (плашка 56×56, подпись по центру). Фон element/fill-light, r16. hasNew → Badge S Red pill «NEW».
// State Skeleton — загрузка. Без image — заглушка illustration-place-* из Core Illustrations (фото категорий передай через image).
import type { ReactNode } from 'react'
import { Badge } from '../Badge'
import { illustrations, illustrationSrc } from '../../assets/illustrations'
import './styles.css'

export interface CategoryCardProps {
  title: string
  size?: 'xl' | 'l' | 'm' | 's'
  /** картинка категории (URL) или свой узел */
  image?: string | ReactNode
  isNew?: boolean
  skeleton?: boolean
  onClick?: () => void
}

const ill: Record<string, [number, number]> = { xl: [132, 108], l: [112, 68], m: [96, 50], s: [56, 56] }

const placeholder: Record<string, string> = {
  xl: 'illustration-place-rectangle-500', l: 'illustration-place-rectangle-400',
  m: 'illustration-place-rectangle-300', s: 'illustration-place-square-200',
}

function Illustration({ image, size }: { image?: string | ReactNode; size: string }) {
  const [w, h] = ill[size]
  if (image && typeof image !== 'string') return <div className="kds-catcard__ill" style={{ width: w, height: h }}>{image}</div>
  const src = typeof image === 'string' && image ? illustrationSrc(image) : illustrations[placeholder[size]]
  return <img className="kds-catcard__ill" src={src} alt="" style={{ width: w, height: h }} />
}

export function CategoryCard({ title, size = 'xl', image, isNew = false, skeleton = false, onClick }: CategoryCardProps) {
  const Tag = onClick && !skeleton ? 'button' : 'div'
  const badge = isNew ? <span className="kds-catcard__badge"><Badge label="NEW" size="s" color="red" pill /></span> : null
  if (skeleton) {
    return (
      <div className={`kds-catcard kds-catcard--${size} kds-catcard--skeleton`} aria-busy="true">
        {size === 'm' || size === 's' ? <><div className="kds-catcard__tile kds-skeleton" /><div className="kds-catcard__pretext kds-skeleton" /></> : null}
      </div>
    )
  }
  if (size === 'm' || size === 's') {
    return (
      <Tag className={`kds-catcard kds-catcard--${size}`} onClick={onClick} type={Tag === 'button' ? 'button' : undefined}>
        <div className="kds-catcard__tile"><Illustration image={image} size={size} />{badge}</div>
        <span className="kds-catcard__text">{title}</span>
      </Tag>
    )
  }
  return (
    <Tag className={`kds-catcard kds-catcard--${size}`} onClick={onClick} type={Tag === 'button' ? 'button' : undefined}>
      <Illustration image={image} size={size} />
      <span className="kds-catcard__text">{title}</span>
      {badge}
    </Tag>
  )
}
export default CategoryCard
