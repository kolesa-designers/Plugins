// Steppe Button container — набор «Button container» (836147099ecffe15fc4904fdfd85aa20e0070f2a), страница «✅ Button».
// Оси: Layout Vertical|Horizontal, Number of button 1|2. Отступы 16, gap 12, кнопки Steppe Button L.
// Обычно внизу экрана/шторки: primary (синяя) + secondary.
import type { ReactNode } from 'react'
import { Button } from '../Button'
import './styles.css'

export interface SteppeButtonContainerProps {
  layout?: 'vertical' | 'horizontal'
  primary?: string
  secondary?: string
  onPrimary?: () => void
  onSecondary?: () => void
  /** Свои кнопки вместо primary/secondary */
  children?: ReactNode
}

export function ButtonContainer({ layout = 'horizontal', primary = 'Button', secondary, onPrimary, onSecondary, children }: SteppeButtonContainerProps) {
  return (
    <div className={`st st-btnbox st-btnbox--${layout}`}>
      {children ?? (
        <>
          <Button size="l" label={primary} fill onClick={onPrimary} />
          {secondary && <Button size="l" priority="secondary" label={secondary} fill onClick={onSecondary} />}
        </>
      )}
    </div>
  )
}
