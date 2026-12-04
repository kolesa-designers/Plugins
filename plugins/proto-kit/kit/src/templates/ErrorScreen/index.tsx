// Шаблон «Ошибки» (Screen) — Templates 2.0 (y6jS12lk7TKj4gNIn0HyFx), компонент 96:58397 (id каталога errors/error-screen).
// Внутри — блок «_Тип ошибки» с осью State = Нет интернета | 500 | 404 | 403 → проп type; boolean «Bottom app bar» → bottomAppBar.
// Собран на Steppe (NavigationBar, Button, BottomAppBar); иллюстрации выгружены из Figma.
import * as Steppe from '../../steppe'
import { ScreenFrame } from '../shared'
import '../shared.css'
import './styles.css'
import noInternet from '../assets/err-no-internet.png'
import err500 from '../assets/err-500.png'
import err404 from '../assets/err-404.png'
import err403 from '../assets/err-403.png'

export type ErrorType = 'no-internet' | '500' | '404' | '403'

export const errorTexts: Record<ErrorType, { image: string; title: string; text: string }> = {
  'no-internet': { image: noInternet, title: 'Нет интернета', text: 'Проверьте подключение\nи обновите страницу' },
  '500': { image: err500, title: 'Что-то пошло не так', text: 'Обновите страницу или зайдите позже' },
  '404': { image: err404, title: 'Страница не найдена', text: 'Ссылка устарела или страницу удалили' },
  '403': { image: err403, title: 'Страница закрыта', text: 'Возможно, она доступна не всем пользователям' },
}

export interface ErrorScreenProps {
  type?: ErrorType
  title?: string
  text?: string
  /** Кнопка внизу; null — без кнопки */
  button?: string | null
  /** Нижняя навигация приложения (boolean «Bottom app bar») */
  bottomAppBar?: boolean
  onClose?: () => void
  onButton?: () => void
  onTab?: (tab: 'main' | 'favorites' | 'messages' | 'profile') => void
}

/** Шаблон экрана ошибки Kolesa.kz (Steppe, 360 px): нет интернета, 500, 404, 403. */
export function ErrorScreen({ type = 'no-internet', title, text, button = 'Обновить', bottomAppBar = false, onClose, onButton, onTab }: ErrorScreenProps) {
  const e = errorTexts[type]
  const bottom = (
    <>
      {button && <div className="tpl-err__btn"><Steppe.Button label={button} size="l" fill onClick={onButton} /></div>}
      {bottomAppBar && <Steppe.BottomAppBar selected="main" onSelect={onTab} />}
    </>
  )
  return (
    <ScreenFrame className="st tpl-err" top={<Steppe.NavigationBar title="" navigation="close-right" separator={false} onNavigation={onClose} />} bottom={bottom}>
      <div className="tpl-err__body">
        <img src={e.image} alt="" width={186} />
        <h2>{title ?? e.title}</h2>
        <p>{text ?? e.text}</p>
      </div>
    </ScreenFrame>
  )
}

/** _Тип ошибки — тело экрана ошибки: иллюстрация, заголовок, текст (State Нет интернета | 500 | 404 | 403; Adaptive-space — растянуть по высоте) */
export function ErrorContent({ type = 'no-internet', title, text, adaptive }: { type?: ErrorType; title?: string; text?: string; adaptive?: boolean }) {
  const e = errorTexts[type]
  return <div className={`st tpl-err tpl-res${adaptive ? ' tpl-res--fill' : ''}`}><div className="tpl-err__body"><img src={e.image} alt="" width={186} /><h2>{title ?? e.title}</h2><p>{text ?? e.text}</p></div></div>
}
