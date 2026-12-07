// Steppe Toast — набор «Toast» (8980bda0a123c38139d51a10a14f092555d695d5), страница «Toast».
// Оси: Type Default|Error|Success|Timer, Text One line. Свойства: Icon, Action, Subtitle.
// Toast(depricated) и .Toast base(depricated) в кит не переносим.
import type { ReactNode } from 'react'
import { Icon } from '../Icon'
import './styles.css'

export interface SteppeToastProps {
  type?: 'default' | 'error' | 'success' | 'timer'
  text: ReactNode
  subtitle?: ReactNode
  /** Иконка для type="default" (по умолчанию like-fill); false — без иконки */
  icon?: string | false
  /** Секунды для type="timer" */
  seconds?: number
  action?: string
  onAction?: () => void
}

export function Toast({ type = 'default', text, subtitle, icon, seconds = 5, action, onAction }: SteppeToastProps) {
  const lead = type === 'timer'
    ? <span className="st-toast__timer">{seconds}</span>
    : icon === false && type === 'default' ? null
      : <span className={`st-toast__icon st-toast__icon--${type}`}>
          <Icon name={type === 'error' ? 'alert-fill' : type === 'success' ? 'checkmark-circle-fill' : (icon || 'like-fill')} />
        </span>
  return (
    <div className="st st-toast" role="status">
      <div className="st-toast__left">
        {lead}
        <div className="st-toast__text">
          <div className="st-toast__title">{text}</div>
          {subtitle && <div className="st-toast__sub">{subtitle}</div>}
        </div>
      </div>
      {action && <button type="button" className="st-toast__action" onClick={onAction}>{action}</button>}
    </div>
  )
}
