// Steppe Banner — набор «Banner» (d4f2df4ae9cae363679517f7f33a9ccd6ddbcfcc), страница «Baner».
// Оси: Type Info|Success|Error|Warning|Neutral, Content Text|Do it yourself. Свойства: Icon, Title, Description,
// Close button, Buttons (.buttons 21ce1bf4…: Type Link|Two|One — Button M Primary + Tertiary).
import type { ReactNode } from 'react'
import { Icon } from '../Icon'
import { Button } from '../Button'
import './styles.css'

export type SteppeBannerType = 'info' | 'success' | 'error' | 'warning' | 'neutral'

const icons: Record<SteppeBannerType, string> = {
  info: 'info-fill', success: 'checkmark-circle-fill', error: 'alert-fill', warning: 'attention-fill', neutral: 'clock-fill',
}

export interface SteppeBannerProps {
  type?: SteppeBannerType
  title?: ReactNode
  description?: ReactNode
  /** false — без иконки; строка — своя иконка Tanba */
  icon?: boolean | string
  onClose?: () => void
  /** .buttons: link — синяя ссылка; primary (+ secondary) — кнопки M */
  link?: string
  primary?: string
  secondary?: string
  onPrimary?: () => void
  onSecondary?: () => void
  /** Content=Do it yourself — свой контент вместо текста */
  children?: ReactNode
}

export function Banner({ type = 'info', title, description, icon = true, onClose, link, primary, secondary, onPrimary, onSecondary, children }: SteppeBannerProps) {
  const iconName = typeof icon === 'string' ? icon : icons[type]
  return (
    <div className={`st st-banner st-banner--${type}`}>
      {icon !== false && <span className="st-banner__icon"><Icon name={iconName} /></span>}
      <div className="st-banner__body">
        <div className="st-banner__head">
          <div className="st-banner__text">
            {children ?? (
              <>
                {title && <div className="st-banner__title">{title}</div>}
                {description && <div className="st-banner__desc">{description}</div>}
              </>
            )}
          </div>
          {onClose && <button type="button" className="st-banner__close" aria-label="Закрыть" onClick={onClose}><Icon name="close" /></button>}
        </div>
        {link && <button type="button" className="st-banner__link" onClick={onPrimary}>{link}</button>}
        {!link && primary && (
          <div className="st-banner__btns">
            <Button size="m" label={primary} onClick={onPrimary} fill={!secondary} />
            {secondary && <Button size="m" priority="tertiary" label={secondary} onClick={onSecondary} />}
          </div>
        )}
      </div>
    </div>
  )
}
