// Steppe Bottom sheet — страница «Bottom sheet».
// «Bottom sheet» (b1fc5e6f61d2cdae1aff0e5c155f13c71b984eeb): Type Text|Table cell|Textarea|Do it yourself, Show button, Drag handle, Hide scroll.
// «Header» (26be72d49311c4f61659d4a2457db84ec9ad4da9): Headline One line|Two lines, Left Icon|Back|None, Right None|Reset|Close; Show Headline.
// «.Button set» (459799ef…): Primary | Secondary | Primary+secondary | Primary+tertiary — Button L, отступы 16 16 24.
// «Table cell group» (b8e143f3…) — просто TableCell'ы подряд (children). «Bottomsheet-wrapper» (97a1e19f…) — шторка поверх экрана с Backdrop.
import type { ReactNode } from 'react'
import { Icon } from '../Icon'
import { Button } from '../Button'
import './styles.css'

export interface SteppeSheetHeaderProps {
  title?: ReactNode
  /** Left: icon — иконка Tanba; back — стрелка назад */
  left?: { icon: string } | 'back'
  onBack?: () => void
  right?: 'reset' | 'close'
  onRight?: () => void
  twoLines?: boolean
}

export function BottomSheetHeader({ title, left, onBack, right, onRight, twoLines }: SteppeSheetHeaderProps) {
  return (
    <div className="st-sheet__header">
      <div className="st-sheet__hleft">
        {left === 'back' && <button type="button" className="st-sheet__ib" aria-label="Назад" onClick={onBack}><Icon name="arrow-left" /></button>}
        {left && left !== 'back' && <Icon name={left.icon} color="var(--st-fg-muted)" />}
        {title && <div className={`st-sheet__title${twoLines ? ' st-sheet__title--2' : ''}`}>{title}</div>}
      </div>
      {right === 'reset' && <button type="button" className="st-sheet__reset" onClick={onRight}>Сбросить</button>}
      {right === 'close' && <button type="button" className="st-sheet__ib" aria-label="Закрыть" onClick={onRight}><Icon name="close" color="var(--st-fg-muted)" /></button>}
    </div>
  )
}

export interface SteppeBottomSheetProps extends SteppeSheetHeaderProps {
  children?: ReactNode
  /** Текст (Type=Text) вместо children */
  text?: ReactNode
  dragHandle?: boolean
  /** .Button set */
  primary?: string
  secondary?: string
  secondaryPriority?: 'secondary' | 'tertiary'
  onPrimary?: () => void
  onSecondary?: () => void
  /** Bottomsheet-wrapper: шторка у низа видимой области .device поверх Backdrop, при прокрутке не уезжает (вне .device — у низа контейнера) */
  overlay?: boolean
  maxHeight?: number | string
}

export function BottomSheet(props: SteppeBottomSheetProps) {
  const { children, text, dragHandle = true, primary, secondary, secondaryPriority = 'secondary', onPrimary, onSecondary, overlay, maxHeight = '85%' } = props
  const showHeader = props.title != null || props.left || props.right
  const sheet = (
    <div className="st st-sheet" style={{ maxHeight: overlay ? maxHeight : undefined }}>
      {dragHandle && <span className="st-sheet__handle" />}
      {showHeader && <BottomSheetHeader {...props} />}
      <div className="st-sheet__content">
        {text != null ? <div className="st-sheet__text">{text}</div> : children}
      </div>
      {(primary || secondary) && (
        <div className="st-sheet__btns">
          {primary && <Button size="l" label={primary} fill onClick={onPrimary} />}
          {secondary && <Button size="l" priority={secondaryPriority} label={secondary} fill onClick={onSecondary} />}
        </div>
      )}
    </div>
  )
  return overlay ? <div className="st st-sheet-wrap">{sheet}</div> : sheet
}
