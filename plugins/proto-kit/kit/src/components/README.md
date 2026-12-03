# Компоненты кита

> Здесь только новая ДС. Легаси-ДС Steppe — отдельно в `../steppe/` (свой README и манифест `manifest/steppe.json`).

Пилот из 8 компонентов свёрстан по опубликованным библиотекам Figma (снято 03.12.2026).
Витрина: `npm run dev` → `/#kit`. Импорт: `import { Button, Cell, … } from './components'`.

| Компонент | Что покрыто | Расхождения и допущения |
|---|---|---|
| Badge | 3 размера, 13 цветов, пилюля, иконки, hint у Yellow | Blue-alt есть в мастере, но ещё не опубликован — добавлен заранее |
| Button | 7 Variant × 3 Priority, L/M/S/XS, hover/pressed, Loading, SubText | Сочетания, которых нет в Figma (Red/Yellow/Plus Secondary и т. п.), не стилизованы. Спиннер — CSS, не компонент Spinner |
| ButtonBar | vertical/horizontal, padded, divider, sticky | Добавлены reversed и третья кнопка из мастера ButtonGroup (ещё не опубликован) |
| Cell | S/M/L, Default/Secondary, title/subtitle/value/subValue, heavy, link, subtitle first, left/right слоты, counter, badge, divider | Disabled в Figma выглядит как Default — блокируем нажатие и приглушаем слоты. Правый слот: стрелка или свой узел |
| Input | M/S, Default/Active/Error/Disabled, плавающая подпись, required, hint, маски (card, iin, account, date, phone, number), unit, иконки, очистка | Active — это реальный фокус; `forceActive` для показа «как в макете». Цвет `text/disabled` не снят из Figma — подобран |
| ChipGroup | Chip и ChipSelect, xs/s, wrap/scroll, multiple/single/none, padded, count, иконка, бейдж | Оси hasPadding и Padding в Figma дублируют друг друга — в коде один `padded` |
| NavBar | iOS 44 / Android 56 / web 56, title/logo/none, description, inverse, back/close, иконки, текст-действие, фильтр со счётчиком | Лого — упрощённый текстовый знак вместо компонента Logo. Слот Language не сделан |
| ProductCard | Kolesa.kz: название, цена, платёж (BadgeLoan), фото со счётчиком, параметры, город, дата/просмотры/лайки, кнопки | Не из библиотек ДС: мастер не найден, снято с инстансов во флоу. Krisha/Avtoelon и бейджи (TopBadge, Archive, Note) не сделаны |
| TabBar | 2–5 вкладок, Default/Selected/Accent, подпись, счётчик | Цвет иконок взят из цвета подписи (переменные иконок не сняты) |

Общее:
- **Иконки** (`Icon`) — упрощённый набор, похожий на Core Icons. Настоящие SVG из библиотеки иконок ещё не перенесены.
- **Токены** (`src/tokens/tokens.css`) — тема kolesa, светлая; значения сняты с переменных, привязанных к компонентам. Тёмной темы и Krisha пока нет.
- **Шрифт** — Golos Text из Google Fonts.

Правила:
- Новый компонент: папка `<Component>/index.tsx` + `styles.css`, экспорт в `index.ts`, запись в `scripts/build_manifest.py`, пример в витрине.
- Пропсы называем по смыслу, не копируем опечатки Figma (`Bage`, `Titile`, `Them`).
- Только токены, без хексов.
