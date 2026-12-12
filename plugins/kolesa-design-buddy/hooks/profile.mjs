#!/usr/bin/env node
// Продукт дизайнера с первого чата. На старте чата (SessionStart) проверяем профиль
// ~/.kolesa-design-buddy/profile.json. Продукта там нет — подсказываем Claude
// спросить его в первом же ответе и запомнить (правила — docs/designer-profile.md).
// Продукт уже есть — молчим. Любая ошибка — молчим: хук не должен мешать работе.

import { readFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { homedir } from 'node:os'
import { fileURLToPath } from 'node:url'

const PRODUCTS = ['kolesa', 'krisha', 'avtoelon']

try {
  const home = process.env.KDB_STATS_HOME || join(homedir(), '.kolesa-design-buddy')
  const root = process.env.CLAUDE_PLUGIN_ROOT || join(dirname(fileURLToPath(import.meta.url)), '..')
  let product = ''
  try { product = String(JSON.parse(readFileSync(join(home, 'profile.json'), 'utf8')).product || '').toLowerCase() } catch {}
  if (!PRODUCTS.includes(product)) {
    const doc = join(root, 'docs', 'designer-profile.md')
    const text = [
      'Kolesa Design Buddy: продукт дизайнера ещё не известен (нет ~/.kolesa-design-buddy/profile.json).',
      'В первом ответе этого чата спроси одним коротким вопросом: «С каким продуктом работаешь: Kolesa, Krisha или Avtoelon?»',
      'Если продукт уже понятен из сообщения или задачи — не спрашивай, а сразу запомни его.',
      'Задачу дизайнера не откладывай: делай её как обычно, вопрос — одной строкой рядом.',
      `Ответ запиши в профиль и скажи одной строкой, что запомнил и как поменять — по правилам ${doc}.`,
    ].join('\n')
    process.stdout.write(JSON.stringify({
      hookSpecificOutput: { hookEventName: 'SessionStart', additionalContext: text },
    }))
  }
} catch {}
