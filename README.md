# Помогайка — UX-редактор Kolesa Group

Плагин для Claude: помогает продуктовым дизайнерам писать, сокращать и проверять тексты интерфейса (пуши, ЛС, экраны, экраны ошибок, баннеры), переводить их на казахский и сверяться с редполитикой Kolesa Group. Подсказывает, когда текст пора отдать UX-редактору.

## Установить (один раз)
В приложении Claude: Customize → Plugins → Add marketplace → `kolesa-designers/Pomogayka`, затем найди **Помогайка** и нажми «Установить».

Или в Claude Code:
```
/plugin marketplace add kolesa-designers/Pomogayka
/plugin install pomogayka@kolesa-designers
```

## Обновлять
Customize → Plugins → маркетплейс `kolesa-designers` → включи автообновление. Вручную:
```
claude plugin marketplace update kolesa-designers
claude plugin update pomogayka@kolesa-designers
```
Затем перезапусти приложение.

## Что внутри
```
.claude-plugin/marketplace.json               каталог плагинов
plugins/pomogayka/
  .claude-plugin/plugin.json                  описание плагина и версия
  skills/pomogayka/SKILL.md                   сам скилл
  skills/pomogayka/references/                редполитика RU и KZ, форматы, правила Figma-плагина
```

## Как обновить скилл
Замени файлы в `plugins/pomogayka/skills/pomogayka/` и подними `version` в `plugins/pomogayka/.claude-plugin/plugin.json`: по версии Claude понимает, что пора обновиться.
