# Core UI — новая ДС в ките

> Здесь только новая ДС (Core UI). Легаси-ДС Steppe — отдельно в `../steppe/` (свой README и манифест `manifest/steppe.json`).

Пилот из 8 компонентов свёрстан по опубликованным библиотекам Figma (снято 03.12.2026).
Витрина: `npm run dev` → `/#kit`. Импорт: `import { Button, Cell, … } from './core-ui'`.

| Компонент | Что покрыто | Расхождения и допущения |
|---|---|---|
| Badge | 3 размера, 13 цветов, пилюля, иконки, hint у Yellow | Blue-alt есть в мастере, но ещё не опубликован — добавлен заранее |
| Button | 7 Variant × 3 Priority, L/M/S/XS, hover/pressed, Loading, SubText | Сочетания, которых нет в Figma (Red/Yellow/Plus Secondary и т. п.), не стилизованы. Спиннер — CSS, не компонент Spinner |
| ButtonBar | vertical/horizontal, padded, divider, sticky | Добавлены reversed и третья кнопка из мастера ButtonGroup (ещё не опубликован) |
| Cell | S/M/L, Default/Secondary, title/subtitle/value/subValue, heavy, link, subtitle first, left/right слоты, counter, badge, divider | Disabled в Figma выглядит как Default — блокируем нажатие и приглушаем слоты. Правый слот: стрелка или свой узел |
| Input | M/S, Default/Active/Error/Disabled, плавающая подпись, required, hint, маски (card, iin, account, date, phone, number), unit, иконки, очистка | Active — это реальный фокус; `forceActive` для показа «как в макете». Цвет `text/disabled` не снят из Figma — подобран |
| ChipGroup | Chip и ChipSelect, xs/s, wrap/scroll, multiple/single/none, padded, count, иконка, бейдж | Оси hasPadding и Padding в Figma дублируют друг друга — в коде один `padded` |
| NavBar | iOS 44 / Android 56 / web 56, title/logo/none, description, inverse, back/close, иконки, текст-действие, фильтр со счётчиком | Слот Language не сделан |
| ProductCard | Kolesa и Krisha; recipe standard/empty-image/archive/skeleton; size S/M/L; color default/yellow/blue; цена, изменение цены, платёж, плашка лизинга, фото, строки, бейджи, кнопки, заметка, футер. Krisha: цена за м², рейтинг, теги | По мастеру «ProductCard» (081VRwdQR1IDM3Co9W7FWN). Иконки в .top-icons — заглушки в мастере, в ките только лайк. Иконки услуг — кружки |
| TabBar | 2–5 вкладок, Default/Selected/Accent, подпись, счётчик | Цвет иконок взят из цвета подписи (переменные иконок не сняты) |
| Checkbox | Active/Disabled, 24×24, опц. подпись | Подпись не входит в компонент ДС — добавлена для удобства |
| RadioButton | Active/Disabled, `RadioGroup` для списка | То же про подпись |
| Toggle | Active/Disabled, анимация ручки | — |
| Select | M/S, Default/Active/Error/Disabled, пусто/выбрано, required, hint, сброс, меню вариантов | Platform App/Web не различаем. Меню — упрощённый список вместо BottomSheet + SelectRow |
| SearchBar | панель + поле, Compact, Active с «Отмена», Filled с очисткой; `InputSearch` — поле отдельно | Курсор из макета (Cursor) — настоящий курсор ввода |
| Link | S/M/L, иконки слева/справа, hover/pressed | — |
| Divider | horizontal/vertical, primary/secondary | `inset`/`length` — удобство, в ДС размер задаёт родитель |
| Spinner | 5 размеров × 5 цветов, `SpinnerModal` (белый оверлей 80%) | Дуга нарисована CSS; цвета Gray/Black/Green подобраны по токенам icon/* (сняты только Blue/White) |
| ProgressBar | S/M/L, 6 цветов, любое значение 0–100 | В библиотеке не опубликован (живёт внутри StepBar). Цвет graph-pink подобран |
| ProgressCircle | Full/Arc, любое значение, иконка, 100% — зелёная галочка | В Figma только 0/75/100 |
| StepBar | N шагов, completed, иконки шагов | Полоса перед текущим шагом заполнена наполовину, как в макете Completed=1 |
| Tooltip | default/dark, 8 положений хвоста, title, closable | Тень elevation/600 — приблизительно (drop-shadow) |
| Rating | compact S/M/L, full S/M, дробные звёзды, isLink | Размеры compact M сняты не все — подобраны между S и L |
| PaidIconsGroup | S/M, до 10 услуг, нахлёст как в мастере | Глифы внутри кружков упрощены, цвета точные |
| Logo | kolesa.kz, krisha.kz, avtoelon.uz — вектор из мастера | NavBar теперь использует Logo |
| BadgePlus | blue/white, S/M/L — вектор из мастера | — |
| Image | Default (fill/fit), Loading (скелетон), Empty (иконка) | — |
| FAB | текст, иконка+текст, только иконка, hover/pressed | — |
| NoticeBanner | neutral/destructive/warning/success, S/M, заголовок, описание, ссылка, крестик | — |
| ResultState (ResultBanner) | success/warning/error, заголовок, описание | иллюстрации из Core Illustrations (plug-status-*); другую — `illustration="plug-…"`, URL или узел |
| EmptyState | S/M, иллюстрация, описание, кнопка | иллюстрация plug-illustration-place-400/500 или любая `plug-…` по имени |
| UnavailableState | нет интернета, что-то пошло не так, не найдено, заблокировано (тексты из мастера) | иллюстрации: plug-connection-interrupted / document-error / page-not-found / page-access-denied; экран UnavailablePage = state + кнопка в ButtonBar |
| CellCard | S/M, primary/secondary, caption, подзаголовок, левый/правый слоты, hover/pressed | цвет caption/subtitle — secondary по аналогии с Cell (не сверен) |
| CategoryCard | XL/L/M/S, NEW, skeleton | без `image` — заглушка ДС illustration-place-*; фото категорий передай `image` |
| StoriesItem · StoriesGroup | new/viewed/skeleton, лента | полноэкранный .Stories не входит — собирай экраном |
| CabinetCard | шапка (бейдж, цена, заголовок, город, услуги, ID), слот, skeleton | — |
| ServiceCard | default/secondary/promo, иконка, цена, скидка | — |

Общее:
- **Иконки** (`Icon`) — настоящие 551 иконка «• Core Icons» (F4VCMeHDWdiHapoN3TLu2p), SVG выгружены из Figma в `Icon/coreIcons.ts`. Имя = имя в Figma без группы и `-500`. Старые имена (placeholder, heart, chat, filter, share, warning, check, add) — алиасы. `wifi-off` в Core Icons нет, оставлен упрощённый глиф для иллюстрации «Нет интернета». В сборку прототипа попадают только иконки и иллюстрации, чьи имена встречаются в коде целой строкой (`scripts/icon-subset.mjs`); в `npm run dev` доступны все.
- **Токены** (`src/tokens/tokens.css`) — тема kolesa, светлая; значения сняты с переменных, привязанных к компонентам. Тёмной темы и Krisha пока нет.
- **Шрифт** — Golos Text из Google Fonts.

Правила:
- Новый компонент: папка `<Component>/index.tsx` + `styles.css`, экспорт в `index.ts`, запись в `scripts/build_manifest.py`, пример в витрине.
- Пропсы называем по смыслу, не копируем опечатки Figma (`Bage`, `Titile`, `Them`).
- Только токены, без хексов.

## Иллюстрации

`src/assets/illustrations/` — 39 ассетов из Figma «• Core Illustrations Kolesa» (wR7ojW1XjbqdmvdRd40LNS): 35 `plug-*` (400 = 150×108, 500 = 186×144) и 4 `illustration-place-*` для CategoryCard. Карта `illustrations` (имя → URL) и `illustrationNames` экспортируются из `core-ui`. Галерея — раздел `#illustrations` витрины.
Не выгружены (большой объём растра): фото категорий `mobile-*`, `plug-page-not-found-building-500`, растровые `plug-profile-*`, `plug-collections-empty-400`, `plug-favorites-properties/residential-complexes-empty-400`, `plug-video-verification-*-500`, `plug-status-*-500`. Нужны — экспортируй из Figma и положи в ту же папку под тем же именем.
