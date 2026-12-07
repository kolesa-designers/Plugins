// Steppe Steps — страница «Steps».
// «Horisontal steps» (98e92abb473e787bbbb52dcb77897af95ae6f363): Number of steps 3–12, полоски 4px (.Step On=True accent / false bg/disabled), gap 4, отступы 0 16 8.
// «Vertical step» (466692c428c526c8d3316ece7eb21cc81d96be45): Type Processing|Active|Error|Disabled|Done, Last step, Action, Subtitle.
// «Vertical step group» (6cc1025b713f0ea6162eb0f73d6777bf8d79c4e5) — список шагов → VerticalSteps.
import type { ReactNode } from 'react'
import { Icon } from '../Icon'
import { Button } from '../Button'
import './styles.css'

export function HorizontalSteps({ total, current }: { total: number; current: number }) {
  return (
    <div className="st st-hsteps" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={current}>
      {Array.from({ length: total }, (_, i) => <span key={i} className={`st-hsteps__s${i < current ? ' st-hsteps__s--on' : ''}`} />)}
    </div>
  )
}

export type SteppeStepType = 'processing' | 'active' | 'error' | 'disabled' | 'done'

export interface SteppeVerticalStepProps {
  type?: SteppeStepType
  title: ReactNode
  subtitle?: ReactNode
  action?: string
  onAction?: () => void
  last?: boolean
}

function Status({ type }: { type: SteppeStepType }) {
  if (type === 'processing') return <Icon name="clock-fill" color="var(--st-accent-default)" />
  if (type === 'error') return <Icon name="alert-fill" color="var(--st-error-default)" />
  if (type === 'done') return <span className="st-vstep__done"><Icon name="checkmark-circle-fill" size={16} /></span>
  return <span className={`st-vstep__dot st-vstep__dot--${type}`} />
}

export function VerticalStep({ type = 'disabled', title, subtitle, action, onAction, last }: SteppeVerticalStepProps) {
  return (
    <div className={`st st-vstep st-vstep--${type}`}>
      <div className="st-vstep__status">
        <Status type={type} />
        {!last && <span className="st-vstep__line" />}
      </div>
      <div className="st-vstep__content">
        <div className="st-vstep__title">{title}</div>
        {subtitle && <div className="st-vstep__sub">{subtitle}</div>}
        {action && type !== 'done' && type !== 'disabled' && <div className="st-vstep__action"><Button size="s" label={action} onClick={onAction} /></div>}
      </div>
    </div>
  )
}

export function VerticalSteps({ steps }: { steps: Omit<SteppeVerticalStepProps, 'last'>[] }) {
  return <div className="st st-vsteps">{steps.map((s, i) => <VerticalStep key={i} {...s} last={i === steps.length - 1} />)}</div>
}
