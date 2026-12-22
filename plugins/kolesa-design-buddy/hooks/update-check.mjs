#!/usr/bin/env node
// Напоминание об обновлении. Первая за день команда плагина → сверяем установленную
// версию со свежей на GitHub. Отстала — подсказываем Claude одной строкой предложить
// обновление в конце ответа. Свежая — молчим. Сам хук ничего не обновляет.
//
//   prompt — дизайнер набрал «/kolesa-design-buddy:<команда>» (UserPromptSubmit)
//   skill  — Claude запустил команду плагина сам (PostToolUse, инструмент Skill)
//
// Когда проверяли, помним в ~/.kolesa-design-buddy/update-check.json. Нет сети —
// следующая попытка не раньше чем через час. Любая ошибка — молчим: хук не должен
// мешать работе. Выключить: файл ~/.kolesa-design-buddy/no-update-check.

import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { homedir } from 'node:os'
import { fileURLToPath } from 'node:url'
import { execFileSync } from 'node:child_process'

const PLUGIN = 'kolesa-design-buddy'
const URL_LATEST = process.env.KDB_UPDATE_URL ||
  'https://raw.githubusercontent.com/kolesa-designers/Plugins/main/plugins/kolesa-design-buddy/.claude-plugin/plugin.json'
const RETRY_MS = 60 * 60 * 1000
const VERSION = /^\d+\.\d+\.\d+$/

const home = process.env.KDB_STATS_HOME || join(homedir(), '.kolesa-design-buddy')
const stateFile = join(home, 'update-check.json')
const root = process.env.CLAUDE_PLUGIN_ROOT || join(dirname(fileURLToPath(import.meta.url)), '..')

const readJson = f => { try { return JSON.parse(readFileSync(f, 'utf8')) || {} } catch { return {} } }

// День по часам компьютера: «сегодня» дизайнера, а не UTC.
function today() {
  const d = new Date()
  return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-')
}

function isNewer(a, b) {
  const x = a.split('.').map(Number), y = b.split('.').map(Number)
  for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] > y[i]
  return false
}

// Команда этого плагина или ''. Имя без префикса считаем своим, если такой скилл есть.
function ourCommand(input, mode) {
  const raw = mode === 'prompt'
    ? String(input.prompt || '').trim().match(/^\/([\w:-]+)/)?.[1]
    : input.tool_input?.skill || input.tool_input?.command
  if (!raw) return ''
  const name = String(raw).trim().replace(/^\//, '')
  const [plugin, cmd] = name.includes(':') ? name.split(':', 2) : [PLUGIN, name]
  return plugin === PLUGIN && readdirSync(join(root, 'skills')).includes(cmd) ? cmd : ''
}

async function latestVersion() {
  let text
  try {
    const r = await fetch(URL_LATEST, { signal: AbortSignal.timeout(3000) })
    if (!r.ok) throw new Error(String(r.status))
    text = await r.text()
  } catch {
    // За прокси (облачные чаты) fetch в Node сеть не видит, а curl видит.
    text = execFileSync('curl', ['-fsS', '--max-time', '3', URL_LATEST],
      { encoding: 'utf8', timeout: 4000, stdio: ['ignore', 'pipe', 'ignore'] })
  }
  const v = JSON.parse(text).version
  if (!VERSION.test(v)) throw new Error('version')
  return v
}

async function main() {
  const mode = process.argv[2]
  if (existsSync(join(home, 'no-update-check'))) return
  const cmd = ourCommand(JSON.parse(readFileSync(0, 'utf8') || '{}'), mode)
  // «Обнови плагин» сверяет версию сам.
  if (!cmd || cmd === 'update-plugin') return

  const state = readJson(stateFile)
  if (state.checked === today()) return
  if (state.failedAt && Math.abs(Date.now() - state.failedAt) < RETRY_MS) return

  const current = readJson(join(root, '.claude-plugin', 'plugin.json')).version
  if (!VERSION.test(current)) return

  mkdirSync(home, { recursive: true, mode: 0o700 })
  let latest
  try { latest = await latestVersion() } catch {
    writeFileSync(stateFile, JSON.stringify({ ...state, failedAt: Date.now() }))
    return
  }
  writeFileSync(stateFile, JSON.stringify({ checked: today(), latest }))
  if (!isNewer(latest, current)) return

  const text = [
    `Kolesa Design Buddy: вышла версия ${latest}, у дизайнера ${current}.`,
    'Задачу не откладывай и не прерывай: сделай её как обычно на текущей версии.',
    `В конце ответа добавь одну строку: «Вышла новая версия Buddy — ${latest}, у тебя ${current}. Обновить?»`,
    'Согласится — запусти скилл kolesa-design-buddy:update-plugin. Без согласия ничего не обновляй и в этом чате больше не напоминай.',
  ].join('\n')
  process.stdout.write(JSON.stringify({
    hookSpecificOutput: {
      hookEventName: mode === 'prompt' ? 'UserPromptSubmit' : 'PostToolUse',
      additionalContext: text,
    },
  }))
}

// Без process.exit: он может оборвать вывод в stdout.
try { await main() } catch {}
