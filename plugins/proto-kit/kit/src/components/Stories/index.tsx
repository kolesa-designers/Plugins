// Stories — мастер Stories (yE4EiufbqgTaUYC7ZSqNt7).
// StoriesItem — Figma: Assets/StoriesItem (28fb8e53e4b08c6a8fd102536aac910724641aa1): 90×90, p3, r18;
//   State New — кольцо active/primary, Viewed — без кольца, Skeleton — загрузка. Внутри 84×84 r16: картинка + подпись 10/12 SemiBold.
// StoriesGroup — Figma: StoriesGroup (d4063efb3b723e0a47a17e1d218956b4a9acf449): горизонтальная лента, gap 6, отступы 16.
// Полноэкранный просмотр .Stories (служебный, с точкой «.») в кит не входит — в прототипе собирается экраном.
import { Image } from '../Image'
import './styles.css'

export interface StoriesItemProps {
  label?: string
  image?: string
  state?: 'new' | 'viewed' | 'skeleton'
  onClick?: () => void
}

export function StoriesItem({ label, image, state = 'new', onClick }: StoriesItemProps) {
  if (state === 'skeleton') return <div className="kds-story kds-story--skeleton"><div className="kds-story__content kds-skeleton" /></div>
  return (
    <button type="button" className={`kds-story kds-story--${state}`} onClick={onClick}>
      <div className="kds-story__content">
        <Image src={image} width={84} height={84} radius={16} />
        {label ? <span className="kds-story__label">{label}</span> : null}
      </div>
    </button>
  )
}

export interface StoriesGroupProps {
  items: StoriesItemProps[]
}

export function StoriesGroup({ items }: StoriesGroupProps) {
  return (
    <div className="kds-stories">
      {items.map((it, i) => <StoriesItem key={i} {...it} />)}
    </div>
  )
}
export default StoriesGroup
