# Шаблоны экранов (Templates 2.0)

Готовые экраны из Figma-библиотеки «🏛 Templates 2.0», сверстанные из компонентов кита.
Скилл `build-prototype` берёт экран отсюда, если в макете стоит инстанс шаблона, — не верстает заново.

```tsx
import * as T from './templates'

<T.Home loanBanner={false} onCard={(i) => go('ad')} />
<T.Ad title="Toyota Camry, 2021" price="10 900 000 ₸" onBack={() => go('home')} />
<T.Filter variant="moto" brand={null} />
```

| Шаблон в Figma | id каталога | Компонент | Варианты Figma → пропсы |
|---|---|---|---|
| Главная | `home/glavnaya` | `T.Home` | State → `state` (default/skeleton/error); Loan banner, MTZ promo, Price drop → `loanBanner`, `mtzPromo`, `priceDrop` |
| Объявление_Легковые | `ad/obyavlenie-legkovye` | `T.Ad` | Backdrop call → `backdropCall` |
| Фильтр- легковые | `filter/filtr-legkovye` | `T.Filter` | Property 1 → `variant` (cars/kolesa/moto) |

- Данные из макета подставлены по умолчанию; тексты, карточки и блоки меняются пропами.
- Фото объявлений в Templates — заглушки, в шаблонах тоже заглушки (передай свои через пропсы `photos`, `image`).
- Иллюстрации категорий и баннеров выгружены из Figma в `assets/`.
- Шаблоны собраны из той ДС, что и в Figma: Главная — новая ДС (+ кнопки Steppe в промо-блоках), Объявление и Фильтр — Steppe.
- Витрина: `/#kit-templates`. Полный список шаблонов и что уже свёрстано — `manifest/templates.json` (`code.implemented`).
