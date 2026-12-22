// Шаблон «Галерея» — Templates 2.0 (y6jS12lk7TKj4gNIn0HyFx), набор 4162:13094 (id каталога gallery/galereya).
// Состояние → orientation (vertical/horizontal), boolean «Скрыть интерфейс» → hideUi, «Backdrop» → backdrop (калькулятор автокредита).
// Фото в макете — живая фотография, здесь заглушка (проп photo).
import { useState } from 'react'
import * as Steppe from '../../steppe'
import { Photo } from '../shared'
import '../shared.css'
import '../Ad/styles.css'
import './styles.css'

export interface GalleryProps {
  orientation?: 'vertical' | 'horizontal'
  /** Скрыть интерфейс (шапку и бэкдроп) — тап по фото */
  hideUi?: boolean
  /** Бэкдроп с калькулятором автокредита (только вертикальная) */
  backdrop?: boolean
  photo?: string
  index?: number
  total?: number
  price?: string
  monthly?: string
  onClose?: () => void
  onSettings?: () => void
  onShare?: () => void
  onCredit?: () => void
}

/** Шаблон полноэкранной галереи объявления (Steppe). */
export function Gallery({ orientation = 'vertical', hideUi = false, backdrop = true, photo, index = 1, total = 15,
  price = '10 500 000 ₸', monthly = '290 017 ₸', onClose, onSettings, onShare, onCredit }: GalleryProps) {
  const [term, setTerm] = useState('60')
  const horizontal = orientation === 'horizontal'
  const bar = !hideUi && (
    <div className="tpl-gal__bar">
      <button aria-label="Закрыть" onClick={onClose}><Steppe.Icon name="close" size={20} /></button>
      <span className="tpl-gal__count">{index} из {total}</span>
      <button aria-label="Настройки" onClick={onSettings}><Steppe.Icon name="settings" size={24} /></button>
      <button aria-label="Поделиться" onClick={onShare}><Steppe.Icon name="share-android" size={24} /></button>
    </div>
  )
  return (
    <div className={`st tpl-gal${horizontal ? ' tpl-gal--h' : ''}`}>
      {!horizontal && <Steppe.StatusBar mode="dark" />}
      {bar}
      <div className="tpl-gal__stage">
        <Photo src={photo} width={horizontal ? 480 : '100%'} height={horizontal ? 360 : 'auto'} style={horizontal ? undefined : { aspectRatio: '4 / 3' }} />
      </div>
      {!horizontal && backdrop && !hideUi && (
        <div className="tpl-gal__sheet">
          <span className="tpl-gal__grip" />
          <div className="tpl-ad__plate"><span>Ежемесячный платёж</span><Steppe.Label label={monthly} type="alt-accent" /></div>
          <Steppe.Input label="Стоимость авто" defaultValue={price} />
          <Steppe.Input label="Первоначальный взнос" defaultValue="1 050 000 ₸" />
          <div className="tpl-ad__term">
            <span>Срок кредита, месяцев</span>
            <Steppe.SegmentedControl segments={['12', '24', '36', '48', '60']} value={term} onChange={setTerm} />
          </div>
          <Steppe.Button label="Рассчитать Кредит" icon="kaspi" color="red-kaspi" fill onClick={onCredit} />
        </div>
      )}
    </div>
  )
}
export * from './blocks'
