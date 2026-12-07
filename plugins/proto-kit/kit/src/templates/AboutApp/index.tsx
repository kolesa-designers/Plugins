// Шаблон «О приложении» — Templates 2.0 (y6jS12lk7TKj4gNIn0HyFx), компонент 107:157508
// (ключ 3605074f0c…, id каталога settings/o-prilozhenii). Собран на Steppe (NavigationBar, Button, TableCell, ProjectLogo, BottomAppBar).
import * as Steppe from '../../steppe'
import { ScreenFrame } from '../shared'
import '../shared.css'
import './styles.css'

export interface AboutAppProps {
  version?: string
  device?: string
  schedule?: string
  onBack?: () => void
  onSupport?: () => void
  onItem?: (item: string) => void
  onTab?: (tab: 'main' | 'favorites' | 'messages' | 'profile') => void
}

const items = [
  { id: 'rules', title: 'Читать правила', icon: 'reading' },
  { id: 'terms', title: 'Пользовательское соглашение', icon: 'sheet' },
  { id: 'privacy', title: 'Политика конфиденциальности', icon: 'blank-sheet' },
  { id: 'bug', title: 'Сообщить об ошибке', icon: 'envelope' },
  { id: 'rate', title: 'Оценить приложение', icon: 'star' },
  { id: 'beta', title: 'Стать beta-тестировщиком', icon: 'beta' },
]

/** Шаблон экрана «О приложении» Kolesa.kz (Steppe, 360 px). */
export function AboutApp({ version = 'Версия: 25.2.7 (1)', device = 'iPhone 12, iOS 18.3.1', schedule = 'Режим работы 9:00—20:00 в рабочие дни 9:00—17:00 в праздничные и выходные дни',
  onBack, onSupport, onItem, onTab }: AboutAppProps) {
  return (
    <ScreenFrame className="st tpl-about" top={<Steppe.NavigationBar title="О приложении" onNavigation={onBack} />}
      bottom={<Steppe.BottomAppBar selected="profile" onSelect={onTab} />}>
      <section className="tpl-about__head">
        <Steppe.ProjectLogo project="kolesa" height={24} />
        <span>{version}<br />{device}</span>
      </section>
      <section className="tpl-about__support">
        <Steppe.Button label="Написать в службу заботы" size="l" fill onClick={onSupport} />
        <p>{schedule}</p>
      </section>
      <section className="tpl-about__list">
        {items.map((it, i) => (
          <Steppe.TableCell key={it.id} title={it.title} icon={it.icon} right="arrow" bottomSeparator={i < items.length - 1} onClick={() => onItem?.(it.id)} />
        ))}
      </section>
      <section className="tpl-about__list">
        <Steppe.TableCell title="Удалить кабинет" icon="trash" bottomSeparator={false} onClick={() => onItem?.('delete')} />
      </section>
    </ScreenFrame>
  )
}
