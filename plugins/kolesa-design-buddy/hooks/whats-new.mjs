#!/usr/bin/env node
// Хук SessionStart: после обновления плагина подсказывает Claude коротко рассказать
// дизайнеру, что нового. Какую версию дизайнер уже видел — в ~/.kolesa-design-buddy/seen-version.
// Версия та же — молчит. Любая ошибка — молчит: хук не должен мешать работе.

import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { homedir } from 'node:os'
import { fileURLToPath } from 'node:url'

const MAX_VERSIONS = 3

// "0.34.0" → [0, 34, 0]; a > b → положительное число.
const parse = v => String(v).split('.').map(n => parseInt(n, 10) || 0)
const cmp = (a, b) => {
  const x = parse(a), y = parse(b)
  for (let i = 0; i < Math.max(x.length, y.length); i++) {
    if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) - (y[i] || 0)
  }
  return 0
}

try {
  const root = process.env.CLAUDE_PLUGIN_ROOT || join(dirname(fileURLToPath(import.meta.url)), '..')
  const version = JSON.parse(readFileSync(join(root, '.claude-plugin', 'plugin.json'), 'utf8')).version
  const stateDir = join(homedir(), '.kolesa-design-buddy')
  const stateFile = join(stateDir, 'seen-version')
  const seen = existsSync(stateFile) ? readFileSync(stateFile, 'utf8').trim() : ''
  if (seen && cmp(version, seen) <= 0) process.exit(0)

  // Записи новее увиденной версии (если версии не было — только последняя).
  const whatsnew = readFileSync(join(root, 'WHATSNEW.md'), 'utf8')
  const entries = [...whatsnew.matchAll(/^## (\S+) — \S+\n([\s\S]*?)(?=^## |$(?![\s\S]))/gm)]
    .map(m => ({ version: m[1], text: m[2].trim() }))
    .filter(e => seen ? cmp(e.version, seen) > 0 && cmp(e.version, version) <= 0 : e.version === version)
    .slice(0, MAX_VERSIONS)

  mkdirSync(stateDir, { recursive: true, mode: 0o700 })
  writeFileSync(stateFile, version + '\n')
  if (!entries.length) process.exit(0)

  const notes = entries.map(e => `${e.version}:\n${e.text}`).join('\n\n')
  const context = [
    seen
      ? `Плагин Kolesa Design Buddy обновился до версии ${version} (была ${seen}).`
      : `Kolesa Design Buddy ${version} впервые запущен с подсказками «что нового» на этом компьютере (только что установлен или обновлён).`,
    'В начале первого ответа в этом чате коротко, 1–3 строками, расскажи дизайнеру, что нового, и добавь, что весь список возможностей — по вопросу «Что ты умеешь?»:',
    'по-русски, на «ты», простыми словами, без номеров PR, путей и имён файлов. Потом отвечай на его сообщение как обычно.',
    'Список изменений:',
    notes,
  ].join('\n')
  process.stdout.write(JSON.stringify({
    hookSpecificOutput: { hookEventName: 'SessionStart', additionalContext: context },
  }))
} catch {
  process.exit(0)
}
