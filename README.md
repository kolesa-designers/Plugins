# Плагины дизайнеров Kolesa Group

Маркетплейс плагинов Claude для дизайнеров Kolesa Group (`kolesa-designers`). Подключаешь его один раз, а потом ставишь из него нужные плагины.

## Плагины

| Плагин | Что делает | Установка |
|---|---|---|
| **Помогайка** (`pomogayka`) | UX-редактор: пишет, сокращает и проверяет тексты интерфейса (пуши, ЛС, экраны, ошибки, баннеры), переводит на казахский, сверяет с редполитикой Kolesa Group | `/plugin install pomogayka@kolesa-designers` |

## 1. Подключить маркетплейс (один раз)
В приложении Claude: Customize → Plugins → Add marketplace → `kolesa-designers/Plugins`.

Или в Claude Code:
```
/plugin marketplace add kolesa-designers/Plugins
```

## 2. Поставить плагин
В приложении: Customize → Plugins → маркетплейс `kolesa-designers` → выбери плагин → «Установить». Или командой из таблицы выше.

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
```

## Как добавить новый плагин
1. Создай папку `plugins/<id>/` с `.claude-plugin/plugin.json` (name, displayName, version, description) и скиллами в `skills/<скилл>/SKILL.md`.
2. Добавь строку в `plugins` в `.claude-plugin/marketplace.json` (`"source": "./plugins/<id>"`).
3. Добавь строку в таблицу «Плагины» выше.
4. Проверь: `claude plugin validate .`

## Как обновить плагин
Измени файлы в `plugins/<id>/` и подними `version` в его `plugin.json`: по версии Claude понимает, что пора обновиться.
