// BadgePlus — Figma: BadgePlus (c11d984846ed79b95b42c07646b5f50622fd07a6) в файле Badge, 6 вариантов.
// color blue (градиент #19ACF6→#3C5CF8→#7733FF, белая надпись) | white (белый фон, надпись градиентом).
// size S 36×16 r4 · M 46×20 r6 · L 54×24 r6. Векторы — экспорт size=L из мастера, масштабируются.
import { plusSvgs } from './svgs'

export interface BadgePlusProps { color?: 'blue' | 'white'; size?: 's' | 'm' | 'l' }

const dims = { s: [36, 16], m: [46, 20], l: [54, 24] } as const

export function BadgePlus({ color = 'blue', size = 'm' }: BadgePlusProps) {
  const [w, h] = dims[size]
  const s = plusSvgs[color]
  return <svg role="img" aria-label="Plus" width={w} height={h} viewBox={s.viewBox} preserveAspectRatio="none" fill="none"
    style={{ display: 'block', flex: 'none', borderRadius: size === 's' ? 4 : 6 }} dangerouslySetInnerHTML={{ __html: s.body }} />
}
export default BadgePlus
