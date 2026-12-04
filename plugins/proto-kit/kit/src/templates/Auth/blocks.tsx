// Саб-компоненты «Авторизации» из «🏛 Templates 2.0»: поля входа, поле кода, смена пароля, клавиатура с ошибкой. Steppe.
import { useState } from 'react'
import * as Steppe from '../../steppe'
import './styles.css'

const Eye = ({ open }: { open?: boolean }) => <Steppe.Icon name={open ? 'eye' : 'eye-off'} size={20} color="var(--st-fg-muted)" />
function Field({ placeholder, value, focus, error, hint, password, clear }: { placeholder: string; value?: string; focus?: boolean; error?: string; hint?: string; password?: boolean; clear?: boolean }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="tpl-authb__fieldwrap">
      <label className={`tpl-authb__field${focus ? ' is-focus' : ''}${error ? ' is-error' : ''}`}>
        <input placeholder={placeholder} defaultValue={value} type={password && !open ? 'password' : 'text'} />
        {password && <button type="button" aria-label="Показать пароль" onClick={() => setOpen(!open)}><Eye open={open} /></button>}
        {clear && value && <Steppe.Icon name="close" size={18} color="var(--st-fg-muted)" />}
      </label>
      {error && <span className="tpl-authb__err">{error}</span>}
      {hint && <span className="tpl-authb__hint"><Steppe.Icon name="info" size={20} color="var(--st-fg-muted)" />{hint}</span>}
    </div>
  )
}

export type AuthInputState = 'empty' | 'focus' | 'typing' | 'password' | 'password-filled'
/** Input Container — телефон (+пароль) и кнопка: Пустой | Активный | Ввод | Пароль пустой (Variant4) | Пароль введён (Variant5) */
export function AuthInputContainer({ state = 'empty', phone = '87070000000', onSubmit, onForgot }: { state?: AuthInputState; phone?: string; onSubmit?: () => void; onForgot?: () => void }) {
  const pass = state === 'password' || state === 'password-filled'
  return (
    <div className="st tpl-authb">
      <Field placeholder="Введите номер телефона" value={state === 'empty' || state === 'focus' ? undefined : phone} focus={state === 'focus' || state === 'typing'} clear={state === 'typing'} />
      {pass && <Field placeholder="Введите пароль" value={state === 'password-filled' ? 'password123456789' : undefined} focus password />}
      <Steppe.Button label={pass ? 'Войти' : 'Продолжить'} size="m" fill disabled={state !== 'password-filled'} onClick={onSubmit} />
      {pass && <button type="button" className="tpl-auth__link" onClick={onForgot}>Забыл пароль?</button>}
    </div>
  )
}

export type AuthCodeState = 'empty' | 'typing' | 'resend' | 'new-password'
/** Поле кода — SMS-код: Пусто | Ввод (1234) | Отправить повторно | Ввод нового пароля */
export function AuthCodeField({ state = 'empty', phone = '+7 700 700 7070', resendIn = '00:58', onResend }: { state?: AuthCodeState; phone?: string; resendIn?: string; onResend?: () => void }) {
  if (state === 'new-password') return <AuthPasswordChange />
  const digits = state === 'typing' ? ['1', '2', '3', '4'] : ['', '', '', '']
  return (
    <div className="st tpl-authb tpl-authb__sms">
      <div className="tpl-authb__smshead"><span className="tpl-authb__ring"><Steppe.Icon name="phone" size={24} color="var(--st-accent-default)" /></span><p>На ваш номер <b>{phone}</b><br />отправлено SMS с кодом<br />Введите его в поле ниже</p></div>
      <div className="tpl-authb__digits">{digits.map((d, i) => <span key={i} className={d ? 'is-filled' : ''}>{d}</span>)}</div>
      {state === 'resend' ? <button type="button" className="tpl-auth__link" onClick={onResend}>Отправить код повторно</button>
        : <span className="tpl-authb__resend">Отправить повторно через <b>{resendIn}</b></span>}
    </div>
  )
}

export type AuthPasswordState = 'empty' | 'errors' | 'weak' | 'strong'
/** Смена пароля — новый пароль с индикатором надёжности: Пустой | Ошибки | Надёжность низкая | Надёжность высокая */
export function AuthPasswordChange({ state = 'empty', onSave }: { state?: AuthPasswordState; onSave?: () => void }) {
  const filled = state !== 'empty'
  const level = state === 'weak' ? 1 : state === 'strong' ? 3 : 0
  return (
    <div className="st tpl-authb">
      <p className="tpl-authb__rule">В пароле должно быть не менее 6 символов, латинские буквы и цифры</p>
      <Field placeholder="Новый пароль" password value={state === 'errors' ? '••' : filled ? 'password123456789' : undefined} error={state === 'errors' ? 'Пароль слишком короткий' : undefined} />
      <div className="tpl-authb__strength">
        <span>Надёжность пароля{level === 1 ? ': низкая' : level === 3 ? ': высокая' : ''}</span>
        <div className={`tpl-authb__bars tpl-authb__bars--${level}`}><i /><i /><i /></div>
      </div>
      {state === 'weak' && <span className="tpl-authb__hint"><Steppe.Icon name="info" size={20} color="var(--st-fg-muted)" />Добавьте еще цифр, заглавных и прописных букв — это усилит пароль</span>}
      <Field placeholder="Повторите пароль" password value={state === 'errors' ? '11' : filled ? 'password123456789' : undefined} error={state === 'errors' ? 'Пароли не совпадают' : undefined} />
      <Steppe.Button label="Сохранить" size="m" fill disabled={!filled} onClick={onSave} />
    </div>
  )
}

const rows = [['й', 'ц', 'у', 'к', 'е', 'н', 'г', 'ш', 'щ', 'з', 'х'], ['ф', 'ы', 'в', 'а', 'п', 'р', 'о', 'л', 'д', 'ж', 'э'], ['⇧', 'я', 'ч', 'с', 'м', 'и', 'т', 'ь', 'б', 'ю', '⌫']]
/** Ввод номера / Ввод пароля / Ввод кода — системная клавиатура; error — снекбар над ней («Разрешены только казахстанские номера» и т. п.) */
export function AuthKeyboard({ error, message = 'Разрешены только казахстанские номера' }: { error?: boolean; message?: string }) {
  return (
    <div className="st tpl-authb__kbdwrap">
      {error && <div className="tpl-authb__snack"><Steppe.Icon name="info-fill" size={24} color="#f04438" /><span>{message}</span></div>}
      <div className="tpl-authb__kbd">
        {rows.map((r, i) => <div key={i}>{r.map((k) => <span key={k}>{k.toUpperCase()}</span>)}</div>)}
        <div className="tpl-authb__kbdlast"><span>?123</span><span>,</span><span className="tpl-authb__space">Русский</span><span>.</span><Steppe.Icon name="search" size={20} color="var(--st-accent-default)" /></div>
      </div>
    </div>
  )
}
