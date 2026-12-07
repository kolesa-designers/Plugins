// Steppe Segmented control — набор «Radio segmented control» (0a897dae450f305c8e14bc511241704bacf9d042), страница «Segmented control».
// Оси: Segments 2–5, Counter, Type Actual (Depricated не используем), Selected segment. Высота 44, фон bg/disabled, сегмент r6,
// выбранный — белый. Между невыбранными — разделитель 16px stroke/neutral-soft. Сегмент — «.page segment».
import { Badge } from '../Badge'
import './styles.css'

export interface SteppeSegmentedControlProps {
  segments: (string | { label: string; counter?: number })[]
  value?: string
  onChange?: (label: string) => void
}

export function SegmentedControl({ segments, value, onChange }: SteppeSegmentedControlProps) {
  const items = segments.map((s) => (typeof s === 'string' ? { label: s } : s))
  const sel = items.findIndex((i) => i.label === value)
  return (
    <div className="st st-seg" role="radiogroup">
      {items.map((it, i) => (
        <div key={it.label} className="st-seg__cell">
          {i > 0 && <span className={`st-seg__sep${i === sel || i - 1 === sel ? ' st-seg__sep--hidden' : ''}`} />}
          <button type="button" role="radio" aria-checked={i === sel} className={`st-seg__item${i === sel ? ' st-seg__item--on' : ''}`}
            onClick={() => onChange?.(it.label)}>
            <span>{it.label}</span>{it.counter != null && <Badge text={it.counter} />}
          </button>
        </div>
      ))}
    </div>
  )
}
