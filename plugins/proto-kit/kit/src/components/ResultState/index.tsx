// ResultState (в каталоге — ResultBanner) — Figma: ResultState (b6c5480347ac3cdfc079f92f3319526ea5a8a7f2), Type Success|Error|Warning.
// Колонка по центру, padding 16, gap 16; иллюстрация 150×108 (plug-status-*-400); Title 20/24 Bold, Description 14/18, gap 8.
// Своего фона и кнопок нет. Полный экран — ResultPage (e5cfd3c9…): NavBar + ResultState по центру + ButtonBar M vertical внизу.
import type { ReactNode } from 'react'
import { Illustration } from './Illustration'
import '../EmptyState/styles.css'

export interface ResultStateProps {
  type?: 'success' | 'error' | 'warning'
  title: string
  description?: string
  illustration?: string | ReactNode
}

export function ResultState({ type = 'success', title, description, illustration }: ResultStateProps) {
  return (
    <div className="kds-state">
      <Illustration kind={type} w={150} h={108} custom={illustration} />
      <div className="kds-state__content">
        <div className="kds-state__title">{title}</div>
        {description ? <div className="kds-state__desc">{description}</div> : null}
      </div>
    </div>
  )
}
export default ResultState
