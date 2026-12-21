// Rating — Figma: Rating (a6910f6a2cee347dedebd07fd3fccdd20b5b237c), 10 вариантов (Krisha / web).
// variant full: значение + 5 звёзд (12px, жёлтые, дробная — половинка) + текст (кол-во отзывов).
//   Size S — в строку, значение 12/16 Medium; Size M — крупное значение 34/44, справа звёзды и текст столбиком.
// variant compact: одна звезда + значение + текст. S: звезда 12, 12/16 · M: звезда 16, 12/16 · L: звезда 16, 14/18.
// isLink — текст цветом ссылки (colors/link/main), иначе text/secondary.
import './styles.css'

const STAR = 'M12 2.5l2.9 6 6.6.8-4.9 4.6 1.2 6.6L12 17.3l-5.8 3.2 1.2-6.6L2.5 9.3l6.6-.8L12 2.5Z'

function Star({ size, fill }: { size: number; fill: number }) {
  const id = `st${Math.round(fill * 100)}`
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" style={{ flex: 'none', display: 'block' }}>
      <defs><linearGradient id={id}><stop offset={fill} stopColor="var(--colors-icon-yellow)" /><stop offset={fill} stopColor="var(--colors-element-fill-dark)" /></linearGradient></defs>
      <path d={STAR} fill={`url(#${id})`} />
    </svg>
  )
}

export interface RatingProps {
  value: number | string
  text?: string
  variant?: 'full' | 'compact'
  size?: 's' | 'm' | 'l'
  isLink?: boolean
  onClick?: () => void
}

export function Rating({ value, text, variant = 'compact', size = 's', isLink = false, onClick }: RatingProps) {
  const num = typeof value === 'number' ? value : parseFloat(String(value).replace(',', '.'))
  const shown = typeof value === 'number' ? value.toFixed(1) : value
  const txt = text ? <span className={`kds-rating__text${isLink ? ' kds-rating__text--link' : ''}`} onClick={onClick}>{text}</span> : null
  if (variant === 'compact') {
    const star = size === 's' ? 12 : 16
    return (
      <span className={`kds-rating kds-rating--compact kds-rating--${size}`}>
        <span className="kds-rating__sv"><Star size={star} fill={1} /><span className="kds-rating__value">{shown}</span></span>{txt}
      </span>
    )
  }
  const stars = <span className="kds-rating__stars">{[0, 1, 2, 3, 4].map((i) => <Star key={i} size={12} fill={Math.max(0, Math.min(1, num - i))} />)}</span>
  if (size === 'm') {
    return (
      <span className="kds-rating kds-rating--full-m">
        <span className="kds-rating__big">{shown}</span>
        <span className="kds-rating__col">{stars}{txt}</span>
      </span>
    )
  }
  return <span className="kds-rating kds-rating--full-s"><span className="kds-rating__sv"><span className="kds-rating__value">{shown}</span>{stars}</span>{txt}</span>
}
export default Rating
