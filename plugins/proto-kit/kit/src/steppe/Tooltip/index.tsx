// Steppe Tooltip — набор «Tooltip» (e24d977ec0572dc784db6721b7d75a8f63b5c6dd), страница «Tooltip».
// Оси: Type Only text|Text+header, Tooltip position (8: Top/Center/Bottom × left/center/right — где хвостик),
// Color Blue|Black|White; свойство Close. Хвостик 16×8, отступ 12 от края.
import type { ReactNode } from 'react'
import { Icon } from '../Icon'
import './styles.css'

export type SteppeTooltipPosition = 'top-left' | 'top-center' | 'top-right' | 'center-left' | 'center-right' | 'bottom-left' | 'bottom-center' | 'bottom-right'

export interface SteppeTooltipProps {
  text: ReactNode
  title?: ReactNode
  color?: 'blue' | 'black' | 'white'
  /** Где хвостик: bottom-left — хвостик снизу слева (тултип над элементом) */
  position?: SteppeTooltipPosition
  onClose?: () => void
  maxWidth?: number
}

export function Tooltip({ text, title, color = 'blue', position = 'bottom-left', onClose, maxWidth = 280 }: SteppeTooltipProps) {
  const [v, h] = position.split('-')
  return (
    <div className={`st st-tip st-tip--${color} st-tip--v-${v} st-tip--h-${h}`} style={{ maxWidth }} role="tooltip">
      <div className="st-tip__box">
        <div className="st-tip__content">
          {title && <div className="st-tip__title">{title}</div>}
          <div className="st-tip__text">{text}</div>
        </div>
        {onClose && <button type="button" className="st-tip__close" aria-label="Закрыть" onClick={onClose}><Icon name="close" size={20} /></button>}
      </div>
      {v === 'center'
        ? <svg className="st-tip__arrow" width="8" height="16" viewBox="0 0 8 16" aria-hidden><path d={h === 'left' ? 'M8 0v16L1.4 9.4a2 2 0 0 1 0-2.8L8 0Z' : 'M0 0v16l6.6-6.6a2 2 0 0 0 0-2.8L0 0Z'} fill="currentColor" /></svg>
        : <svg className="st-tip__arrow" width="16" height="8" viewBox="0 0 16 8" aria-hidden><path d={v === 'top' ? 'M0 8h16L9.4 1.4a2 2 0 0 0-2.8 0L0 8Z' : 'M0 0h16L9.4 6.6a2 2 0 0 1-2.8 0L0 0Z'} fill="currentColor" /></svg>}
    </div>
  )
}
