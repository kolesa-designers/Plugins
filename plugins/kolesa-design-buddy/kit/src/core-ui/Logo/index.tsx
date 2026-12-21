// Logo — Figma: Logo (b6f909e063a95fa32e59141b3a6cc6e642afeb36), Product kolesa.kz | krisha.kz | avtoelon.uz.
// Векторы сняты экспортом из мастера (svgs.ts). 143×18, цвет #242933 (на тёмном — передай color="#fff").
import { logos } from './svgs'

export interface LogoProps {
  product?: keyof typeof logos
  /** высота; ширина — по пропорции */
  height?: number
  color?: string
}

export function Logo({ product = 'kolesa.kz', height = 18, color = 'var(--colors-text-main)' }: LogoProps) {
  const l = logos[product]
  const [, , w, h] = l.viewBox.split(' ').map(Number)
  return (
    <svg role="img" aria-label={product} width={(w / h) * height} height={height} viewBox={l.viewBox} fill="none"
      style={{ color, display: 'block', flex: 'none' }} dangerouslySetInnerHTML={{ __html: l.body }} />
  )
}
export default Logo
