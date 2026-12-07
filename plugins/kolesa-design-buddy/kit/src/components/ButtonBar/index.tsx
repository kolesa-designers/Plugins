// ButtonBar — Figma: ButtonBar (bff5cbaac66609cbc7e521eb3c03cafeaf5ed902), 16 вариантов.
// В мастере уже переименован в ButtonGroup (+Reversed-раскладки, третья кнопка) — здесь
// поддержаны и они (reversed, третий элемент), чтобы не переделывать после публикации.
import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from 'react'
import type { ButtonProps } from '../Button'
import './styles.css'

export interface ButtonBarProps {
  /** 1–3 <Button/>; size и ширину задаёт бар */
  children: ReactNode
  layout?: 'vertical' | 'horizontal'
  /** ButtonGroup: основная кнопка снизу (vertical) или справа (horizontal) */
  reversed?: boolean
  size?: 'l' | 'm' | 's' | 'xs'
  /** hasPadding=on: отступы 16 и фон back/layer3 */
  padded?: boolean
  divider?: boolean
  /** закрепить внизу экрана */
  sticky?: boolean
}

export function ButtonBar({ children, layout = 'vertical', reversed = false, size = 'l', padded = true, divider = false, sticky = false }: ButtonBarProps) {
  const items = Children.toArray(children).filter(isValidElement) as ReactElement<ButtonProps>[]
  const buttons = items.map((el, i) => cloneElement(el, { key: i, size, fill: el.props.label ? true : el.props.fill }))
  const cls = [
    'kds-bbar', `kds-bbar--${layout}`, reversed ? 'kds-bbar--reversed' : '',
    padded ? 'kds-bbar--padded' : '', divider ? 'kds-bbar--divider' : '', sticky ? 'kds-bbar--sticky' : '',
  ].filter(Boolean).join(' ')
  if (layout === 'vertical' && buttons.length === 3) {
    return <div className={cls}>{buttons[0]}<div className="kds-bbar__row">{buttons[1]}{buttons[2]}</div></div>
  }
  return <div className={cls}>{buttons}</div>
}
export default ButtonBar
