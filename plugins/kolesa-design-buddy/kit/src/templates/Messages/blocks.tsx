// Сабкомпоненты раздела «ЛС» из «🏛 Templates 2.0» (страница «ЛС», секция «Сабкомпоненты»).
// Строка чата — ChatRow (index.tsx). Здесь: аватары, правая часть строки, текст превью, сообщения бота,
// карточка автокредита, закреп объявления, кнопки сообщений, мини-объявление, лента чата, пустые состояния, табы.
import { useState, type ReactNode } from 'react'
import * as Steppe from '../../steppe'
import { Photo } from '../shared'
import emptyImg from '../assets/msg-empty.png'
import avaCar from '../assets/msg-ava-car.png'
import './styles.css'

const ReadMark = ({ size = 16 }: { size?: number }) =>
  <Steppe.Icon name="checkmark-double" size={size} color="var(--st-accent-default)" style={{ display: 'inline-block', verticalAlign: '-3px', marginRight: 4 }} />

export type MsgBotKind = 'kolesa' | 'car-history' | 'support' | 'reviews' | 'ads-check' | 'search' | 'my-ads' | 'loan' | 'kolesa-auto' | 'buyout'
const botIcon: Record<MsgBotKind, [string | null, string]> = {
  kolesa: [null, '#1a7beb'], 'car-history': ['sheet', '#1a7beb'], support: ['headphones', '#1a7beb'], reviews: ['message', '#1a7beb'],
  'ads-check': ['laptop', '#1a7beb'], search: ['bell', '#1a7beb'], 'my-ads': ['laptop', '#1a7beb'], loan: ['tenge', '#ffd338'],
  'kolesa-auto': ['cars-check', '#0b1d3a'], buyout: ['cars', '#0b1d3a'],
}
/** _Chat bot — аватар бота (Вид бота: Kolesa | История авто | Служба заботы | Проверка отзывов | Проверка объявлений | Подписка на поиск | Мои объявления | Автокредит | Авто от колеса | Выкуп) */
export function MsgBotAvatar({ kind = 'kolesa', size = 60 }: { kind?: MsgBotKind; size?: number }) {
  const [icon, bg] = botIcon[kind]
  return (
    <span className="tpl-msgb__bot" style={{ width: size, height: size * 50 / 60, background: bg }}>
      {icon ? <Steppe.Icon name={icon} size={28} color={kind === 'loan' ? '#1d2129' : '#fff'} /> : <b>kolesa</b>}
    </span>
  )
}

/** _Left — аватар чата (Тип: Сообщения — фото объявления | Бот; State Default | Long tap | Select — чекбокс выбора; Online) */
export function MsgAvatar({ type = 'messages', state = 'default', online = true, image = avaCar, bot = 'car-history' }: {
  type?: 'messages' | 'bot'; state?: 'default' | 'long-tap' | 'select'; online?: boolean; image?: string; bot?: MsgBotKind
}) {
  return (
    <span className="tpl-msgb__left">
      {state !== 'default' && <Steppe.Checkbox checked={state === 'select'} />}
      <span className="tpl-msg__ava">
        {type === 'bot' ? <MsgBotAvatar kind={bot} /> : image ? <img src={image} alt="" /> : <Photo width={60} height={50} radius={8} />}
        {online && type !== 'bot' && <i className="tpl-msg__online" />}
      </span>
    </span>
  )
}

/** _Right — время и статус строки чата (Непрочитанное — счётчик | Закреплено — скрепка | None) */
export function MsgRight({ status = 'unread', time = '12:00', count = 1 }: { status?: 'unread' | 'pinned' | 'none'; time?: string; count?: number }) {
  return (
    <span className="tpl-msgb__right">
      <span className="tpl-msg__time">{time}</span>
      {status === 'unread' ? <span className="tpl-msg__unread">{count}</span> : status === 'pinned' ? <Steppe.Icon name="pin-fill" size={14} color="var(--st-fg-muted)" /> : <span />}
    </span>
  )
}

export type MsgContentKind = 'text' | 'photo' | 'audio' | 'geo' | 'file' | 'link'
const contentIcon: Partial<Record<MsgContentKind, string>> = { photo: 'photo-camera-fill', audio: 'microphone-on-fill', geo: 'geo-fill', file: 'blank-sheet', link: 'blank-sheet' }
const contentText: Record<MsgContentKind, string> = { text: 'Всё нравится, где можно посмотреть авто', photo: 'Фото', audio: 'Аудиосообщение', geo: 'Геопозиция', file: 'Файл', link: 'https://kolesa.kz/a/show/166248351' }
/** _Контент — текст превью в строке чата (Сообщение Text | Photo | Audio | Geo | File | Link; 2 строки; Непрочитанное) */
export function MsgPreview({ kind = 'text', text, twoLines = true, read = true }: { kind?: MsgContentKind; text?: string; twoLines?: boolean; read?: boolean }) {
  const icon = contentIcon[kind]
  return (
    <span className={`tpl-msg__text tpl-msgb__preview${twoLines ? '' : ' tpl-msgb__preview--one'}`}>
      {read && <ReadMark />}
      {icon && <Steppe.Icon name={icon} size={14} color="var(--st-fg-muted)" style={{ display: 'inline-block', verticalAlign: '-2px', marginRight: 4 }} />}
      {text ?? contentText[kind]}
    </span>
  )
}

/** _Объявка — мини-объявление в сообщении бота */
export function MsgAdMini({ title = 'Toyota Camry, 2021 г.', price = '5.3 млн ₸', description, archived, image, line = false }: {
  title?: string; price?: string | false; description?: string; archived?: boolean; image?: string; line?: boolean
}) {
  return (
    <div className={`tpl-msgb__admini${line ? ' tpl-msgb__admini--line' : ''}`}>
      <Photo src={image} width={100} height={70} radius={6} />
      <div>
        <a>{title}{archived && <i className="tpl-msgb__arch">В архиве</i>}</a>
        {description && <small>{description}</small>}
        {price && <b>{price}</b>}
      </div>
    </div>
  )
}

/** _Типы кнопок в ЛС — кнопка сообщения: active | no app («обновите приложение») | 2 кнопки */
export function MsgButtons({ type = 'active', label = 'Посмотреть 15 объявлений', time = '11:00', onClick }: { type?: 'active' | 'no-app' | 'two'; label?: string; time?: string; onClick?: () => void }) {
  return (
    <div className="st tpl-msgb__btns">
      {type === 'no-app' && <p className="tpl-msgb__noapp">Чтобы посмотреть подборку, вам нужно обновить приложение Kolesa.kz</p>}
      <Steppe.Button label={type === 'no-app' ? 'Обновить приложение' : type === 'two' ? 'Продать авто Kolesa.kz' : label} size="m" fill onClick={onClick} />
      {type === 'two' && <button type="button" className="tpl-msgb__link">Узнать подробнее</button>}
      <span className="tpl-chat__time">{time}</span>
    </div>
  )
}

export type ChatBotMessageType = 'text' | 'ad' | 'resale' | 'selection' | 'loan-approved'
/** _Чат-бот — сообщение бота (Тип сообщения: Текст | Объявление | Resale | Подборки | Кредит одобрен) */
export function ChatBotMessage({ type = 'text', title: showTitle = true, description = true, image = false }: { type?: ChatBotMessageType; title?: boolean; description?: boolean; image?: boolean }) {
  const T = ({ children, ok }: { children: ReactNode; ok?: boolean }) => showTitle ? <h3 className="tpl-msgb__h">{ok && <Steppe.Icon name="checkmark-circle-fill" size={20} color="var(--st-success-default)" />}{children}</h3> : null
  let body: ReactNode
  if (type === 'text') body = <>
    <T>🚀 Новая услуга для покупателей</T>
    {image && <Photo height={140} radius={8} />}
    {description && <p>Поиск авто стал лучше. Находите выгодные предложения первыми: - Мгновенный доступ к новым объявлениям; - Поиск авто ниже средней цены; - Объявления со сниженной ценой; - Предложения только частных продавцов.</p>}
    <MsgButtons label="Подключить за 2 500 ₸" />
  </>
  else if (type === 'ad') body = <>
    <T>У Toyota Camry появилась История авто</T>
    {description && <p>Вы добавили это авто в избранное — теперь можно узнать, было ли ДТП, количество владельцев и информацию об утильсборе</p>}
    <MsgAdMini /><MsgButtons label="Посмотреть Историю авто" />
  </>
  else if (type === 'resale') body = <>
    <T ok>Вы записаны на оценку авто в отделение Kolesa.kz</T>
    <MsgAdMini line description="бензин, КПП автомат, седан, белый" price={false} />
    <dl className="tpl-msgb__dl"><dt>Дата и время</dt><dd>27 февраля, 14:00</dd><dt>Адрес</dt><dd>г. Алматы, ул. Жансугурова, 194</dd></dl>
    <ul className="tpl-msgb__ul"><li>Не забудьте удостоверение личности и техпаспорт</li><li>Ваше авто должно быть чистым для точной оценки</li></ul>
    <p>По вопросам звоните на номер<br /><a>+7 (701) 004 61 00</a></p>
    <MsgButtons label="Показать на карте" />
  </>
  else if (type === 'selection') body = <>
    <T>Специально для вас</T>
    {description && <p>Подобрали проверенные авто от Kolesa.kz на основе ваших интересов</p>}
    <MsgAdMini title="Kia Rio 2021 г." price="6.8 млн ₸" /><MsgAdMini title="Toyota Corolla 2013 г." price="5.6 млн ₸" /><MsgAdMini title="Chevrolet Cobalt 2022 г." price="5.3 млн ₸" />
    <MsgButtons />
  </>
  else body = <><T ok>Автокредит одобрен</T><ChatLoanCard inline /></>
  return <div className="st tpl-chat__bot tpl-msgb__botmsg">{body}</div>
}

/** _Автокредит — карточка одобренного кредита в чате (Одобрение от: частник | resale | Одобрение — запись в отделение) */
export function ChatLoanCard({ from = 'private', inline }: { from?: 'private' | 'resale' | 'booked'; inline?: boolean }) {
  if (from === 'booked') {
    return (
      <div className={`st tpl-msgb__loan${inline ? '' : ' tpl-chat__bot'}`}>
        <dl className="tpl-msgb__dl"><dt>Дата и время</dt><dd>12 марта, 16:00</dd><dt>Адрес</dt><dd>г. Алматы, ул. Халиуллина, 194</dd></dl>
        <hr /><p>Подойдите к менеджеру Kolesa.kz</p>
        <Steppe.Button label="Посмотреть на карте" size="m" priority="secondary-outline" fill />
        <span className="tpl-chat__time">11:00</span>
      </div>
    )
  }
  const resale = from === 'resale'
  const rows: [string, ReactNode][] = [['Ежемесячный платёж', <i key="m">{resale ? '235 937 ₸' : '299 066 ₸'}</i>], ['Первоначальный взнос', resale ? '382 000 ₸' : '2 300 000 ₸'], ['Сумма кредита', resale ? '7 640 000 ₸' : '11 500 000 ₸'], ['Срок кредита', '60 месяцев']]
  const steps = resale ? ['Приезжайте в отделение Kolesa.kz по адресу: г. Алматы, Халиуллина, 194\nЕжедневно с 09:00 до 20:00', 'Подойдите к менеджеру Kolesa.kz']
    : ['Встретьтесь с продавцом и убедитесь, что авто вас устраивает', 'Запишитесь в отделение Kolesa.kz для оформления Автокредита', 'Подойдите к менеджеру Kolesa.kz']
  return (
    <div className={`st tpl-msgb__loan${inline ? '' : ' tpl-chat__bot'}`}>
      <Photo height={130} radius={8} />
      <a className="tpl-msgb__loan-title">{resale ? 'VOLKSWAGEN POLO, 2021 г.' : 'HYUNDAI AVANTE, 2021 г.'}</a>
      <b>{resale ? '7 640 000 ₸' : '11 500 000 ₸'}</b>
      <dl className="tpl-msgb__rows">{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      <hr />
      <b className="tpl-msgb__sm">Для покупки авто:</b>
      <ol className="tpl-msgb__steps">{steps.map((s, i) => <li key={i}><span>{i + 1}</span><p>{s}</p></li>)}</ol>
      <button type="button" className="tpl-msgb__yellow">{resale ? 'Показать на карте' : 'Записаться'}</button>
      <span className="tpl-chat__time">11:00</span>
    </div>
  )
}

/** _Превью объявления в закрепе — шапка чата с объявлением (В архиве; Тип Default | removed) */
export function PinnedAdPreview({ removed, archived = true, title = 'Audi A6 2020 г.', price = '24 000 000 ₸', image = avaCar }: { removed?: boolean; archived?: boolean; title?: string; price?: string; image?: string }) {
  return (
    <button type="button" className="tpl-chat__ad tpl-msgb__pin">
      {removed ? <span className="tpl-msgb__pin-ph"><Steppe.Icon name="cars" size={28} color="#c4cad4" /></span> : <img src={image} alt="" />}
      <span><b>{removed ? 'Объявление удалено' : title}{!removed && archived && <i className="tpl-msgb__arch">В архиве</i>}</b><span>{removed ? '—' : price}</span></span>
      {!removed && <Steppe.Icon name="chevron-right" size={20} color="var(--st-fg-muted)" />}
    </button>
  )
}

export type ChatFeedItem = { text: string; mine?: boolean; time?: string } | { date: string }
/** _Content — лента чата: предупреждение о предоплате, даты, сообщения */
export function ChatFeed({ warning = 'Никогда не отправляйте предоплату, вы можете потерять деньги', items = [
  { date: '20 февраля' }, { text: 'Добрый день\nУвидел объявление, есть пара вопросов', time: '21:51' },
  { date: '24 февраля' }, { text: 'Здравствуйте!', mine: true, time: '21:51' },
  { text: 'Вас приветствует дилер центр Меркур. Мы будем рады ответить на ваши вопросы', mine: true, time: '21:51' },
  { text: 'Что вас интересует?', mine: true, time: '21:51' }, { text: 'Сколько окончательно?', time: '21:51' },
] }: { warning?: string | null; items?: ChatFeedItem[] }) {
  return (
    <div className="st tpl-chat tpl-msgb__feed">
      {warning && <div className="tpl-chat__warn">{warning}</div>}
      {items.map((it, i) => 'date' in it
        ? <div key={i} className="tpl-chat__date"><span>{it.date}</span></div>
        : <div key={i} className={`tpl-chat__bubble${it.mine ? ' tpl-chat__bubble--mine' : ''}`}>
            <span className="tpl-chat__msg">{it.text}</span>
            <span className="tpl-chat__time">{it.time}{it.mine && <ReadMark size={14} />}</span>
          </div>)}
    </div>
  )
}

/** _Empty state — пустой список сообщений (Основные | Обмен | Спам) */
export function MessagesEmpty({ tab = 'main', button = true, onLogin }: { tab?: 'main' | 'exchange' | 'spam'; button?: boolean; onLogin?: () => void }) {
  const t = { main: ['Пока сообщений нет', 'Войдите в кабинет, чтобы увидеть чаты'], exchange: ['Запросов пока нет', 'Когда вам предложат обмен, чат появится в этой вкладке'], spam: ['Спама пока нет', 'Реклама и спам будут автоматически попадать в эту вкладку'] }[tab]
  return (
    <div className="st tpl-msg">
      {tab === 'exchange' && <div className="tpl-msg__switch"><span>Уведомления об обмене</span><Steppe.Toggle selected /></div>}
      <div className="tpl-msg__empty">
        {tab === 'exchange' ? <span className="tpl-msgb__exch"><Steppe.Icon name="cars-fill" size={72} color="#d5dae3" /></span> : <img src={emptyImg} alt="" width={120} />}
        <h2>{t[0]}</h2><p>{t[1]}</p>
        {button && <Steppe.Button label="Войти в кабинет" size="m" onClick={onLogin} />}
      </div>
    </div>
  )
}

/** Navigation Tabs — «Основные / Обмен / Спам» */
export function MessagesTabs({ value = 'main', onChange }: { value?: 'main' | 'exchange' | 'spam'; onChange?: (v: 'main' | 'exchange' | 'spam') => void }) {
  const [v, setV] = useState(value)
  const tabs: ['main' | 'exchange' | 'spam', string][] = [['main', 'Основные'], ['exchange', 'Обмен'], ['spam', 'Спам']]
  return (
    <div className="st tpl-msg__tabs">
      {tabs.map(([id, label]) => <span key={id} className="tpl-msg__tab"><Steppe.Chip label={label} selected={v === id} onClick={() => { setV(id); onChange?.(id) }} /></span>)}
    </div>
  )
}
