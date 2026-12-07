// Steppe Loading — набор «Loading» (56defc91a8d134b22b84f6de21d9aa93e07002e2), страница «Progress».
// Оси: Size 2XS 16 | XS 24 | S 32 | M 44. Дуга 3/4 круга, толщина 10% диаметра, accent/default; вращается.
import './styles.css'

const px = { '2xs': 16, xs: 24, s: 32, m: 44 } as const

export interface SteppeLoadingProps { size?: keyof typeof px; color?: string }

export function Loading({ size = 'xs', color = 'var(--st-accent-default)' }: SteppeLoadingProps) {
  const d = px[size]
  return (
    <svg className="st-loading" width={d} height={d} viewBox="0 0 20 20" aria-label="Загрузка" role="progressbar">
      <path d="M10 0a10 10 0 1 1-10 10h2a8 8 0 1 0 8-8V0Z" fill={color} transform="rotate(180 10 10)" />
    </svg>
  )
}
