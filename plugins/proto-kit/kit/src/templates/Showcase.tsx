// Витрина шаблонов экранов (/#kit-templates): каждый шаблон во всех вариантах — сверять с Templates 2.0.
import type { ReactNode } from 'react'
import * as T from '.'

const Item = ({ title, children }: { title: string; children: ReactNode }) => (
  <figure className="tplsc__item"><figcaption>{title}</figcaption><div className="tplsc__frame">{children}</div></figure>
)

export default function TemplatesShowcase() {
  return (
    <div className="tplsc">
      <p className="sc-note">Шаблоны экранов (Templates 2.0). Компоненты: <a href="#kit">#kit</a> · Steppe: <a href="#kit-steppe">#kit-steppe</a></p>
      <h2 className="sc-h">Главная · home/glavnaya</h2>
      <div className="tplsc__row">
        <Item title="State=Default"><T.Home /></Item>
        <Item title="Без Loan banner / MTZ promo / Price drop"><T.Home loanBanner={false} mtzPromo={false} priceDrop={false} /></Item>
        <Item title="State=Skeleton"><T.Home state="skeleton" /></Item>
        <Item title="State=Что-то пошло не так"><T.Home state="error" /></Item>
      </div>
      <h2 className="sc-h">Объявление_Легковые · ad/obyavlenie-legkovye</h2>
      <div className="tplsc__row">
        <Item title="Default"><T.Ad /></Item>
        <Item title="Backdrop call"><T.Ad backdropCall /></Item>
      </div>
      <h2 className="sc-h">Фильтр- легковые · filter/filtr-legkovye</h2>
      <div className="tplsc__row">
        <Item title="легковые"><T.Filter /></Item>
        <Item title="Авто от колеса"><T.Filter variant="kolesa" /></Item>
        <Item title="мотоциклы"><T.Filter variant="moto" brand={null} /></Item>
      </div>
      <h2 className="sc-h">Подача · posting/podacha</h2>
      <div className="tplsc__row">
        <Item title="Category=Машины"><T.Posting /></Item>
        <Item title="Category=Запчасти"><T.Posting category="parts" /></Item>
        <Item title="Category=Коммерческие"><T.Posting category="commercial" /></Item>
        <Item title="Category=Ремонт и услуги"><T.Posting category="services" /></Item>
      </div>
      <h2 className="sc-h">Избранные · favorites</h2>
      <div className="tplsc__row">
        <Item title="Объявления"><T.Favorites /></Item>
        <Item title="Поиски"><T.Favorites chapter="searches" /></Item>
        <Item title="Продавцы"><T.Favorites chapter="sellers" /></Item>
        <Item title="Новости (не опубликовано)"><T.Favorites chapter="news" /></Item>
        <Item title="Объявления, Empty"><T.Favorites empty /></Item>
        <Item title="Новости, Empty"><T.Favorites chapter="news" empty /></Item>
      </div>
      <h2 className="sc-h">Авторизация · auth</h2>
      <div className="tplsc__row">
        <Item title="Авторизация"><T.Auth /></Item>
        <Item title="Ввод телефона"><T.Auth step="phone" /></Item>
        <Item title="Активный пароль"><T.Auth step="password-active" /></Item>
        <Item title="Ввод пароля"><T.Auth step="password" /></Item>
        <Item title="Забыл пароль"><T.Auth step="forgot" /></Item>
      </div>
      <h2 className="sc-h">Личный кабинет · cabinet</h2>
      <div className="tplsc__row">
        <Item title="ЛК, Тип=Частник"><T.Cabinet /></Item>
        <Item title="ЛК, Тип=Продавец"><T.Cabinet type="seller" /></Item>
        <Item title="ЛК, Тип=Дилер, без Resale banner"><T.Cabinet type="dealer" resaleBanner={false} /></Item>
        <Item title="Настройки кабинета"><T.CabinetSettings /></Item>
        <Item title="О приложении"><T.AboutApp /></Item>
      </div>
      <h2 className="sc-h">Ошибки · errors/error-screen</h2>
      <div className="tplsc__row">
        <Item title="Нет интернета"><T.ErrorScreen /></Item>
        <Item title="500"><T.ErrorScreen type="500" /></Item>
        <Item title="404, без кнопки"><T.ErrorScreen type="404" button={null} /></Item>
        <Item title="403, Bottom App Bar"><T.ErrorScreen type="403" bottomAppBar /></Item>
      </div>
      <h2 className="sc-h">Саксессы · result, success-posting</h2>
      <div className="tplsc__row">
        <Item title="Экран успеха"><T.SuccessScreen /></Item>
        <Item title="Экран успеха, Кнопки"><T.SuccessScreen buttons /></Item>
        <Item title="Success_подача авто_new"><T.SuccessPosting /></Item>
      </div>
      <h2 className="sc-h">Онбординг · onboarding</h2>
      <div className="tplsc__row">
        <Item title="Шаг 1"><T.Onboarding /></Item>
      </div>
      <h2 className="sc-h">Сторис · stories/storis</h2>
      <div className="tplsc__row">
        <Item title="Сторис"><T.Stories /></Item>
      </div>
      <h2 className="sc-h">ЛС · messages</h2>
      <div className="tplsc__row">
        <Item title="Messages=есть сообщения"><T.Messages /></Item>
        <Item title="Messages=Обмен"><T.Messages tab="exchange" /></Item>
        <Item title="Messages=Спам"><T.Messages tab="spam" /></Item>
        <Item title="Messages=Empty State"><T.Messages empty /></Item>
        <Item title="Чат с пользователем"><T.Chat /></Item>
        <Item title="Чат-бот"><T.ChatBot /></Item>
        <Item title="Служба заботы"><T.SupportChat /></Item>
      </div>
      <h2 className="sc-h">Галерея · gallery/galereya</h2>
      <div className="tplsc__row">
        <Item title="Вертикальная, Backdrop"><T.Gallery /></Item>
        <Item title="Вертикальная, Скрыть интерфейс"><T.Gallery hideUi /></Item>
        <Item title="Горизонтальная"><T.Gallery orientation="horizontal" /></Item>
      </div>
      <h2 className="sc-h">Пейволы · paywalls</h2>
      <div className="tplsc__row">
        <Item title="Пейвол _ new, Selected=Basic"><T.Paywall /></Item>
        <Item title="Пейвол _ new, Selected=Gold"><T.Paywall tier="gold" /></Item>
        <Item title="Пейвол _ new, Selected=Premium"><T.Paywall tier="premium" /></Item>
        <Item title="Пейвол _ лк"><T.PaywallCabinet /></Item>
        <Item title="Сверхлимит"><T.OverLimit /></Item>
        <Item title="Выбор кабинета"><T.CabinetOffer /></Item>
        <Item title="Выбор кабинета, Тип=Продавец"><T.PublishCabinet /></Item>
        <Item title="Выбор кабинета, Тип=Дилер"><T.PublishCabinet type="dealer" /></Item>
      </div>
      <h2 className="sc-h">Оплата и промо · payment-sheets, promo</h2>
      <div className="tplsc__row">
        <Item title="Оплата, Тип=ТОП"><T.PaymentSheet /></Item>
        <Item title="Оплата, Тип=VIP, со счёта"><T.PaymentSheet service="vip" methods={false} /></Item>
        <Item title="Оплата, Тип=Сверхлимит"><T.PaymentSheet service="overlimit" method="kaspi" /></Item>
        <Item title="Оплата, Успех"><T.PaymentSheet success /></Item>
        <Item title="Сверхлимит, не оплачено"><T.PaymentSheet service="overlimit-unpaid" /></Item>
        <Item title="Способы оплаты"><T.PaymentMethodsSheet /></Item>
        <Item title="Акция на продвижение"><T.PromoSheet /></Item>
      </div>
      <h2 className="sc-h">Kolesa Plus · kolesa-plus</h2>
      <div className="tplsc__row">
        <Item title="Подписка Kolesa Plus"><T.KolesaPlus /></Item>
        <Item title="Plus active"><T.KolesaPlus active /></Item>
        <Item title="Преимущество: изменение цены"><T.PlusFeatureSheet /></Item>
        <Item title="Преимущество: частные продавцы"><T.PlusFeatureSheet feature="private-sellers" /></Item>
      </div>
    </div>
  )
}
