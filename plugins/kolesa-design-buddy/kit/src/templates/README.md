# Шаблоны экранов (Templates 2.0)

Готовые экраны из Figma-библиотеки «🏛 Templates 2.0», сверстанные из компонентов кита.
Скилл `build-prototype` берёт экран отсюда, если в макете стоит инстанс шаблона, — не верстает заново.

```tsx
import * as T from './templates'

<T.Home loanBanner={false} onCard={(i) => go('ad')} />
<T.Ad title="Toyota Camry, 2021" price="10 900 000 ₸" onBack={() => go('home')} />
<T.Filter variant="moto" brand={null} />
```

## Размер экрана

Ширины 360 px у шаблонов нет: экран, шторка и блок занимают всю ширину родителя (в витрине рамка 360 px, как в Figma). Экран не ниже видимой области `.device` (`--screen-h` из `tokens/tokens.css`), шапка и нижняя панель закреплены. Шторку-шаблон (`T.PaymentSheet` и др.) показывай в слое `screen__overlay`.

## Krisha и Avtoelon

У Krisha и Avtoelon свои папки и пространства имён, их нет в `templates/index.ts`, поэтому в сборку прототипов Kolesa они не попадают:

```tsx
import * as KR from './templates/krisha'
import * as AE from './templates/avtoelon'

<KR.KrishaHome onAd={(i) => go('ad')} />
<AE.AvtoelonHome raffle={false} />
```

Пока свёрстаны главные экраны и их блоки (витрины `/#kit-templates-krisha`, `/#kit-templates-avtoelon`). Фото и 3D-иллюстрации — заглушки, картинку из макета передавай пропом `image`. Классы — с префиксами `tpl-kr-` и `tpl-ae-`.

| Шаблон в Figma | id каталога | Компонент | Варианты Figma → пропсы |
|---|---|---|---|
| Главная | `home/glavnaya` | `T.Home` | State → `state` (default/skeleton/error); Loan banner, MTZ promo, Price drop → `loanBanner`, `mtzPromo`, `priceDrop` |
| Объявление_Легковые | `ad/obyavlenie-legkovye` | `T.Ad` | Backdrop call → `backdropCall` |
| Фильтр- легковые | `filter/filtr-legkovye` | `T.Filter` | Property 1 → `variant` (cars/kolesa/moto) |
| Подача | `posting/podacha` | `T.Posting` | Category → `category` (cars/parts/commercial/services) |
| Избранные | `favorites/izbrannye` | `T.Favorites` | Chapter → `chapter` (ads/searches/sellers/news); Empty → `empty` |
| Авторизация | `auth/avtorizatsiya` | `T.Auth` | Property 1 → `step` (start/phone/password-active/password/forgot) |
| ЛК Android | `cabinet/lk-android` | `T.Cabinet` | Тип → `type` (private/seller/dealer); Resale promo banner → `resaleBanner` |
| Настройки кабинета | `settings/nastroyki-kabineta` | `T.CabinetSettings` | — |
| О приложении | `settings/o-prilozhenii` | `T.AboutApp` | — |
| Ошибки (Screen) | `errors/error-screen` | `T.ErrorScreen` | `_Тип ошибки.State` → `type`, Bottom app bar → `bottomAppBar` |
| Экран успеха | `result/ekran-uspekha` | `T.SuccessScreen` | Кнопки → `buttons` |
| Success_подача авто_new | `success-posting/success-podacha-avto-new` | `T.SuccessPosting` | — |
| Онбординг | `onboarding/onbording-default` | `T.Onboarding` | — (шаг — `step`) |
| Сторис | `stories/storis` | `T.Stories` | — |
| ЛС: Screen | `messages/chats-list` | `T.Messages` | Messages → `tab` (main/exchange/spam), Empty State → `empty` |
| Чат с пользователем | `messages/chat-s-polzovatelem` | `T.Chat` | — |
| Чат-бот | `messages/chat-bot` | `T.ChatBot` | — |
| Служба заботы | `messages/sluzhba-zaboty` | `T.SupportChat` | — |
| Галерея | `gallery/galereya` | `T.Gallery` | Состояние → `orientation`; Скрыть интерфейс → `hideUi`; Backdrop → `backdrop` |
| Пейвол _ new | `paywalls/peyvol-new` | `T.Paywall` | Selected → `tier` (start / gold / premium) |
| Пейвол _ лк | `paywalls/peyvol-lk` | `T.PaywallCabinet` | — |
| Сверхлимит | `paywalls/sverkhlimit` | `T.OverLimit` | — |
| Выбор кабинета | `paywalls/vybor-kabineta` | `T.CabinetOffer` | — |
| Выбор кабинета (Тип) | `paywalls/vybor-kabineta-tip` | `T.PublishCabinet` | Тип → `type` (seller / dealer) |
| Боттомшит оплаты | `payment-sheets/payment-sheet` | `T.PaymentSheet` | Тип → `service` (18 видов, без `_ old`); Способы оплаты → `methods`; Успех → `success` |
| Способы оплаты | `payment-sheets/payment-sheet-simple` | `T.PaymentMethodsSheet` | — |
| Акция на продвижение | `promo/promo-sheet` | `T.PromoSheet` | — |
| Подписка Kolesa Plus | `kolesa-plus/podpiska-kolesa-plus` | `T.KolesaPlus` | Plus active → `active`; Button → `button` |
| Преимущества Plus | `kolesa-plus/bottom-sheet-preimushestva` | `T.PlusFeatureSheet` | вид → `feature`; Button → `button` |
| ЛК iOS / Мои объявления iOS | `cabinet/lk-ios`, `cabinet/moi-obyavleniya-ios` | `T.CabinetIOS`, `T.MyAdsIOS` | Resale баннер → `resaleBanner`; Chapter → `chapter` |
| Листинг (разделы) | `listing/*` | `T.Listing` | Chapter → `preset`, `results`, `state` |
| Bottom sheet layout | `bottom-sheets/bottom-sheet-layout` | `T.BottomSheetLayout` | Выравнивание → `align`; Тип изображения → `image`; Carousel, Close icon |
| Баннер | `banners/banner` | `T.Banner` | Brand Label Top, Content Absolute, Illustration Size |
| Онбординг _Screen | `onboarding/screen` | `T.OnboardingScreen` | State → `state`; Language → `lang` |

### Блоки и саб-компоненты

Каждый блок шаблона (`_Header`, `_Card`, `_Tabs`, `Кнопки`…) — отдельный компонент, из них же собраны экраны. Файлы `blocks.tsx` в папках шаблонов (Cabinet, Filter, Home, Messages, Favorites, Paywalls, Monetization, Gallery, Auth, SuccessPosting) и новые папки BottomSheets, Banners. Точное соответствие «id каталога → компонент и пропсы» — в `manifest/templates.json` (`code.component`, `code.props`); все блоки видны на витрине `/#kit-templates`. Части карточки объявления (`_Top content`, `_Image`, `_Labels`…) — в `Steppe.Card*`.

- Данные из макета подставлены по умолчанию; тексты, карточки и блоки меняются пропами.
- Фото объявлений в Templates — заглушки, в шаблонах тоже заглушки (передай свои через пропсы `photos`, `image`).
- Иллюстрации категорий и баннеров выгружены из Figma в `assets/`.
- Шаблоны собраны из той ДС, что и в Figma: Главная — новая ДС (+ кнопки Steppe в промо-блоках), остальные — Steppe.
- Витрина: `/#kit-templates`. Полный список шаблонов и что уже свёрстано — `manifest/templates.json` (`code.implemented`).
- Отличия от макета: в «Избранных» карточки объявлений — актуальная `Steppe.Card` (в Figma устаревшие «_Карточки объявления OLD»); в «Авторизации» системная клавиатура — упрощённый `T.AuthKeyboard`; карточка объявления кабинета — `T.MyAdIOSCard` (`platform="android"` для ЛК Android), фото — заглушки.
