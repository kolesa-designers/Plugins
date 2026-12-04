// Шаблон «Авторизация» — Templates 2.0 (y6jS12lk7TKj4gNIn0HyFx), набор 4616:20286 (ключ 94b7a60ecf…, id каталога auth/avtorizatsiya).
// Ось Figma — шаги входа → проп step: start (Авторизация) | phone (Ввод телефона) | password-active (Активный пароль)
// | password (Ввод пароля) | forgot (Забыл пароль). Системная клавиатура из макета в ките не рисуется.
// Собран на Steppe (NavigationBar, Input, Button, ProjectLogo).
import { useState } from 'react'
import * as Steppe from '../../steppe'
import { ScreenFrame } from '../shared'
import '../shared.css'
import './styles.css'

export type AuthStep = 'start' | 'phone' | 'password-active' | 'password' | 'forgot'

export interface AuthProps {
  step?: AuthStep
  phone?: string
  password?: string
  /** Таймер повторной отправки SMS на шаге forgot */
  resendIn?: string
  onSettings?: () => void
  onBack?: () => void
  onContinue?: (phone: string) => void
  onLogin?: (phone: string, password: string) => void
  onForgot?: () => void
  onCode?: (code: string) => void
}

/** Шаблон экранов входа в кабинет Kolesa.kz (Steppe, 360 px). */
export function Auth({ step = 'start', phone: phone0, password: pass0, resendIn = '00:58', onSettings, onBack,
  onContinue, onLogin, onForgot, onCode }: AuthProps) {
  const filled = step !== 'start'
  const [phone, setPhone] = useState(phone0 ?? (filled ? '+7 700 700 70 70' : ''))
  const [pass, setPass] = useState(pass0 ?? (step === 'password' ? '••••••••' : ''))
  const [code, setCode] = useState(['', '', '', ''])

  if (step === 'forgot') {
    const top = <Steppe.NavigationBar title="Подтверждение номера" navigation="back" onNavigation={onBack} />
    return (
      <ScreenFrame className="st tpl-auth" top={top}>
        <div className="tpl-auth__sms">
          <Steppe.Icon name="phone" size={48} color="var(--st-accent-default)" />
          <p>На ваш номер {phone}<br />отправлено SMS с кодом<br />Введите его в поле ниже</p>
          <div className="tpl-auth__code">
            {code.map((c, i) => (
              <input key={i} value={c} inputMode="numeric" maxLength={1} aria-label={`Цифра ${i + 1}`}
                onChange={(e) => { const n = [...code]; n[i] = e.target.value.slice(-1); setCode(n); if (n.every(Boolean)) onCode?.(n.join('')) }} />
            ))}
          </div>
          <span className="tpl-auth__resend">Отправить повторно через {resendIn}</span>
        </div>
      </ScreenFrame>
    )
  }

  const top = <Steppe.NavigationBar title="Мой кабинет" navigation="none" right={[{ icon: "settings", label: "Настройки", onClick: onSettings }]} />
  const withPass = step === 'password' || step === 'password-active'
  return (
    <ScreenFrame className="st tpl-auth" top={top}>
      <div className="tpl-auth__body">
        <div className="tpl-auth__logo"><Steppe.ProjectLogo project="kolesa" height={24} /></div>
        <Steppe.Input placeholder="Введите номер телефона" value={phone} onChange={setPhone} inputMode="tel" />
        {withPass && <Steppe.Input placeholder="Введите пароль" value={pass} onChange={setPass} />}
        {withPass ? (
          <>
            <Steppe.Button label="Войти" size="m" fill disabled={!pass} onClick={() => onLogin?.(phone, pass)} />
            <button type="button" className="tpl-auth__link" onClick={onForgot}>Забыл пароль?</button>
          </>
        ) : (
          <Steppe.Button label="Продолжить" size="m" fill disabled={!phone} onClick={() => onContinue?.(phone)} />
        )}
      </div>
      <p className="tpl-auth__terms">
        Продолжая авторизацию, вы соглашаетесь <a href="#">пользовательским соглашением</a> и <a href="#">политикой конфиденциальности</a>
      </p>
    </ScreenFrame>
  )
}
export * from './blocks'
