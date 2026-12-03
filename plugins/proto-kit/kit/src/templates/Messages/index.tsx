// Шаблоны раздела «ЛС» (личные сообщения) — Templates 2.0 (y6jS12lk7TKj4gNIn0HyFx):
//  • T.Messages     — список чатов, набор 400:100659 (id каталога messages/chats-list), ось Messages → tab / empty;
//  • T.Chat         — «Чат с пользователем», 86:113370 (messages/chat-s-polzovatelem);
//  • T.ChatBot      — «Чат-бот», 86:71235 (messages/chat-bot);
//  • T.SupportChat  — «Служба заботы», 257:15314 (messages/sluzhba-zaboty).
// В макете списка внутри используется устаревший Toast(depricated) — здесь не воспроизводится.
import type { ReactNode } from 'react'
import * as Steppe from '../../steppe'
import { ScreenFrame, Photo } from '../shared'
import '../shared.css'
import './styles.css'
import avaSupport from '../assets/msg-ava-support.png'
import avaKolesaAuto from '../assets/msg-ava-kolesa-auto.png'
import avaCar from '../assets/msg-ava-car.png'
import avaBuyout from '../assets/msg-ava-buyout.png'
import avaKolesa from '../assets/msg-ava-kolesa.png'
import emptyImg from '../assets/msg-empty.png'

export type MessagesTab = 'main' | 'exchange' | 'spam'
export type ChatPreviewKind = 'text' | 'audio' | 'file' | 'geo' | 'link' | 'photo'

export interface ChatPreview {
  name: string
  avatar?: string
  text: string
  kind?: ChatPreviewKind
  time?: string
  unread?: number
  pinned?: boolean
  verified?: boolean
  online?: boolean
  /** Последнее сообщение — моё и прочитано (двойная галочка) */
  read?: boolean
}

const userChats: ChatPreview[] = [
  { name: 'Id 93949393', avatar: avaCar, text: 'Всё нравится, где можно посмотреть авто', read: true, unread: 1, online: true },
  { name: 'Id 93949393', avatar: avaCar, text: 'Аудиосообщение', kind: 'audio', unread: 1, online: true },
  { name: 'Id 93949393', avatar: avaCar, text: 'Файл', kind: 'file' },
  { name: 'Id 93949393', avatar: avaCar, text: 'Геопозиция', kind: 'geo' },
  { name: 'Id 93949393', avatar: avaCar, text: 'https://kolesa.kz/a/show/123456789', kind: 'link' },
  { name: 'Id 93949393', avatar: avaCar, text: 'Фото', kind: 'photo' },
]

export const messagesChats: ChatPreview[] = [
  { name: 'Служба заботы', avatar: avaSupport, verified: true, read: true, unread: 1, text: 'Спасибо вам за помощь и цены на Toyota Camry' },
  { name: 'Авто от Kolesa.kz', avatar: avaKolesaAuto, verified: true, pinned: true, text: 'Спешим сообщить о снижении цены на Toyota Camry' },
  userChats[0],
  { name: 'Выкуп авто от Kolesa.kz', avatar: avaBuyout, verified: true, text: 'Вы можете продать своё авто Kolesa.kz за 1 день без торга' },
  { name: 'Kolesa.kz', avatar: avaKolesa, verified: true, text: 'NISSAN JUKE 2013 г.' },
  ...userChats.slice(1),
]

/** Двойная галочка «прочитано» (в Tanba нет отдельной иконки). */
const ReadMark = ({ size = 16 }: { size?: number }) => (
  <svg className="tpl-msg__read" width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="var(--st-accent-default)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M1.5 8.5 4.5 11.5 10.5 4.5" /><path d="M7.5 10.5 8.5 11.5 14.5 4.5" />
  </svg>
)

const kindIcon: Partial<Record<ChatPreviewKind, string>> = {
  audio: 'microphone-on-fill', file: 'blank-sheet', geo: 'geo-fill', link: 'blank-sheet', photo: 'photo-camera-fill',
}

/** Строка списка чатов. */
export function ChatRow({ c, onClick }: { c: ChatPreview; onClick?: () => void }) {
  const icon = c.kind ? kindIcon[c.kind] : undefined
  return (
    <button className="tpl-msg__row" onClick={onClick}>
      <span className="tpl-msg__ava">
        {c.avatar ? <img src={c.avatar} alt="" /> : <Photo width={52} height={52} radius={8} />}
        {c.online && <i className="tpl-msg__online" />}
      </span>
      <span className="tpl-msg__main">
        <span className="tpl-msg__top">
          <span className="tpl-msg__name">{c.name}</span>
          {c.verified && <Steppe.Icon name="verified-fill" size={16} color="var(--st-accent-default)" />}
          <span className="tpl-msg__time">{c.time ?? '12:00'}</span>
        </span>
        <span className="tpl-msg__bottom">
          <span className={`tpl-msg__text${c.kind === 'link' ? ' tpl-msg__text--link' : ''}`}>
            {c.read && <ReadMark />}
            {icon && <Steppe.Icon name={icon} size={14} color="var(--st-fg-muted)" style={{ display: 'inline-block', verticalAlign: '-2px', marginRight: 4 }} />}
            {c.text}
          </span>
          {c.unread ? <span className="tpl-msg__unread">{c.unread}</span> : c.pinned ? <Steppe.Icon name="pin-fill" size={14} color="var(--st-fg-muted)" /> : null}
        </span>
      </span>
    </button>
  )
}

export interface MessagesProps {
  tab?: MessagesTab
  /** Empty State — пользователь не вошёл, сообщений нет */
  empty?: boolean
  chats?: ChatPreview[]
  counters?: Partial<Record<MessagesTab, number>>
  exchangeNotifications?: boolean
  onTab?: (tab: MessagesTab) => void
  onChat?: (index: number) => void
  onLogin?: () => void
  onDeleteSpam?: () => void
  onNav?: (tab: Steppe.SteppeTab) => void
}

const TABS: [MessagesTab, string][] = [['main', 'Основные'], ['exchange', 'Обмен'], ['spam', 'Спам']]

/** Шаблон списка сообщений (Steppe, 360 px). */
export function Messages({ tab = 'main', empty = false, chats, counters = { main: 3 }, exchangeNotifications = true,
  onTab, onChat, onLogin, onDeleteSpam, onNav }: MessagesProps) {
  const list = chats ?? (tab === 'main' ? messagesChats : userChats)
  const bottom = <Steppe.BottomAppBar selected="messages" badges={empty ? {} : { messages: 2 }} onSelect={onNav} />
  return (
    <ScreenFrame className="st tpl-msg" top={<Steppe.NavigationBar title="Сообщения" navigation="none" separator={false} />} bottom={bottom}>
      {empty ? (
        <div className="tpl-msg__empty">
          <img src={emptyImg} alt="" width={120} />
          <h2>Пока сообщений нет</h2>
          <p>Войдите в кабинет, чтобы увидеть чаты</p>
          <Steppe.Button label="Войти в кабинет" size="m" onClick={onLogin} />
        </div>
      ) : (
        <>
          <div className="tpl-msg__tabs">
            {TABS.map(([id, label]) => (
              <span key={id} className={`tpl-msg__tab${counters[id] ? ' tpl-msg__tab--badge' : ''}`}>
                <Steppe.Chip label={label} selected={tab === id} onClick={() => onTab?.(id)} />
                {counters[id] ? <span className="tpl-msg__tabbadge"><Steppe.Badge text={counters[id]} size="2xs" /></span> : null}
              </span>
            ))}
          </div>
          {tab === 'exchange' && (
            <div className="tpl-msg__switch"><span>Уведомления об обмене</span><Steppe.Toggle selected={exchangeNotifications} /></div>
          )}
          {tab === 'spam' && (
            <div className="tpl-msg__spam">
              <Steppe.Icon name="trash" size={20} color="var(--st-fg-muted)" />
              <div><p>Сообщения со спамом хранятся 30 дней, затем удаляются навсегда</p><button onClick={onDeleteSpam}>Удалить всё</button></div>
            </div>
          )}
          {list.map((c, i) => <ChatRow key={i} c={c} onClick={() => onChat?.(i)} />)}
        </>
      )}
    </ScreenFrame>
  )
}

/** Поле ввода сообщения внизу чата. */
export function ChatInput({ placeholder = 'Написать сообщение' }: { placeholder?: string }) {
  return (
    <div className="tpl-chat__input">
      <Steppe.Icon name="add-plus" size={24} color="var(--st-accent-default)" />
      <span className="tpl-chat__field">{placeholder}</span>
      <Steppe.Icon name="photo-camera" size={24} color="var(--st-accent-default)" />
      <Steppe.Icon name="microphone-on" size={24} color="var(--st-accent-default)" />
    </div>
  )
}

export interface ChatBubble { text: string; mine?: boolean; time?: string }
export type ChatItem = ChatBubble | { date: string }

export interface ChatProps {
  name?: string
  status?: string
  ad?: { title: string; price: string; image?: string } | null
  warning?: string | null
  items?: ChatItem[]
  onBack?: () => void
  onAd?: () => void
}

/** Шаблон «Чат с пользователем» (Steppe, 360 px). */
export function Chat({ name = 'Id 5220030', status = 'Сейчас в сети', ad = { title: 'Audi A6 2020 г.', price: '24 000 000', image: avaCar },
  warning = 'Никогда не отправляйте предоплату, вы можете потерять деньги', items = [
    { date: '20 февраля' }, { text: 'Добрый день\nУвидел объявление, есть пара вопросов', time: '21:51' },
    { date: '24 февраля' }, { text: 'Здравствуйте!', mine: true, time: '21:51' },
    { text: 'Вас приветствует дилер центр Меркур. Мы будем рады ответить на ваши вопросы', mine: true, time: '21:51' },
    { text: 'Что вас интересует?', mine: true, time: '21:51' }, { text: 'Сколько окончательно?', time: '21:51' },
  ], onBack, onAd }: ChatProps) {
  const top = (
    <>
      <Steppe.NavigationBar title={name} subtitle={status} onNavigation={onBack}
        right={[{ icon: 'share-android', label: 'Поделиться' }, { icon: 'menu-point-vertical', label: 'Ещё' }]} />
      {ad && (
        <button className="tpl-chat__ad" onClick={onAd}>
          {ad.image ? <img src={ad.image} alt="" /> : <Photo width={60} height={50} radius={6} />}
          <span><b>{ad.title}</b><span>{ad.price}</span></span>
          <Steppe.Icon name="chevron-right" size={20} color="var(--st-fg-muted)" />
        </button>
      )}
    </>
  )
  return (
    <ScreenFrame className="st tpl-chat tpl-chat--user" top={top} bottom={<ChatInput />}>
      {warning && <div className="tpl-chat__warn">{warning}</div>}
      {items.map((it, i) => 'date' in it
        ? <div key={i} className="tpl-chat__date"><span>{it.date}</span></div>
        : <div key={i} className={`tpl-chat__bubble${it.mine ? ' tpl-chat__bubble--mine' : ''}`}>
            <span className="tpl-chat__msg">{it.text}</span>
            <span className="tpl-chat__time">{it.time}{it.mine && <ReadMark size={14} />}</span>
          </div>)}
    </ScreenFrame>
  )
}

export interface BotMessage { date?: string; title?: ReactNode; text: string; button?: string | null; time?: string }

function BotFeed({ items, onButton }: { items: BotMessage[]; onButton?: (i: number) => void }) {
  return <>{items.map((m, i) => (
    <div key={i}>
      {m.date && <div className="tpl-chat__date tpl-chat__date--plain"><span>{m.date}</span></div>}
      <div className="tpl-chat__bot">
        {m.title && <h3>{m.title}</h3>}
        <p>{m.text}</p>
        {m.button && <Steppe.Button label={m.button} size="m" fill onClick={() => onButton?.(i)} />}
        <span className="tpl-chat__time">{m.time ?? '11:00'}</span>
      </div>
    </div>
  ))}</>
}

export interface ChatBotProps { title?: string; items?: BotMessage[]; onBack?: () => void; onButton?: (i: number) => void }

/** Шаблон «Чат-бот» — системные сообщения Kolesa.kz без поля ввода. */
export function ChatBot({ title = 'Kolesa.kz', items = [
  { date: '20 февраля', title: '🚀 Новая услуга для покупателей', button: 'Подключить за 2 500 ₸',
    text: 'Поиск авто стал лучше. Находите выгодные предложения первыми: - Мгновенный доступ к новым объявлениям; - Поиск авто ниже средней цены; - Объявления со сниженной ценой; - Предложения только частных продавцов.' },
  { date: '20 февраля', button: 'Подключить за 2 500 ₸',
    text: 'Оставьте отзыв о Toyota Land Cruiser Prado! Помогите людям с выбором, рассказав о плюсах и минусах данного авто. Поделитесь своим мнением в разделе «Отзывы»' },
  { date: '20 февраля', title: 'В Kolesa.kz скоро будут изменения', button: 'Подключить за 2 500 ₸',
    text: 'Нам нужна ваша помощь, чтобы приложение оставалось удобным для вас. Уделите, пожалуйста, 5 минут, ответив на несколько вопросов.' },
], onBack, onButton }: ChatBotProps) {
  return (
    <ScreenFrame className="st tpl-chat" top={<Steppe.NavigationBar title={title} verified onNavigation={onBack} />}>
      <BotFeed items={items} onButton={onButton} />
    </ScreenFrame>
  )
}

/** Шаблон «Служба заботы» — чат поддержки с полем ввода. */
export function SupportChat({ title = 'Служба заботы', items = [
  { date: '20 февраля', button: 'Подключить за 2 500 ₸',
    text: 'Добрый день!\n\nВас приветствует Служба заботы о пользователях.\n\nБудем рады Вам помочь по вопросам личного кабинета, объявлений и работе Kolesa.kz' },
], onBack, onButton }: ChatBotProps) {
  return (
    <ScreenFrame className="st tpl-chat" top={<Steppe.NavigationBar title={title} verified onNavigation={onBack} />} bottom={<ChatInput />}>
      <BotFeed items={items} onButton={onButton} />
    </ScreenFrame>
  )
}
