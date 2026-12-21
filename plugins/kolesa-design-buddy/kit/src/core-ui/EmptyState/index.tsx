// EmptyState — Figma: EmptyState (ba59b34d03b94300db4b5e3275ecf5b13509df8c), Size S (иллюстрация 150×108) | M (186×144).
// Колонка по центру, padding 16, gap 16; Title 20/24 Bold, Description 14/18 (gap 8); Button Accent Primary M на всю ширину.
// На полном экране кнопки внутри нет — действия в ButtonBar внизу экрана.
import type { ReactNode } from 'react'
import { Button } from '../Button'
import { Illustration } from '../ResultState/Illustration'
import './styles.css'

export interface EmptyStateProps {
  title: string
  description?: string
  size?: 's' | 'm'
  /** false — без иллюстрации; строка — src картинки; узел — своя */
  illustration?: boolean | string | ReactNode
  action?: { label: string; onClick?: () => void }
}

export function EmptyState({ title, description, size = 's', illustration = true, action }: EmptyStateProps) {
  const [w, h] = size === 's' ? [150, 108] : [186, 144]
  return (
    <div className="kds-state">
      {illustration !== false ? <Illustration kind="place" w={w} h={h} custom={illustration === true ? undefined : illustration} /> : null}
      <div className="kds-state__content">
        <div className="kds-state__title">{title}</div>
        {description ? <div className="kds-state__desc">{description}</div> : null}
      </div>
      {action ? <Button label={action.label} size="m" fill onClick={action.onClick} /> : null}
    </div>
  )
}
export default EmptyState
