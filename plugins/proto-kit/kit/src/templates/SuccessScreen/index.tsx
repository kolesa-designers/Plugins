// Шаблон «Экран успеха» — Templates 2.0 (y6jS12lk7TKj4gNIn0HyFx), компонент 719:5364 (id каталога result/ekran-uspekha).
// Boolean «Кнопки» → проп buttons. Заголовок и описание в макете — плейсхолдеры, задаются пропами.
import * as Steppe from '../../steppe'
import { ScreenFrame } from '../shared'
import '../shared.css'
import '../ErrorScreen/styles.css'
import check from '../assets/success-check.png'

export interface SuccessScreenProps {
  title?: string
  text?: string
  /** Кнопки внизу (boolean «Кнопки»): основная и второстепенная */
  buttons?: boolean
  primary?: string
  secondary?: string
  onClose?: () => void
  onPrimary?: () => void
  onSecondary?: () => void
}

/** Шаблон экрана успешного действия (Steppe, 360 px). */
export function SuccessScreen({ title = 'Заголовок', text = 'Описание, которое поддерживает смысл заголовка', buttons = false,
  primary = 'Продолжить', secondary = 'На главную', onClose, onPrimary, onSecondary }: SuccessScreenProps) {
  const bottom = buttons ? (
    <div className="tpl-err__btn tpl-success__btns">
      <Steppe.Button label={primary} size="l" fill onClick={onPrimary} />
      <Steppe.Button label={secondary} size="l" priority="secondary-outline" fill onClick={onSecondary} />
    </div>
  ) : undefined
  return (
    <ScreenFrame className="st tpl-err" top={<Steppe.NavigationBar title="" navigation="close-right" separator={false} onNavigation={onClose} />} bottom={bottom}>
      <div className="tpl-err__body">
        <img src={check} alt="" width={108} height={108} />
        <h2>{title}</h2>
        <p>{text}</p>
      </div>
    </ScreenFrame>
  )
}
