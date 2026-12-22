# Steppe — легаси-ДС в ките

Прод ещё на Steppe, поэтому элементы Steppe в прототипах рисуем **Steppe-компонентами как есть**, без замены на новую ДС.
Библиотека полностью отделена от новой ДС: своя папка, свои токены (`tokens.css`, префикс `--st-`, шрифт Roboto),
свои иконки (`Icon.tsx` + `tanbaIcons.ts` — все 528 актуальных иконок Tanba, SVG из Figma), свои классы `.st-*`, свой манифест `manifest/steppe.json`.

Источник: «Steppe UI – Android library» (`IyKuX1yl4gMbB59t9RwZS8`), токены — «Steppe tokens», иконки — «Tanba icons». Снято 03.12.2026.
Импорт: `import * as Steppe from './steppe'` → `<Steppe.Button … />`. Витрина: `/#kit-steppe`.

| Компонент | Что покрыто | Расхождения и допущения |
|---|---|---|
| Button | XL/L/M/S, 5 Color × 4 Priority, Text / 2 строки / с иконкой / иконка, Disabled, Loading, нажатие | Yellow Primary в мастере залит accent/default — считаем ошибкой мастера, в ките жёлтая. Red Kaspi и White — только сочетания из Figma |
| Label | 2XS/XS, Primary/Secondary, 7 типов, иконка | Neutral-accent = Neutral (в мастере одинаковые цвета) |
| Chips | Chip: выбран/нет, левая/правая иконка, нажатие; `Chips` — ряд со скроллом | Группы в Figma нет — обёртка для удобства |
| SearchField | пустое/заполненное, фокус, очистка | — |
| TableCell | S/L, слева иконка/картинка 32/40, 3 вида текста, 13 вариантов справа, разделители | Toggle, Checkbox, Radio — упрощённые (отдельные компоненты Steppe не свёрстаны) |
| NavigationBar | заголовок/подзаголовок, лого, назад/закрыть/закрыть справа, до 3 иконок, ссылка, фильтр, сортировка, verified, поиск, статус-бар | Лого — текстовый знак. Варианты avtoelon не сделаны |
| BottomAppBar | Kolesa/Krisha/Avtoelon, 4 вкладки + «Подать», бейджи точка/число | — |
| StatusBar | Android, Light/Dark | Иконки сети упрощены |
| Card, ColumnCard | Из «Templates 2.0» (шаблоны на Steppe): Base, Gold, Premium, VIP, Column card (default/inverse/backing), скелетон, платёж, лейблы, кнопки | Иконки услуг — цветные кружки; иконка «История авто» — заглушка |

Не в ките: Keyboard — системная, не рисуем. ProductCard — не Steppe (Golos, токены новой ДС), лежит в новой ДС.
iOS-версия Steppe не снята.

Когда Steppe уйдёт: удалить `kit/src/steppe/`, `manifest/steppe.json`, `manifest/steppe-web.json`, `scripts/build_steppe_manifest.py`, `scripts/build_steppe_web_manifest.py`
и две строки с `SteppeShowcase` в `kit/src/App.tsx`.

## Типографика, тени, иконки (v0.12.0)
- 24 текстовых стиля: токен `--st-type-<стиль>-<semibold|regular>` и класс `.st-text-<стиль>-<semibold|regular>`.
  Стили: h1 34/56, h2 24/36, h3 20/32, subtitle 18/28, headline 17/22, body-1 16/24, body-1-lh22 16/22, body-2 14/24, body-2-lh22 14/22, caption 13/20, caption-lh18 13/18, caption-2 11/20.
  «Semibold» в Steppe — Roboto Medium (500); исключение Headline Semibold — Roboto SemiBold (600).
- 32 тени (effect styles): `--st-shadow-<цвет>-<blur>-<прозрачность>`, все drop shadow `0 2px <blur>`. «Blue/10px - 30%» → `--st-shadow-blue-10-30`.
- Иконки: `<Steppe.Icon name="like-fill" />`. Имя — без группы, нижний регистр; `Transport/moto=fill` → `moto-fill`, кириллическая «с» в именах (`сalendar`, `reсtangle`, `*-сrop-*`) заменена латинской. 41 многоцветная иконка хранит свои цвета (проп `color` на неё не действует), `combo` — 178×24.
  `check` (простая галка) и `placeholder` — глифы кита, в Tanba их нет. Витрина: `/#kit-steppe` → Icons.

## Формы (v0.13.0)
Checkbox (+TextCheckbox через `label`), Radio / RadioGroup (`checkmark` — вариант с галкой), Toggle, Input (`type` line|textarea; Type=2 in 1 → `InputRange`), ResetButton, RoundButton, ButtonContainer.
- Pressed, Focused, Filled и кадры анимации Toggle — реальное состояние, не пропсы.
- Input: при фокусе и непустом значении справа Reset button; в Error справа `alert-fill`, пока поле не в фокусе.
- Отклонение: в мастере Input контейнер 44 px при паддинге 12 — в ките паддинг 10/12, высота 44.

## Обратная связь (v0.14.0)
Badge, Banner, Toast, Tooltip, Dialog (+ Backdrop), Loading, Skeleton.
- Фоны Banner Success/Error/Warning (#e8f8ea, #ffebea, #fff1e6) и зелёная иконка Toast Success (#5ecc68) в мастере — хексы без токенов, перенесены как есть.
- Toast(depricated) и .Toast base(depricated) не переносим.
- Тень Dialog/Toast — `--st-shadow-black-10-30` (в мастере drop shadow 10).

## Навигация и контейнеры (v0.15.0)
Tab / TabGroup, SegmentedControl, HorizontalSteps, VerticalStep / VerticalSteps, BottomSheet (+ BottomSheetHeader, `overlay` = Bottomsheet-wrapper), Image, ProjectLogo, Backdrop.
- ProjectLogo — настоящие SVG из «Project logo» (одноцветные: Light/Yellow — тёмные, Blue/Dark — белые). NavigationBar `logo` теперь рисует их же вместо текстового знака.
- Классы Tab — `.st-pill*` (`.st-tab*` занят вкладками Bottom app bar).
- Segmented control Type=Depricated не воспроизводим.
- Фон выбранного Tab (#e9f2fd) — хекс мастера без токена.

## Что из Steppe UI Android library не в ките
- Keyboard (системная, не рисуем), deprecated-компоненты и иконки, Navigation bar варианты avtoelon (Settings/Search/Dropdown).

## Веб (v0.49.0)
Источник: «Steppe UI – Web – desktop library» (`8ANm3pItKSJznoj71tYHOD`), снято 21.12.2026. Манифест — `manifest/steppe-web.json` (29 компонентов, ключи свои).
Компоненты те же, что у Android; веб включается темой `web.css`: `<html data-ds="steppe-web">` на весь прототип или `<Steppe.Web>` на часть экрана. Витрина — `/#kit-steppe-web`.
- Шрифт Open Sans; Semibold — 600 (в Android Roboto Medium 500). Размеры и межстрочные 24 стилей те же.
- Hover и Focus: Button (все цвета и приоритеты), Chips. Focus = цвета Hover + кольцо `--st-focus-ring` (в мастере Focus layer, кольцо accent/container-default) — приближение.
- Hover-токены сняты с заливок мастера: accent/hover, accent/container-hover, alt-accent/hover, success/hover, brand-kaspi/hover, neutral/container-hover.
- Button `size="2xl"` (56, = xl Android), Chip `size="s"` (32) и `disabled`.
- В Figma мастера Button у Hover и Focus заливки местами переставлены (Blue Primary Hover = accent/default, Focus = accent/hover) — в ките оба состояния рисуют hover-цвет.
- `Select` (v0.52.0): Single / Multiselect, Searchable (печать фильтрует список), Compact (через запятую) или чипсы S с крестиком (Chips group), Label + Required, Supporting / Error text, Disabled, Dropdown position bottom / top. Обводка поля stroke/neutral-soft → accent/default при наведении и открытом списке. Список поверх контента, отступ 4.
- `Dropdown` — список Select отдельно: строки Table cell L (заголовок, подзаголовок, Checkbox в мультиселекте), разделитель сверху со второй строки, Loading (Loading S), Empty («Ничего не найдено»), до 10 строк, дальше прокрутка. Наведение на строку — state layer (приближение до KDB-090).
- `SearchField` в вебе: фон bg/surface/3 (`--st-bg-surface-3`), наведение neutral/container-hover, без боковых полей 16; `buttonText` — кнопка L Primary справа; `recent` / `recommend` — подсказки Search result под полем при фокусе (иконки clock / search, отступ 8).
- Не в ките: Hover у Table cell, Checkbox, Radio, Toggle, Input, Tab (у Tab наведение было и раньше).
