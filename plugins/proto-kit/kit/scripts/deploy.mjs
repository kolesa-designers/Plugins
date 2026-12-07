#!/usr/bin/env node
// Публикует share/index.html на Vercel и печатает публичную ссылку.
//
//   npm run deploy                 # имя проекта = поле "name" из package.json
//   npm run deploy -- --name ai-assistant
//
// Токен (по порядку):
//   1. переменная окружения PROTO_KIT_VERCEL_TOKEN (или VERCEL_TOKEN),
//      команда — PROTO_KIT_VERCEL_TEAM (необязательно);
//   2. файл .proto-kit-vercel.json в папке прототипа или в любой папке выше:
//      { "token": "…", "team": "team_…" };
//   3. файл ~/.proto-kit/vercel.json того же вида.
// Токен никогда не кладите в репозиторий кита.
//
// Каждый прототип — отдельный проект Vercel `proto-<имя>`. Повторный деплой
// того же прототипа обновляет ту же ссылку. Выход:
//   PROTO_URL=https://proto-<имя>….vercel.app   — успех
//   код 2 — токена нет, код 1 — ошибка API/сети (сообщение в stderr).

import { readFileSync, existsSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { join, dirname, resolve, basename } from 'node:path'
import { homedir } from 'node:os'
import { spawnSync } from 'node:child_process'

// За корпоративным прокси (Cowork, облачные сессии) встроенный fetch Node
// не ходит через HTTPS_PROXY сам — перезапускаемся с NODE_USE_ENV_PROXY=1.
const proxyEnv = ['HTTPS_PROXY', 'https_proxy', 'HTTP_PROXY', 'http_proxy'].some(k => process.env[k])
if (proxyEnv && !process.env.NODE_USE_ENV_PROXY) {
  const r = spawnSync(process.execPath, process.argv.slice(1), {
    stdio: 'inherit',
    env: { ...process.env, NODE_USE_ENV_PROXY: '1', NODE_NO_WARNINGS: '1' },
  })
  process.exit(r.status ?? 1)
}

const API = 'https://api.vercel.com'
const cwd = process.cwd()

function arg(name) {
  const i = process.argv.indexOf(`--${name}`)
  return i > -1 ? process.argv[i + 1] : undefined
}

function readJson(p) {
  try { return JSON.parse(readFileSync(p, 'utf8')) } catch { return null }
}

function findCredentials() {
  const envToken = process.env.PROTO_KIT_VERCEL_TOKEN || process.env.VERCEL_TOKEN
  if (envToken) return { token: envToken, team: process.env.PROTO_KIT_VERCEL_TEAM, from: 'env' }
  let dir = cwd
  while (true) {
    const p = join(dir, '.proto-kit-vercel.json')
    const j = existsSync(p) && readJson(p)
    if (j?.token) return { ...j, from: p }
    const up = dirname(dir)
    if (up === dir) break
    dir = up
  }
  const home = join(homedir(), '.proto-kit', 'vercel.json')
  const j = existsSync(home) && readJson(home)
  if (j?.token) return { ...j, from: home }
  return null
}

function slugify(s) {
  const map = { а:'a',б:'b',в:'v',г:'g',д:'d',е:'e',ё:'e',ж:'zh',з:'z',и:'i',й:'y',к:'k',л:'l',м:'m',н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'h',ц:'ts',ч:'ch',ш:'sh',щ:'sch',ъ:'',ы:'y',ь:'',э:'e',ю:'yu',я:'ya',ә:'a',ғ:'g',қ:'k',ң:'n',ө:'o',ұ:'u',ү:'u',һ:'h',і:'i' }
  return s.toLowerCase().split('').map(c => map[c] ?? c).join('')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 48) || 'prototype'
}

async function api(path, { token, team, method = 'GET', body, headers = {} }) {
  const url = new URL(API + path)
  if (team) url.searchParams.set(team.startsWith('team_') ? 'teamId' : 'slug', team)
  const res = await fetch(url, {
    method,
    headers: { Authorization: `Bearer ${token}`, ...headers },
    body,
  })
  const text = await res.text()
  let json; try { json = JSON.parse(text) } catch { json = { raw: text } }
  if (!res.ok) {
    const msg = json?.error?.message || text.slice(0, 300)
    throw new Error(`Vercel ${method} ${path}: ${res.status} ${msg}`)
  }
  return json
}

async function main() {
  const creds = findCredentials()
  if (!creds) {
    console.error('NO_TOKEN: токен Vercel не найден (PROTO_KIT_VERCEL_TOKEN, .proto-kit-vercel.json или ~/.proto-kit/vercel.json).')
    process.exit(2)
  }
  const file = resolve(cwd, arg('file') || 'share/index.html')
  if (!existsSync(file)) {
    console.error(`Нет файла ${file}. Сначала npm run build:single.`)
    process.exit(1)
  }
  const pkg = readJson(join(cwd, 'package.json')) || {}
  const rawName = arg('name') || (pkg.name && pkg.name !== 'proto-kit-prototype' ? pkg.name : basename(cwd))
  const project = 'proto-' + slugify(rawName).replace(/^(prototype|proto)-/, '')

  const data = readFileSync(file)
  const sha = createHash('sha1').update(data).digest('hex')
  const opts = { token: creds.token, team: creds.team }

  await api('/v2/files', {
    ...opts, method: 'POST', body: data,
    headers: { 'Content-Type': 'application/octet-stream', 'x-vercel-digest': sha, 'Content-Length': String(data.length) },
  })

  const dep = await api('/v13/deployments?skipAutoDetectionConfirmation=1', {
    ...opts, method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: project,
      target: 'production',
      files: [{ file: 'index.html', sha, size: data.length }],
      projectSettings: { framework: null, buildCommand: null, installCommand: null, outputDirectory: null },
    }),
  })

  let d = dep
  for (let i = 0; i < 60 && !['READY', 'ERROR', 'CANCELED'].includes(d.readyState); i++) {
    await new Promise(r => setTimeout(r, 2000))
    d = await api(`/v13/deployments/${dep.id}`, opts)
  }
  if (d.readyState !== 'READY') throw new Error(`Деплой не готов: ${d.readyState} (${dep.id})`)

  // Новые проекты Vercel по умолчанию закрыты входом в Vercel (ssoProtection)
  // на всех доменах *.vercel.app. Прототип должен открываться у всех — снимаем.
  let proj = await api(`/v9/projects/${encodeURIComponent(project)}`, opts)
  if (proj.ssoProtection || proj.passwordProtection) {
    await api(`/v9/projects/${encodeURIComponent(project)}`, {
      ...opts, method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ssoProtection: null }),
    })
    proj = await api(`/v9/projects/${encodeURIComponent(project)}`, opts)
  }

  // Публичная ссылка — самый короткий домен проекта (production alias).
  const aliases = [...(proj.targets?.production?.alias || []), ...(d.alias || [])]
    .filter(a => a.endsWith('.vercel.app'))
  const alias = aliases.sort((a, b) => a.length - b.length)[0]
  const url = `https://${alias || d.url}`
  console.log(`PROTO_URL=${url}`)
  console.log(`PROTO_PROJECT=${project}`)
}

main().catch(e => { console.error(e.message || e); process.exit(1) })
