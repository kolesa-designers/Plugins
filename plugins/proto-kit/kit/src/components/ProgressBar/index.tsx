// ProgressBar — Figma: ProgressBar (6bb484715a832ba71c52dbb4a220030989c43909), 18 вариантов, в библиотеке не опубликован
// (используется внутри StepBar). Трек colors/element/fill-light r8; высота S 4 · M 6 · L 8; индикатор r4.
const colors = {
  'success-back-alt': 'var(--colors-success-back-alt)', 'graph-purple': 'var(--colors-graph-purple)', 'graph-green': 'var(--colors-graph-green)',
  'graph-yellow': 'var(--colors-graph-yellow)', 'graph-pink': 'var(--colors-graph-pink)', 'graph-blue': 'var(--colors-graph-blue)',
} as const

export interface ProgressBarProps {
  /** 0–100 */
  value: number
  size?: 's' | 'm' | 'l'
  color?: keyof typeof colors
}

export function ProgressBar({ value, size = 'm', color = 'success-back-alt' }: ProgressBarProps) {
  const h = size === 's' ? 4 : size === 'l' ? 8 : 6
  const v = Math.max(0, Math.min(100, value))
  return (
    <div role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={v}
      style={{ height: h, borderRadius: 8, background: 'var(--colors-element-fill-light)', overflow: 'hidden', flex: '1 1 auto', minWidth: 0 }}>
      <div style={{ width: `${v}%`, height: '100%', borderRadius: 4, background: colors[color] }} />
    </div>
  )
}
export default ProgressBar
