#!/usr/bin/env node
// Настройка токена Vercel для публикации прототипов. Значение токена никогда не печатает.
//
//   node setup-vercel.mjs status   — где лежит токен (тем же порядком, что ищет deploy.mjs)
//   node setup-vercel.mjs create   — создать ~/.kolesa-design-buddy/vercel.json с заглушкой
//                                    { "token": "…" }, если файла ещё нет (существующий не трогает)
//   node setup-vercel.mjs check    — найти токен и спросить у Vercel, рабочий ли он
//
// Выход (строки KEY=value):
//   VERCEL_TOKEN_FROM=<путь|env|none>      — откуда взят токен
//   VERCEL_TOKEN_PLACEHOLDER=1             — в файле ещё заглушка, токен не вставлен
//   VERCEL_TOKEN_FILE=<путь>               — файл, который создан или уже был (create)
//   VERCEL_TOKEN_CREATED=1                 — файл создан сейчас (create)
//   VERCEL_TOKEN_OK=1                      — Vercel принял токен (check)
//   VERCEL_TOKEN_BAD=<код HTTP>            — Vercel отказал: токен неверный или отозван (check)
//   VERCEL_NETWORK_ERROR=<текст>           — нет доступа к api.vercel.com (check)
// Код 0 — всё хорошо; 2 — токена нет или заглушка; 3 — токен не принят; 1 — сеть или ошибка.

import { readFileSync, writeFileSync, existsSync, mkdirSync, chmodSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { homedir } from 'node:os'
import { spawnSync } from 'node:child_process'

// За корпоративным прокси встроенный fetch Node не ходит через HTTPS_PROXY сам.
const proxyEnv = ['HTTPS_PROXY', 'https_proxy', 'HTTP_PROXY', 'http_proxy'].some(k => process.env[k])
if (proxyEnv && !process.env.NODE_USE_ENV_PROXY) {
  const r = spawnSync(process.execPath, process.argv.slice(1), {
    stdio: 'inherit',
    env: { ...process.env, NODE_USE_ENV_PROXY: '1', NODE_NO_WARNINGS: '1' },
  })
  process.exit(r.status ?? 1)
}

const PLACEHOLDER = '…'
const HOME_DIR = join(homedir(), '.kolesa-design-buddy')
const HOME_FILE = join(HOME_DIR, 'vercel.json')

function readJson(p) {
  try { return JSON.parse(readFileSync(p, 'utf8')) } catch { return null }
}

// Тот же порядок, что в deploy.mjs. Заглушку запоминаем, но ищем дальше.
function find() {
  const env = process.env.PROTO_KIT_VERCEL_TOKEN || process.env.VERCEL_TOKEN
  if (env) return { token: env, from: 'env' }
  const candidates = []
  for (let dir = process.cwd(); ; dir = dirname(dir)) {
    candidates.push(join(dir, '.proto-kit-vercel.json'))
    if (dirname(dir) === dir) break
  }
  candidates.push(HOME_FILE, join(homedir(), '.proto-kit', 'vercel.json'))
  let placeholder = null
  for (const p of candidates) {
    const j = existsSync(p) && readJson(p)
    const t = typeof j?.token === 'string' ? j.token.trim() : ''
    if (!t) continue
    if (t === PLACEHOLDER || t === '...') { placeholder = placeholder || p; continue }
    return { token: t, team: j.team, from: p }
  }
  return placeholder ? { from: placeholder, placeholder: true } : null
}

function report(found) {
  console.log(`VERCEL_TOKEN_FROM=${found ? found.from : 'none'}`)
  if (found?.placeholder) console.log('VERCEL_TOKEN_PLACEHOLDER=1')
}

const cmd = process.argv[2] || 'status'

if (cmd === 'status') {
  const f = find()
  report(f)
  process.exit(f && !f.placeholder ? 0 : 2)
}

if (cmd === 'create') {
  mkdirSync(HOME_DIR, { recursive: true, mode: 0o700 })
  let created = false
  if (!existsSync(HOME_FILE)) {
    writeFileSync(HOME_FILE, `{ "token": "${PLACEHOLDER}" }\n`, { mode: 0o600 })
    created = true
  }
  try { chmodSync(HOME_FILE, 0o600) } catch {}
  console.log(`VERCEL_TOKEN_FILE=${HOME_FILE}`)
  if (created) console.log('VERCEL_TOKEN_CREATED=1')
  process.exit(0)
}

if (cmd === 'check') {
  const f = find()
  report(f)
  if (!f || f.placeholder) process.exit(2)
  const url = new URL('https://api.vercel.com/v2/user')
  if (f.team) url.searchParams.set(f.team.startsWith('team_') ? 'teamId' : 'slug', f.team)
  try {
    const res = await fetch(url, { headers: { Authorization: `Bearer ${f.token}` } })
    if (res.ok) { console.log('VERCEL_TOKEN_OK=1'); process.exit(0) }
    console.log(`VERCEL_TOKEN_BAD=${res.status}`)
    process.exit(3)
  } catch (e) {
    console.log(`VERCEL_NETWORK_ERROR=${(e.cause?.code || e.message || e).toString().slice(0, 120)}`)
    process.exit(1)
  }
}

console.error(`Неизвестная команда: ${cmd}. Есть status, create, check.`)
process.exit(1)
