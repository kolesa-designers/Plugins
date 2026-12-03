# Прото-кит Kolesa DS

Плагин Claude Code для дизайнеров: собирает кликабельный прототип из Figma-флоу, **переиспользуя готовые компоненты дизайн-системы**, а не верстая их каждый раз заново.

> Статус: тестовый репозиторий. В ките две отдельные библиотеки: **новая ДС** (36 компонентов: пилотные 8, ProductCard, формы, мелкие элементы, баннеры, состояния и карточки, витрина `/#kit`) и **легаси Steppe** (8 компонентов + карточка объявления из Templates 2.0, витрина `/#kit-steppe`). Скилл — черновик.

## Что внутри

```
.claude-plugin/marketplace.json        каталог плагинов (через него подключают и обновляют)
plugins/proto-kit/
  .claude-plugin/plugin.json           описание плагина и версия
  skills/build-prototype/SKILL.md      скилл «собери прототип» (черновик)
  manifest/components.json             манифест новой ДС: ключ Figma → компонент кита и пропсы
  manifest/steppe.json                 манифест легаси-ДС Steppe (отдельно, чтобы удалить целиком)
  kit/                                 шаблон прототипа: React + Vite + TS
    src/components/, src/tokens/       новая ДС
    src/steppe/                        Steppe: компоненты, токены --st-*, иконки Tanba
scripts/build_manifest.py              генератор components.json (правим данные тут, не JSON руками)
scripts/build_steppe_manifest.py       генератор steppe.json
```

### Как это работает
1. Дизайнер даёт Claude ссылку на флоу в Figma и просит «собери прототип».
2. Скилл читает макет через Figma MCP и для каждого инстанса берёт ключ мастер-компонента.
3. По манифестам находит компонент кита и переводит варианты/свойства Figma в пропсы. Элемент Steppe рисуется Steppe-компонентом, элемент новой ДС — компонентом новой ДС, без подмены: прод ещё на Steppe, прототип должен быть похож на прод.
4. Чего нет в ките — верстает локально по макету и перечисляет это в отчёте.
5. Устаревшие (deprecated) компоненты и иконки в кит не переносятся: в прототипе рисуется актуальная замена, а дизайнер получает в отчёте список таких инстансов, чтобы заменить их в макете.

### Пилот новой ДС: 8 компонентов
Cell, Button, NavBar, Input, ButtonBar, TabBar, Badge, ChipGroup. Для каждого в манифесте: ключ набора из опубликованной библиотеки, оси вариантов, свойства, вложенные части, статусы по платформам (из таблицы «DS-Компоненты» на 03.12.2026) и предложенный API в коде.

### Steppe
Button, Label, Chips, Search field, Table cell, Navigation bar, Bottom app bar, Status bar — из «Steppe UI – Android library», самые частые во флоу «ИИ-ассистент». Card и ColumnCard — из «Templates 2.0» (продуктовые шаблоны на Steppe). Подробности и расхождения — `plugins/proto-kit/kit/src/steppe/README.md`.

![Steppe](docs/steppe-showcase.png)

### Допущения
- **Стек кита — React + Vite + TypeScript.** Выбран как самый простой для прототипов. Когда появится read-only доступ к репозиторию ДС, кит заменится на настоящие компоненты, а манифест (левая часть, Figma) и скилл останутся.
- **API в коде (`code.props`) — наше предложение**, не контракт ДС.
- Ключи взяты из **опубликованных** библиотек. Мастера местами ушли вперёд (ButtonBar → ButtonGroup, у Badge новый цвет Blue-alt) — после публикации ключи и оси нужно перечитать.

## Подключение (для дизайнера)

Нужен Claude Code (CLI, десктоп или VS Code) и доступ к этому репозиторию на GitHub.

```
/plugin marketplace add eclechenza/prototype-kit
/plugin install proto-kit@kolesa-proto-kit
```

Обновления: в `/plugin` → вкладка Marketplaces → `kolesa-proto-kit` → включить автообновление. Или вручную: `/plugin marketplace update kolesa-proto-kit`.

Пока репозиторий приватный, подключиться могут только те, у кого есть доступ к нему на GitHub (для фонового автообновления приватного репо Claude Code нужен токен в переменной `GITHUB_TOKEN`).

Для работы скилла также нужен подключённый Figma MCP.

## Как обновлять

- Манифест новой ДС: правка в `scripts/build_manifest.py` → `python3 scripts/build_manifest.py` → коммит.
- Манифест Steppe: правка в `scripts/build_steppe_manifest.py` → `python3 scripts/build_steppe_manifest.py`.
- После заметных изменений поднимай `version` в `plugin.json` и `marketplace.json` — по версии Claude Code понимает, что пора обновить.
