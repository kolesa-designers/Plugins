// CellCard — Figma: CellCard (def2ff7ef60d4e3b17d6931f6628a02aab9501b6), мастер Cell (a5zkLOl4XqO52wt22n01qC).
// Карточка-ячейка: Size S (p12, 64) | M (p16, 72) × Color Primary (layer1) | Secondary (layer2), r12.
// Состояния Hover/Pressed — поведение (tertiary-hover / tertiary-pressed), не проп.
// Слоты: левый (hasLeftSlot, 40×40), правый (hasRightSlot, иконка 24), подзаголовок (hasSubtitle), caption справа от заголовка.
import type { ReactNode } from 'react'
import { Icon } from '../Icon'
import './styles.css'

export interface CellCardProps {
  title: string
  /** текст справа от заголовка (Caption) */
  caption?: string
  subtitle?: string
  size?: 's' | 'm'
  color?: 'primary' | 'secondary'
  /** левый слот 40×40: картинка, иконка, аватар */
  left?: ReactNode
  /** правый слот: 'chevron' или свой узел */
  right?: 'chevron' | ReactNode
  onClick?: () => void
}

export function CellCard({ title, caption, subtitle, size = 's', color = 'primary', left, right, onClick }: CellCardProps) {
  const Tag = onClick ? 'button' : 'div'
  return (
    <Tag className={`kds-cellcard kds-cellcard--${size} kds-cellcard--${color}`} onClick={onClick} type={onClick ? 'button' : undefined}>
      {left ? <div className="kds-cellcard__left">{left}</div> : null}
      <div className="kds-cellcard__content">
        <div className="kds-cellcard__top">
          <span className="kds-cellcard__title">{title}</span>
          {caption ? <span className="kds-cellcard__caption">{caption}</span> : null}
        </div>
        {subtitle ? <span className="kds-cellcard__subtitle">{subtitle}</span> : null}
      </div>
      {right === 'chevron' ? <Icon name="chevron-right" size={24} color="var(--colors-icon-accent)" /> : right ?? null}
    </Tag>
  )
}
export default CellCard
