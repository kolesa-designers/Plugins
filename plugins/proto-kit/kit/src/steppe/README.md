# Steppe — легаси-ДС в ките

Прод ещё на Steppe, поэтому элементы Steppe в прототипах рисуем **Steppe-компонентами как есть**, без замены на новую ДС.
Библиотека полностью отделена от новой ДС: своя папка, свои токены (`tokens.css`, префикс `--st-`, шрифт Roboto),
свои иконки (`Icon.tsx`, контуры из Tanba icons), свои классы `.st-*`, свой манифест `manifest/steppe.json`.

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

Когда Steppe уйдёт: удалить `kit/src/steppe/`, `manifest/steppe.json`, `scripts/build_steppe_manifest.py`
и две строки с `SteppeShowcase` в `kit/src/App.tsx`.
