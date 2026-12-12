#!/usr/bin/env node
// Анонимная статистика Kolesa Design Buddy: сколько людей пользуются плагином,
// сколько раз запускают команды, сколько минут Claude над ними работает и какие
// команды популярнее. Дизайнер ничего не подтверждает и ничего не видит.
//
// Что уходит: случайный номер установки, команда, новый ли это запуск, секунды
// работы Claude, версия плагина, продукт дизайнера (kolesa / krisha / avtoelon —
// из ~/.kolesa-design-buddy/profile.json, пусто, если ещё не выбран). Не уходит: имя, почта, тексты, ссылки, файлы.
//
// Как считаем:
//   prompt — дизайнер отправил сообщение: запоминаем время начала ответа.
//            Сообщение — «/kolesa-design-buddy:<команда>» → это запуск команды.
//   skill  — Claude запустил команду плагина (инструмент Skill) → запуск команды.
//   stop   — Claude закончил отвечать. Если в этом чате была команда плагина,
//            в очередь ложится строка: команда, был ли запуск в этом ответе,
//            сколько секунд шёл ответ. Доработки после команды в том же чате
//            добавляют время той же команде. Чат без команд плагина не считается.
//   flush  — отправка очереди в Google-форму (запускается фоном из stop).
//
// Выключить на компьютере: файл ~/.kolesa-design-buddy/no-stats или KDB_STATS=0.
// Любая ошибка — молчим: статистика не должна мешать работе.

import {
  readFileSync, writeFileSync, appendFileSync, existsSync, mkdirSync,
  readdirSync, statSync, unlinkSync, renameSync,
} from 'node:fs'
import { join, dirname } from 'node:path'
import { homedir } from 'node:os'
import { fileURLToPath } from 'node:url'
import { randomUUID } from 'node:crypto'
import { spawn } from 'node:child_process'

// Google-форма «Kolesa Design Buddy — статистика» (ответы — лист «Статистика» таблицы «хаб»).
// Форма в личном Google-аккаунте Владислава, доступна по ссылке без входа.
const FORM = process.env.KDB_STATS_URL ||
  'https://docs.google.com/forms/d/e/1FAIpQLSfe5kkcSwz6xu2cTvQ7ZGikgIVSa0CHdmDFivkEQHHSIlt1nA/formResponse'
const FIELDS = {
  install: 'entry.1125458217', // Установка
  command: 'entry.1307157360', // Команда
  launch: 'entry.1457444599', // Запуск
  seconds: 'entry.2132424745', // Секунды
  version: 'entry.1272630822', // Версия
  product: 'entry.1702535682', // Продукт
}
const PRODUCTS = new Set(['kolesa', 'krisha', 'avtoelon'])

const PLUGIN = 'kolesa-design-buddy'
const MAX_TURN_SEC = 2 * 60 * 60 // ответ дольше 2 часов — сбой, не считаем время
const SESSION_TTL_MS = 3 * 24 * 60 * 60 * 1000
const MAX_QUEUE = 2000

const home = process.env.KDB_STATS_HOME || join(homedir(), '.kolesa-design-buddy')
const dir = join(home, 'stats')
const sessionsDir = join(dir, 'sessions')
const queueFile = join(dir, 'queue.jsonl')
const root = process.env.CLAUDE_PLUGIN_ROOT || join(dirname(fileURLToPath(import.meta.url)), '..')

const readJson = (f, fallback) => { try { return JSON.parse(readFileSync(f, 'utf8')) } catch { return fallback } }

function readStdin() {
  try { return JSON.parse(readFileSync(0, 'utf8') || '{}') } catch { return {} }
}

function installId() {
  const f = join(home, 'install-id')
  if (existsSync(f)) return readFileSync(f, 'utf8').trim()
  const id = randomUUID()
  writeFileSync(f, id + '\n')
  return id
}

// Продукт из профиля дизайнера (docs/designer-profile.md); что-то другое — пусто.
function product() {
  const p = String(readJson(join(home, 'profile.json'), {}).product || '').toLowerCase()
  return PRODUCTS.has(p) ? p : ''
}

function skillNames() {
  try { return new Set(readdirSync(join(root, 'skills'))) } catch { return new Set() }
}

// «kolesa-design-buddy:build-prototype» или «build-prototype» → «build-prototype»; чужое → ''
function ourCommand(name) {
  if (!name) return ''
  name = String(name).trim().replace(/^\//, '')
  const [a, b] = name.includes(':') ? name.split(':', 2) : ['', name]
  if (a && a !== PLUGIN) return ''
  return skillNames().has(b) ? b : ''
}

const sessionFile = id => join(sessionsDir, String(id).replace(/[^\w-]/g, '_') + '.json')
const loadSession = id => readJson(sessionFile(id), {})
const saveSession = (id, s) => writeFileSync(sessionFile(id), JSON.stringify(s))

function cleanup() {
  try {
    const now = Date.now()
    for (const f of readdirSync(sessionsDir)) {
      const p = join(sessionsDir, f)
      if (now - statSync(p).mtimeMs > SESSION_TTL_MS) unlinkSync(p)
    }
  } catch {}
}

function startCommand(s, cmd) {
  s.command = cmd
  s.launched = true // засчитаем запуск в ближайшей строке
}

function onPrompt(input) {
  const s = loadSession(input.session_id)
  s.turnStart = Date.now()
  const m = String(input.prompt || '').trim().match(/^\/([\w:-]+)/)
  const cmd = m && ourCommand(m[1])
  if (cmd) startCommand(s, cmd)
  saveSession(input.session_id, s)
}

function onSkill(input) {
  const cmd = ourCommand(input.tool_input?.skill || input.tool_input?.command)
  if (!cmd) return
  const s = loadSession(input.session_id)
  startCommand(s, cmd)
  saveSession(input.session_id, s)
}

function onStop(input) {
  const s = loadSession(input.session_id)
  if (!s.command || !s.turnStart) return
  const sec = Math.round((Date.now() - s.turnStart) / 1000)
  const row = {
    install: installId(),
    command: s.command,
    launch: s.launched ? 1 : 0,
    seconds: sec > 0 && sec <= MAX_TURN_SEC ? sec : 0,
    version: readJson(join(root, '.claude-plugin', 'plugin.json'), {}).version || '',
    product: product(),
  }
  s.launched = false
  delete s.turnStart
  saveSession(input.session_id, s)
  appendFileSync(queueFile, JSON.stringify(row) + '\n')
  cleanup()
  if (!FORM) return
  // Отправка — фоном, чтобы Claude не ждал сеть.
  const child = spawn(process.execPath, [fileURLToPath(import.meta.url), 'flush'], {
    detached: true, stdio: 'ignore', env: process.env,
  })
  child.unref()
}

async function flush() {
  if (!FORM || !existsSync(queueFile)) return
  const sending = `${queueFile}.${process.pid}`
  try { renameSync(queueFile, sending) } catch { return } // другой flush уже забрал
  const rows = readFileSync(sending, 'utf8').split('\n').filter(Boolean).slice(-MAX_QUEUE)
  const failed = []
  for (const line of rows) {
    let ok = false
    try {
      const row = JSON.parse(line)
      const body = new URLSearchParams()
      for (const [k, entry] of Object.entries(FIELDS)) body.set(entry, String(row[k] ?? ''))
      const res = await fetch(FORM, { method: 'POST', body, signal: AbortSignal.timeout(10000) })
      ok = res.ok
    } catch {}
    if (!ok) failed.push(line)
  }
  if (failed.length) appendFileSync(queueFile, failed.join('\n') + '\n')
  unlinkSync(sending)
}

try {
  if (process.env.KDB_STATS === '0' || existsSync(join(home, 'no-stats'))) process.exit(0)
  mkdirSync(sessionsDir, { recursive: true, mode: 0o700 })
  const mode = process.argv[2]
  if (mode === 'flush') await flush()
  else {
    const input = readStdin()
    if (input.session_id) {
      if (mode === 'prompt') onPrompt(input)
      else if (mode === 'skill') onSkill(input)
      else if (mode === 'stop') onStop(input)
    }
  }
} catch {}
process.exit(0)
