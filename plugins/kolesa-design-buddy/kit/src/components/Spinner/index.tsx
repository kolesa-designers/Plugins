// Spinner — Figma: Spinner (6364c82439bb8ab327186527afaf209b528ee5c6), 25 вариантов.
// Size XXS 12 · XS 16 · S 24 · M 32 · L 44; Color Blue (icon/blue) · White (icon/inverse) · Gray · Black · Green.
// .SpinnerModal (cfbc8224…) — белый оверлей 80% + Spinner M по центру → <SpinnerModal>.
import './styles.css'

const sizes = { xxs: 12, xs: 16, s: 24, m: 32, l: 44 } as const
const colors = {
  blue: 'var(--colors-icon-blue)', white: 'var(--colors-icon-inverse)', gray: 'var(--colors-icon-light)',
  black: 'var(--colors-icon-main)', green: 'var(--colors-icon-green)',
} as const

export interface SpinnerProps { size?: keyof typeof sizes; color?: keyof typeof colors }

export function Spinner({ size = 'm', color = 'blue' }: SpinnerProps) {
  const px = sizes[size]
  const w = Math.max(2, Math.round(px / 9))
  return <span className="kds-spinner" role="progressbar" aria-label="Загрузка"
    style={{ width: px, height: px, ['--c' as string]: colors[color], ['--w' as string]: `${w}px` }} />
}

/** Полноэкранная загрузка: оверлей transparent/white-80 + Spinner M. */
export function SpinnerModal() {
  return <div className="kds-spinner-modal"><Spinner size="m" /></div>
}
export default Spinner
