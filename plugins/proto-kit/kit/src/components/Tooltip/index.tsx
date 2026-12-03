// Tooltip — Figma: Tooltip (b58e650c3378b68fffb2cd101e74b1f033dbed61), 16 вариантов.
// Color default (back/layer5, text/main) | dark (back/layer5-dark, text/inverse); тень elevation/600.
// Container r12 p12, max 296; Title 16/20 SemiBold, Description 14/18; крестик 16 (icon/light), отступ 8.
// Хвост 16×8 цвета фона; tailPosition — сторона хвоста; start/end — 16 от края.
import { Icon } from '../Icon'
import './styles.css'

export type TailPosition = 'top' | 'top-start' | 'top-end' | 'bottom' | 'bottom-start' | 'bottom-end' | 'left' | 'right'

export interface TooltipProps {
  title?: string
  description: string
  closable?: boolean
  onClose?: () => void
  color?: 'default' | 'dark'
  tailPosition?: TailPosition
}

export function Tooltip({ title, description, closable = true, onClose, color = 'default', tailPosition = 'bottom-start' }: TooltipProps) {
  const [side, align = 'center'] = tailPosition.split('-') as [string, string?]
  return (
    <div className={`kds-tip kds-tip--${color} kds-tip--${side} kds-tip--a-${align}`} role="tooltip">
      <div className="kds-tip__box">
        <div className="kds-tip__content">
          {title ? <div className="kds-tip__title">{title}</div> : null}
          <div className="kds-tip__desc">{description}</div>
        </div>
        {closable ? (
          <button type="button" className="kds-tip__close" onClick={onClose} aria-label="Закрыть">
            <Icon name="close" size={16} color="var(--colors-icon-light)" />
          </button>
        ) : null}
      </div>
      <svg className="kds-tip__tail" width="16" height="8" viewBox="0 0 16 8"><path d="M0 0h16L9.4 7.1a2 2 0 0 1-2.8 0L0 0Z" /></svg>
    </div>
  )
}
export default Tooltip
