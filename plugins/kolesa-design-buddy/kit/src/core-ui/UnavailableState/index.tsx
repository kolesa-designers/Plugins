// UnavailableState — Figma: UnavailableState (62ca0d2631af2e78e26ce8e44f436e95e63a7412), Variant No internet | Something wrong | Not found | Blocked.
// Ошибка загрузки БЛОКА: иллюстрация 186×144, Title 20/24 Bold, Description 14/18, кнопка M сразу под текстом.
// Ошибка ВСЕЙ страницы — UnavailablePage (c2838b9f…): тот же блок без кнопки по центру + единственная кнопка в ButtonBar внизу.
import type { ReactNode } from 'react'
import { Button } from '../Button'
import { Illustration } from '../ResultState/Illustration'
import '../EmptyState/styles.css'

export type UnavailableVariant = 'no-internet' | 'something-wrong' | 'not-found' | 'blocked'

/** Тексты по умолчанию — из мастера; подпись кнопки — из спеки. */
export const unavailableTexts: Record<UnavailableVariant, { title: string; description: string; action: string }> = {
  'no-internet': { title: 'Нет интернета', description: 'Проверьте подключение\nи обновите страницу', action: 'Попробовать ещё раз' },
  'something-wrong': { title: 'Что-то пошло не так', description: 'Попробуйте обновить страницу', action: 'Перезагрузить' },
  'not-found': { title: 'Страница не найдена', description: 'Ссылка устарела или страницу удалили', action: 'Вернуться назад' },
  blocked: { title: 'Страница закрыта', description: 'Возможно, она доступна не всем пользователям', action: 'Вернуться назад' },
}

export interface UnavailableStateProps {
  variant?: UnavailableVariant
  title?: string
  description?: string | false
  /** подпись кнопки; false — без кнопки (обязательно для ошибки всей страницы) */
  action?: string | false
  onAction?: () => void
  illustration?: string | ReactNode
}

export function UnavailableState({ variant = 'something-wrong', title, description, action, onAction, illustration }: UnavailableStateProps) {
  const t = unavailableTexts[variant]
  const desc = description === false ? null : description ?? t.description
  const act = action === false ? null : action ?? t.action
  return (
    <div className="kds-state">
      <Illustration kind={variant} w={186} h={144} custom={illustration} />
      <div className="kds-state__content">
        <div className="kds-state__title">{title ?? t.title}</div>
        {desc ? <div className="kds-state__desc">{desc}</div> : null}
      </div>
      {act ? <Button label={act} size="m" fill onClick={onAction} /> : null}
    </div>
  )
}
export default UnavailableState
