// ProgressCircle — Figma: ProgressCircle (59f08879af4150fe8bd44587c4aad8ecc6570998), 6 вариантов.
// 44×44, stroke 4, иконка 24 по центру. Variant Full (круг) | Arc (дуга); Progress 0/75/100 — в ките любое значение.
// Трек и иконка colors/icon/blue-alt, активная дуга colors/icon/blue; 100% — зелёный круг и галочка (icon/green).
import { Icon } from '../Icon'

export interface ProgressCircleProps {
  /** 0–100 */
  value: number
  variant?: 'full' | 'arc'
  icon?: string
}

export function ProgressCircle({ value, variant = 'full', icon = 'placeholder' }: ProgressCircleProps) {
  const v = Math.max(0, Math.min(100, value))
  const done = v >= 100
  const r = 20, c = 2 * Math.PI * r
  const span = variant === 'arc' ? 0.75 : 1 // Arc — открытая дуга 270°
  const track = c * span
  const rot = variant === 'arc' ? 135 : -90
  const stroke = (col: string, len: number) => (
    <circle cx="22" cy="22" r={r} fill="none" stroke={col} strokeWidth="4" strokeLinecap="round"
      strokeDasharray={`${len} ${c}`} transform={`rotate(${rot} 22 22)`} />
  )
  return (
    <span role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={v}
      style={{ position: 'relative', width: 44, height: 44, display: 'inline-block', flex: 'none' }}>
      <svg width="44" height="44" viewBox="0 0 44 44" style={{ display: 'block' }}>
        {stroke(done ? 'var(--colors-icon-green)' : 'var(--colors-icon-blue-alt)', track)}
        {!done && v > 0 ? stroke('var(--colors-icon-blue)', track * v / 100) : null}
      </svg>
      <span style={{ position: 'absolute', inset: 10, display: 'flex' }}>
        <Icon name={done ? 'checkmark' : icon} size={24} color={done ? 'var(--colors-icon-green)' : 'var(--colors-icon-blue-alt)'} />
      </span>
    </span>
  )
}
export default ProgressCircle
