// Общие детали шаблонов экранов (Templates 2.0). Не компонент ДС — служебные обёртки.
import type { CSSProperties, ReactNode } from 'react'

/** Кадр экрана: ширина — вся доступная (в Templates — 360 px), высота — не меньше видимой области .device. Контент прокручивается между шапкой и низом. */
export function ScreenFrame({ top, bottom, children, background, className = '', style }: {
  top?: ReactNode; bottom?: ReactNode; children: ReactNode; background?: string; className?: string; style?: CSSProperties
}) {
  return (
    <div className={`tpl-screen ${className}`} style={{ background, ...style }}>
      {top && <div className="tpl-screen__top">{top}</div>}
      <div className="tpl-screen__body">{children}</div>
      {bottom && <div className="tpl-screen__bottom">{bottom}</div>}
    </div>
  )
}

/** Картинка или нейтральная заглушка того же размера (фото объявлений в Templates — заглушки). */
export function Photo({ src, width, height, radius = 0, className = '', style }: {
  src?: string; width?: number | string; height: number | string; radius?: number; className?: string; style?: CSSProperties
}) {
  const s: CSSProperties = { width: width ?? '100%', height, borderRadius: radius, flex: 'none', ...style }
  return src
    ? <img className={`tpl-photo ${className}`} src={src} alt="" style={{ ...s, objectFit: 'cover' }} />
    : <span className={`tpl-photo tpl-photo--ph ${className}`} style={s} aria-hidden>
        <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor"><path d="M5 18h14l-4.5-6-3.5 4.5-2.5-3L5 18Zm-1 3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H4Z" /></svg>
      </span>
}

/** Иллюстрация, вписанная в слот без обрезки (категории, баннеры). */
export const Ill = ({ src, fit = 'contain' }: { src: string; fit?: 'contain' | 'cover' }) =>
  <img src={src} alt="" style={{ width: '100%', height: '100%', objectFit: fit, display: 'block' }} />

/** Статус-бар Android из шаблонов новой ДС (StatusBar, System=Android, 32 px). */
export function AndroidStatusBar({ time = '9:30', dark = false }: { time?: string; dark?: boolean }) {
  const c = dark ? '#fff' : '#1f1f1f'
  return (
    <div className="tpl-statusbar" style={{ color: c }}>
      <span>{time}</span>
      <span className="tpl-statusbar__icons" aria-hidden>
        <svg width="17" height="17" viewBox="0 0 17 17" fill="currentColor"><path d="M8.5 15 0 5.3A12.6 12.6 0 0 1 8.5 2C11.7 2 14.7 3.2 17 5.3L8.5 15Z" /></svg>
        <svg width="17" height="17" viewBox="0 0 17 17" fill="currentColor"><path d="M16 1v15H1L16 1Z" /></svg>
        <svg width="8" height="15" viewBox="0 0 8 15" fill="currentColor"><path d="M2 0h4v1.5h2V15H0V1.5h2V0Z" /></svg>
      </span>
    </div>
  )
}
