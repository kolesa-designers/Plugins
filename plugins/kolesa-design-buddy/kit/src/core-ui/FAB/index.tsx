// FAB — Figma: FAB (70dfe9eec152381e8f3cd20eb82a915a3bede6d6) в файле Button, 9 вариантов.
// 48 высотой, r40, padding 12/16 (только иконка — 12, 48×48), gap 8; colors/action/brand (hover brand-hover);
// текст 16/20 Medium text/on-brand, иконка 24; тень 0 4 12 rgba(0,0,0,.16).
import type { ReactNode } from 'react'
import { Icon } from '../Icon'
import './styles.css'

export interface FABProps { label?: string; icon?: string | ReactNode; onClick?: () => void }

export function FAB({ label, icon, onClick }: FABProps) {
  const ic = typeof icon === 'string' ? <Icon name={icon} size={24} color="var(--colors-text-on-brand)" /> : icon
  return (
    <button type="button" className={`kds-fab${label ? '' : ' kds-fab--icon'}`} onClick={onClick}>
      {ic}{label ? <span>{label}</span> : null}
    </button>
  )
}
export default FAB
