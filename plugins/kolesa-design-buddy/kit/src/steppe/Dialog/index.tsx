// Steppe Dialog — компонент «Dialog» (bb4f5c75833be31e83e2892f6bf99fb763cb21ba), страница «Dialogs».
// Оси: Buttons 2 Side by side|2 Stacked|1. Свойства: Show headline, Headline, Description.
// Кнопки — Steppe Button L Tertiary (текстовые), справа. Подложка — Backdrop (overlay/neutral-70).
import type { ReactNode } from 'react'
import { Button } from '../Button'
import './styles.css'

export interface SteppeDialogProps {
  headline?: ReactNode
  description: ReactNode
  /** Кнопки справа налево по важности: [вторичная, главная] */
  buttons?: string[]
  stacked?: boolean
  onButton?: (index: number) => void
  /** Показать с затемнением на всю видимую область .device, при прокрутке не уезжает (вне .device — на весь контейнер) */
  backdrop?: boolean
}

export function Dialog({ headline, description, buttons = ['Отмена', 'Ок'], stacked, onButton, backdrop }: SteppeDialogProps) {
  const card = (
    <div className="st st-dialog" role="dialog">
      <div className="st-dialog__text">
        {headline && <div className="st-dialog__title">{headline}</div>}
        <div className="st-dialog__desc">{description}</div>
      </div>
      <div className={`st-dialog__actions${stacked ? ' st-dialog__actions--stacked' : ''}`}>
        {buttons.map((b, i) => <Button key={i} size="l" priority="tertiary" label={b} onClick={() => onButton?.(i)} />)}
      </div>
    </div>
  )
  return backdrop ? <div className="st st-backdrop">{card}</div> : card
}

/** Backdrop (206:4940) — затемнение под диалогом/шторкой */
export function Backdrop({ children }: { children?: ReactNode }) {
  return <div className="st st-backdrop">{children}</div>
}
