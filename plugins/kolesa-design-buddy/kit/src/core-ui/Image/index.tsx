// Image — Figma: Image (e66ecb4b5aae989c4fdc0e295d4a468ccd4e8289), State Default | Loading | Empty.
// Размер задаёт родитель (в ДС — без фиксированного размера, fill/fit). Loading — SkeletonImage r12 (переливающийся
// градиент), Empty — фон colors/back/base + иконка Photo/image-fill-500 (icon/light) по центру.
import type { CSSProperties } from 'react'
import './styles.css'

export interface ImageProps {
  src?: string
  alt?: string
  state?: 'default' | 'loading' | 'empty'
  fit?: 'fill' | 'fit'
  width?: number | string
  height?: number | string
  aspectRatio?: string
  radius?: number
}

export function Image({ src, alt = '', state, fit = 'fill', width = '100%', height, aspectRatio, radius = 0 }: ImageProps) {
  const st = state ?? (src ? 'default' : 'empty')
  const css: CSSProperties = { width, height, aspectRatio, borderRadius: st === 'loading' ? Math.max(radius, 12) : radius }
  if (st === 'loading') return <div className="kds-img kds-img--loading" style={css} />
  if (st === 'empty') return (
    <div className="kds-img kds-img--empty" style={css}>
      <svg width="24" height="24" viewBox="0 0 24 24"><path fill="var(--colors-icon-light)" fillRule="evenodd" d="M5 4h14a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3Zm2.5 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM4 17.5 9 12l3 3 3-3.5 5 6V7a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10.5Z" /></svg>
    </div>
  )
  return <img className="kds-img" src={src} alt={alt} style={{ ...css, objectFit: fit === 'fill' ? 'cover' : 'contain' }} />
}
export default Image
