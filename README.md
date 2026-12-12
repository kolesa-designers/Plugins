# Плагины дизайнеров Kolesa Group

Маркетплейс плагинов Claude для дизайнеров Kolesa Group (`kolesa-designers`). Подключаешь его один раз, а потом ставишь из него нужные плагины.

## Плагины

| Плагин | Что делает | Установка |
|---|---|---|
| **Помогайка** (`pomogayka`) | UX-редактор: пишет, сокращает и проверяет тексты интерфейса (пуши, ЛС, экраны, ошибки, баннеры), переводит на казахский, сверяет с редполитикой Kolesa Group | `/plugin install pomogayka@kolesa-designers` |
| **Kolesa Design Buddy** (`kolesa-design-buddy`), бывший Prototype Kit | Помощник дизайнера по ДС: собирает кликабельный прототип из Figma-флоу на готовых компонентах Kolesa DS и Steppe, улучшает готовые прототипы, проверяет макет по ДС, вставляет в Figma экраны из Templates 2.0. Подробно — [plugins/kolesa-design-buddy](plugins/kolesa-design-buddy/README.md) | `/plugin install kolesa-design-buddy@kolesa-designers` |
| **Kolesa Horizontal Adapter** (`kolesa-horizontal-adapter`) | Адаптирует экран из Figma под разные устройства: Small, iPhone Duo внешний, Duo внутренний вертикальный и горизонтальный. Подробно — [plugins/kolesa-horizontal-adapter](plugins/kolesa-horizontal-adapter/README.md) | `/plugin install kolesa-horizontal-adapter@kolesa-designers` |

**Дизайнеру, который начинает впервые:** [docs/onboarding.md](docs/onboarding.md) — установка, обновления, публикация и первые запросы на одной странице.

## 1. Подключить маркетплейс (один раз)
В приложении Claude: Customize → Plugins → Add marketplace → `kolesa-designers/Plugins`.

Или в Claude Code:
```
/plugin marketplace add kolesa-designers/Plugins
```

## 2. Поставить плагин
В приложении: Customize → Plugins → маркетплейс `kolesa-designers` → выбери плагин → «Установить». Или командой из таблицы выше.

## Переезд Prototype Kit → Kolesa Design Buddy
Плагин Prototype Kit переименован в **Kolesa Design Buddy**. Раньше он ставился из `eclechenza/prototype-kit` (маркетплейс `kolesa-prototype-kit`). Тот маркетплейс больше не обновляется. Удали его в Customize → Plugins (вместе с ним уйдёт старый плагин), подключи этот маркетплейс и установи Kolesa Design Buddy. Или в Терминале:
```
claude plugin uninstall proto-kit@kolesa-prototype-kit
claude plugin marketplace remove kolesa-prototype-kit
claude plugin marketplace add kolesa-designers/Plugins
claude plugin install kolesa-design-buddy@kolesa-designers
```

## 3. Обновлять
Customize → Plugins → маркетплейс `kolesa-designers` → включи автообновление. Вручную:
```
claude plugin marketplace update kolesa-designers
claude plugin update <плагин>@kolesa-designers
```
Затем перезапусти приложение.

## Структура
```
.claude-plugin/marketplace.json        каталог всех плагинов маркетплейса
plugins/
  pomogayka/                           Помогайка
    .claude-plugin/plugin.json         описание плагина и версия
    skills/pomogayka/SKILL.md          сам скилл
    skills/pomogayka/references/       редполитика RU и KZ, форматы, правила Figma-плагина
  kolesa-design-buddy/                 Kolesa Design Buddy (бывший Prototype Kit)
    .claude-plugin/plugin.json         описание плагина и версия
    skills/                            собери прототип, улучши прототип, проверь макет по ДС, вставь шаблоны
    manifest/                          манифесты: ключ Figma → компонент кита (новая ДС, Steppe, шаблоны)
    kit/                               кит компонентов: React + Vite + TS
    scripts/                           генераторы манифестов (для мейнтейнера)
  kolesa-horizontal-adapter/          Kolesa Horizontal Adapter
    .claude-plugin/plugin.json         описание плагина и версия
    skills/adapt-screen/               адаптация экрана: порядок работы, шаблоны и правила iOS
    docs/                              договорённости с дизайнером
```

## Для мейнтейнера
- [CONTEXT.md](CONTEXT.md) — вводная для Claude, который правит репо без истории переписки: цели, решения, правила.
- [docs/setup.md](docs/setup.md) — как настроить подключения и интеграции: Figma, публикация на Vercel, GitHub, Google.
- [maintainers/knowledge.md](maintainers/knowledge.md) — рабочие заметки: находки и приёмы по ДС, Figma, Vercel.
- Claude с входом в GitHub сам пушит и мержит правку. Запасной путь, когда GitHub недоступен, — передача через Google-таблицу в папке Drive «Kolesa Claude Plugins / Kolesa Design Buddy»: там скилл [prepare-handoff](.claude/skills/prepare-handoff/SKILL.md) («подготовь передачу»), здесь — [pull-handoff](.claude/skills/pull-handoff/SKILL.md) («забери обновление»). Формат «файлы целиком» применяет `maintainers/handoff/apply_handoff.py`.
- Скиллы в `.claude/skills/` — только для мейнтейнера, в плагины не входят.

## Как добавить новый плагин
1. Создай папку `plugins/<id>/` с `.claude-plugin/plugin.json` (name, displayName, version, description) и скиллами в `skills/<скилл>/SKILL.md`.
2. Добавь строку в `plugins` в `.claude-plugin/marketplace.json` (`"source": "./plugins/<id>"`).
3. Добавь строку в таблицу «Плагины» выше.
4. Проверь: `claude plugin validate .`

## Как обновить плагин
Измени файлы в `plugins/<id>/` и подними `version` в его `plugin.json`: по версии Claude понимает, что пора обновиться.
