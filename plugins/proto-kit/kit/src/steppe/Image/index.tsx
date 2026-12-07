// Steppe Image — набор «Image» (3c7419b79a324c58fd6099bb215a44af28bd92b0), страница «Image».
// Оси: Size 32px|40px, Shape Rounded (круг) | Square | Rounded square (r4). Пустой src — плейсхолдер bg/disabled.
export interface SteppeImageProps {
  src?: string
  size?: 32 | 40
  shape?: 'rounded' | 'square' | 'rounded-square'
  alt?: string
}

export function Image({ src, size = 40, shape = 'rounded-square', alt = '' }: SteppeImageProps) {
  const radius = shape === 'rounded' ? '50%' : shape === 'rounded-square' ? 4 : 0
  const style = { width: size, height: size, borderRadius: radius, flex: 'none' as const, display: 'block', objectFit: 'cover' as const, background: 'var(--st-bg-disabled)' }
  return src ? <img className="st-image" src={src} alt={alt} style={style} /> : <span className="st-image" style={style} />
}
