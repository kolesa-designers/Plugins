// StepBar — Figma: StepBar (eba29fcead71f6b820bb0642f692105e06cdcac3, Completed 0–3) из StepBarStep
// (e0377334d0a63574b7d7b7c49a5ece158c606826, isCompleted) и ProgressBar M между шагами.
// Шаг 36×36 круг, padding 6, иконка 24: сделан — success/back-alt + белая иконка; нет — element/fill-light + icon/main #808a9c.
// Полоса между шагами: перед сделанным шагом — заполнена наполовину (как в макете), иначе пустая.
import { Icon } from '../Icon'
import { ProgressBar } from '../ProgressBar'

export interface StepBarProps {
  /** иконки шагов (в макете 3 шага) */
  icons?: string[]
  /** сколько шагов завершено */
  completed: number
}

export function StepBar({ icons = ['placeholder', 'placeholder', 'placeholder'], completed }: StepBarProps) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 0, width: '100%' }}>
      {icons.map((ic, i) => {
        const done = i < completed
        return (
          <div key={i} style={{ display: 'contents' }}>
            {i > 0 ? (
              <div style={{ flex: '1 1 auto', margin: '0 -2px', display: 'flex' }}>
                <ProgressBar size="m" value={i < completed ? 100 : i === completed ? 50 : 0} />
              </div>
            ) : null}
            <span style={{
              width: 36, height: 36, padding: 6, borderRadius: 500, flex: 'none', position: 'relative', zIndex: 1,
              background: done ? 'var(--colors-success-back-alt)' : 'var(--colors-element-fill-light)',
            }}>
              <Icon name={ic} size={24} color={done ? 'var(--colors-icon-inverse)' : '#808a9c'} />
            </span>
          </div>
        )
      })}
    </div>
  )
}
export default StepBar
