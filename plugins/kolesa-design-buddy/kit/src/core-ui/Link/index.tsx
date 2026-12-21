// Link — Figma: Link (9376b87a30ecdffa12dc6aba7a3e2bb62e0d1fc3), 9 вариантов.
// Size S 12/16 (иконки 16) · M 14/20 (иконки 16) · L 16/20 (иконки 24); gap 4.
// Цвет colors/link/main, hover — main-hover, pressed — main-pressed. Без подчёркивания.
import type { ReactNode } from 'react'
import { Icon } from '../Icon'
import './styles.css'

export interface LinkProps {
  text: string
  size?: 's' | 'm' | 'l'
  iconLeft?: string | ReactNode
  iconRight?: string | ReactNode
  href?: string
  onClick?: () => void
}

export function Link({ text, size = 'm', iconLeft, iconRight, href, onClick }: LinkProps) {
  const is = size === 'l' ? 24 : 16
  const ic = (i?: string | ReactNode) => (typeof i === 'string' ? <Icon name={i} size={is} color="currentColor" /> : i)
  const content = (<>{ic(iconLeft)}<span>{text}</span>{ic(iconRight)}</>)
  return href
    ? <a className={`kds-link kds-link--${size}`} href={href} onClick={onClick}>{content}</a>
    : <button type="button" className={`kds-link kds-link--${size}`} onClick={onClick}>{content}</button>
}
export default Link
