// Шаблон «Настройки кабинета» — Templates 2.0 (y6jS12lk7TKj4gNIn0HyFx), компонент 107:156857
// (ключ 748e059499…, id каталога settings/nastroyki-kabineta). Собран на Steppe (NavigationBar, TableCell, BottomAppBar).
import { useState } from 'react'
import * as Steppe from '../../steppe'
import { ScreenFrame } from '../shared'
import '../shared.css'
import './styles.css'

export interface CabinetSettingsProps {
  name?: string
  phone?: string
  language?: string
  /** Уведомления: операции с объявлениями, автокредит, низкий баланс */
  notifications?: { ads?: boolean; credit?: boolean; balance?: boolean }
  lowBalance?: string
  onBack?: () => void
  onItem?: (item: string) => void
  onTab?: (tab: 'main' | 'favorites' | 'messages' | 'profile') => void
}

/** Шаблон экрана «Настройки кабинета» Kolesa.kz (Steppe, 360 px). */
export function CabinetSettings({ name = 'Пользователь', phone = '+7 708 285 ** **', language = 'Русский',
  notifications = { ads: true, credit: true, balance: true }, lowBalance = 'на счёте меньше 500 единиц', onBack, onItem, onTab }: CabinetSettingsProps) {
  const [n, setN] = useState({ ads: true, credit: true, balance: true, ...notifications })
  const sub = (v: boolean) => v ? 'Уведомления включены' : 'Уведомления выключены'
  const go = (k: string) => () => onItem?.(k)
  const toggle = (k: keyof typeof n) => () => setN({ ...n, [k]: !n[k] })
  return (
    <ScreenFrame className="st tpl-settings" top={<Steppe.NavigationBar title="Настройки кабинета" onNavigation={onBack} />}
      bottom={<Steppe.BottomAppBar selected="profile" onSelect={onTab} />}>
      <section className="tpl-settings__group">
        <h3 className="tpl-settings__h">Личные данные</h3>
        <Steppe.TableCell title="Имя" right="action" rightText={name} onClick={go('name')} />
        <Steppe.TableCell title="Телефон для входа" right="action" rightText={phone} onClick={go('phone')} />
        <Steppe.TableCell title="Контактные номера" right="arrow" onClick={go('contacts')} />
        <Steppe.TableCell title="Изменить пароль" right="arrow" bottomSeparator={false} onClick={go('password')} />
      </section>
      <section className="tpl-settings__group">
        <h3 className="tpl-settings__h">Настройки приложения</h3>
        <Steppe.TableCell title="Язык" right="action" rightText={language} onClick={go('language')} />
        <Steppe.TableCell title="История платежей" right="arrow" onClick={go('payments')} />
        <Steppe.TableCell title="О приложении" right="arrow" onClick={go('about')} />
        <Steppe.TableCell title="Kolesa Гид" right="arrow" bottomSeparator={false} onClick={go('guide')} />
      </section>
      <section className="tpl-settings__group">
        <h3 className="tpl-settings__h">Push-уведомления</h3>
        <Steppe.TableCell title="Операции с объявлениями" subtitle={sub(n.ads)} size="l" right="toggle" checked={n.ads} onClick={toggle('ads')} />
        <Steppe.TableCell title="Автокредит" subtitle={sub(n.credit)} size="l" right="toggle" checked={n.credit} onClick={toggle('credit')} />
        <Steppe.TableCell title="Низкий баланс" subtitle={sub(n.balance)} size="l" right="toggle" checked={n.balance} onClick={toggle('balance')} />
        <Steppe.TableCell title="Когда напомнить?" subtitle={lowBalance} size="l" right="arrow" onClick={go('balance-threshold')} />
        <Steppe.TableCell title="Узнайте о нас больше" right="arrow" bottomSeparator={false} onClick={go('about-us')} />
      </section>
    </ScreenFrame>
  )
}
