// PaidIconsGroup — Figma: PaidIconsGroup (6e933b117824e69e86f0bf483444bebf60aa8df0), Size M (24, нахлёст 10) | S (16, нахлёст 6).
// До 10 слотов — иконки платных услуг (Core Icons, Pay/round-*-crop-painted). Порядок и цвета — как в мастере.
// Глифы внутри кружков упрощены (в ДС — отдельные иконки), цвета кружков точные.
export type PaidService = 'crystal' | 'crown' | 'fire' | 'top' | 'rocket' | 'extend' | 'brush' | 'cup' | 'dollar' | 'tenge'

const meta: Record<PaidService, { color: string; glyph: string }> = {
  crystal: { color: '#1a7beb', glyph: 'M8 9l2-3h4l2 3-4 6-4-6Z' },
  crown: { color: '#fc2e2b', glyph: 'M7 15l-1-7 3 2 3-4 3 4 3-2-1 7H7Z' },
  fire: { color: '#fc2e2b', glyph: 'M12 6c2 2.5 4 4 4 6.5a4 4 0 0 1-8 0c0-1.5.8-2.6 1.6-3.4.2 1.2.8 2 1.4 2.2C11 9.7 11.4 7.8 12 6Z' },
  top: { color: '#ff6e00', glyph: 'M12 6l4 5h-2.5v5h-3v-5H8l4-5Z' },
  rocket: { color: '#ff6e00', glyph: 'M14.8 6.5c.9 0 1.7.1 1.7.1s.1 3.5-2.4 6l-.6.5.3 2.4-2 1.5-.7-2-2.1-2.1-2-.7 1.5-2 2.4.3.5-.6c1.5-1.5 2.4-1.4 3.4-1.4Z' },
  extend: { color: '#1a7beb', glyph: 'M12 7a5 5 0 1 0 5 5h-2a3 3 0 1 1-3-3v2l3-3-3-3v2Z' },
  brush: { color: '#19b526', glyph: 'M16 6l2 2-5 5-2-2 5-5ZM10 12l2 2c-.5 2-2 3-4 3 .5-1 0-2.3 2-5Z' },
  cup: { color: '#fc2e2b', glyph: 'M8 7h8v2a4 4 0 0 1-3 3.9V15h2v1.5H9V15h2v-2.1A4 4 0 0 1 8 9V7Z' },
  dollar: { color: '#19b526', glyph: 'M11.2 6h1.6v1.3c1.4.2 2.4 1 2.5 2.4h-1.7c-.1-.6-.6-1-1.6-1-.9 0-1.4.4-1.4.9 0 .6.6.8 1.8 1.1 1.7.4 3.1.9 3.1 2.6 0 1.4-1 2.3-2.7 2.5V17h-1.6v-1.2c-1.6-.2-2.7-1.1-2.8-2.6h1.7c.1.8.7 1.2 1.8 1.2 1 0 1.6-.4 1.6-1 0-.7-.6-.9-1.9-1.2-1.6-.4-2.9-.9-2.9-2.5 0-1.3 1-2.2 2.5-2.4V6Z' },
  tenge: { color: '#19b526', glyph: 'M8 7h8v1.6H8V7Zm0 2.8h8v1.6h-3.2V17h-1.6v-5.6H8V9.8Z' },
}

export const PAID_SERVICES = Object.keys(meta) as PaidService[]

export interface PaidIconsGroupProps { items?: PaidService[]; size?: 's' | 'm' }

export function PaidIconsGroup({ items = PAID_SERVICES, size = 'm' }: PaidIconsGroupProps) {
  const px = size === 'm' ? 24 : 16
  const overlap = size === 'm' ? 10 : 6
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center' }}>
      {items.slice(0, 10).map((it, i) => (
        <svg key={i} width={px} height={px} viewBox="0 0 24 24" style={{ marginLeft: i ? -overlap : 0, flex: 'none', display: 'block', position: 'relative', zIndex: 10 - i }}>
          <circle cx="12" cy="12" r="11" fill="#fff" />
          <circle cx="12" cy="12" r="10" fill={meta[it].color} />
          <path d={meta[it].glyph} fill="#fff" />
        </svg>
      ))}
    </span>
  )
}
export default PaidIconsGroup
