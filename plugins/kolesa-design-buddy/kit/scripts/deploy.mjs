#!/usr/bin/env node
// Публикует прототип на Vercel и печатает публичную ссылку.
//
// Что публикуется:
//   --dir <папка>   — вся папка сборки (npm run deploy делает `vite build` и передаёт --dir dist):
//                     JS, CSS, картинки и шрифты отдельными файлами, браузер грузит и кэширует их
//                     по отдельности, тяжёлый прототип не раздувается в один HTML;
//   --file <файл>   — один файл, по умолчанию share/index.html (однофайловая сборка build:single).
//   --dry-run       — только показать, какие файлы уйдут, ничего не публиковать.
//
//   npm run deploy                          # имя — из package.json (задаёт npm run name)
//   npm run deploy -- --project proto-x     # обновить уже существующий проект (старая ссылка)
//   npm run deploy -- --project proto-x --replace   # заменить в нём ДРУГОЙ прототип (только если дизайнер сам так решил)
//
// Токен (по порядку):
//   1. переменная окружения PROTO_KIT_VERCEL_TOKEN (или VERCEL_TOKEN),
//      команда — PROTO_KIT_VERCEL_TEAM (необязательно);
//   2. файл .proto-kit-vercel.json в папке прототипа или в любой папке выше:
//      { "token": "…", "team": "team_…" };
//   3. файл ~/.kolesa-design-buddy/vercel.json того же вида — общий для всех прототипов
//      на компьютере (старое место ~/.proto-kit/vercel.json тоже читается).
// Токен никогда не кладите в репозиторий кита.
//
// Каждый прототип — отдельный проект Vercel `proto-<слаг>`. Аккаунт Vercel общий,
// поэтому чужие проекты не перезаписываем: при первом деплое скрипт проверяет,
// свободно ли имя, и если занято — берёт `proto-<слаг>-2`, `-3`… Выбранный проект
// запоминается в package.json (protoKit.vercelProject), и повторный деплой
// этого прототипа обновляет ту же ссылку.
// Каждая публикация помечается id прототипа (protoKit.id, meta.protoKitId). В проект,
// где последней лежит публикация с другим id, скрипт не публикует: это другой прототип
// (код 3, OTHER_PROTOTYPE). Новый прототип — всегда новый проект. Выход:
//   PROTO_URL=https://proto-<слаг>….vercel.app   — успех
//   PROTO_PROJECT=proto-<слаг>                   — проект Vercel
//   PROTO_NAME_TAKEN=proto-<слаг>                — имя было занято, взят другой проект
//   код 2 — токена нет, код 3 — в проекте другой прототип, код 1 — ошибка API/сети.

import { readFileSync, writeFileSync, existsSync, readdirSync, statSync } from 'node:fs'
import { createHash, randomUUID } from 'node:crypto'
import { join, dirname, resolve, basename, relative, sep } from 'node:path'
import { homedir } from 'node:os'
import { spawnSync } from 'node:child_process'
import { slugify, vercelProjectName } from './naming.mjs'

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
  for (const folder of ['.kolesa-design-buddy', '.proto-kit']) {
    const home = join(homedir(), folder, 'vercel.json')
    const j = existsSync(home) && readJson(home)
    if (j?.token) return { ...j, from: home }
  }
  return null
}

async function api(path, { token, team, method = 'GET', body, headers = {}, allow404 = false }) {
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
    if (res.status === 404 && allow404) return null
    const msg = json?.error?.message || text.slice(0, 300)
    const err = new Error(`Vercel ${method} ${path}: ${res.status} ${msg}`)
    err.vercel = json?.error
    throw err
  }
  return json
}

// Все файлы публикации: [{ path: 'assets/x.js', abs, data, sha, size }].
function collectFiles() {
  const dirArg = arg('dir')
  if (dirArg) {
    const root = resolve(cwd, dirArg)
    if (!existsSync(join(root, 'index.html'))) {
      console.error(`Нет ${join(root, 'index.html')}. Сначала соберите прототип (vite build).`)
      process.exit(1)
    }
    const out = []
    const walk = d => {
      for (const name of readdirSync(d).sort()) {
        if (name === '.DS_Store') continue
        const abs = join(d, name)
        if (statSync(abs).isDirectory()) walk(abs)
        else out.push({ path: relative(root, abs).split(sep).join('/'), abs })
      }
    }
    walk(root)
    return out
  }
  const file = resolve(cwd, arg('file') || 'share/index.html')
  if (!existsSync(file)) {
    console.error(`Нет файла ${file}. Сначала npm run build:single.`)
    process.exit(1)
  }
  return [{ path: 'index.html', abs: file }]
}

async function main() {
  const files = collectFiles().map(f => {
    const data = readFileSync(f.abs)
    return { ...f, data, size: data.length, sha: createHash('sha1').update(data).digest('hex') }
  })
  const total = files.reduce((n, f) => n + f.size, 0)
  if (process.argv.includes('--dry-run')) {
    for (const f of files) console.log(`${String(f.size).padStart(10)}  ${f.path}`)
    console.log(`PROTO_FILES=${files.length}`)
    console.log(`PROTO_BYTES=${total}`)
    return
  }
  const creds = findCredentials()
  if (!creds) {
    console.error('NO_TOKEN: токен Vercel не найден (PROTO_KIT_VERCEL_TOKEN, .proto-kit-vercel.json или ~/.kolesa-design-buddy/vercel.json).')
    process.exit(2)
  }
  const pkgPath = join(cwd, 'package.json')
  const pkg = readJson(pkgPath) || {}
  const opts = { token: creds.token, team: creds.team }
  const savePkg = () => existsSync(pkgPath) && writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n')

  // Метка прототипа. Нет — прототип собран старой версией кита: выдаём новую.
  pkg.protoKit = pkg.protoKit || {}
  if (!pkg.protoKit.id) { pkg.protoKit.id = randomUUID(); savePkg() }
  const myId = pkg.protoKit.id

  // Чей прототип лежит в проекте: id из последней публикации или null (проекта нет).
  // { id: undefined } — проект есть, но метки нет (старая версия кита, ручной деплой).
  async function occupant(name) {
    const proj = await api(`/v9/projects/${encodeURIComponent(name)}`, { ...opts, allow404: true })
    if (!proj) return null
    const list = await api(`/v6/deployments?projectId=${encodeURIComponent(proj.id)}&target=production&limit=1`, opts)
    const meta = list?.deployments?.[0]?.meta || {}
    return { id: meta.protoKitId, title: meta.protoKitTitle }
  }

  // Какой проект Vercel обновлять.
  //  1. --project — дизайнер явно сказал обновить этот проект (например, старую ссылку).
  //  2. protoKit.vercelProject — этот прототип уже публиковался, обновляем его же проект.
  //  3. Иначе новое имя proto-<слаг>; если такой проект уже есть и в нём не этот прототип,
  //     берём первое свободное proto-<слаг>-2, -3…
  // В случаях 1–2 проверяем метку: другой прототип не перезаписываем без --replace.
  const explicit = arg('project')
  const remembered = pkg.protoKit.vercelProject
  let project, takenName = null
  if (explicit || remembered) {
    project = explicit ? vercelProjectName(explicit.replace(/^proto-/, '')) : remembered
    const occ = await occupant(project)
    if (occ?.id && occ.id !== myId && !process.argv.includes('--replace')) {
      console.error(`OTHER_PROTOTYPE: в проекте ${project} опубликован другой прототип` +
        (occ.title ? ` («${occ.title}»)` : '') + '. Не перезаписываю. Новый прототип публикуется в новый проект: ' +
        'уберите protoKit.vercelProject из package.json и запустите deploy без --project. ' +
        'Заменить тот прототип этим можно только с --replace, если дизайнер сам так решил.')
      process.exit(3)
    }
  } else {
    const rawName = arg('name') || (pkg.name && pkg.name !== 'proto-kit-prototype' ? pkg.name : basename(cwd).replace(/^prototype-/, ''))
    const base = vercelProjectName(slugify(rawName, 46))
    for (let i = 1; i <= 30; i++) {
      const candidate = i === 1 ? base : `${base}-${i}`
      const occ = await occupant(candidate)
      if (!occ || occ.id === myId) { project = candidate; break }
      if (i === 1) takenName = base
    }
    if (!project) throw new Error(`Не нашлось свободного имени проекта для ${base}`)
  }

  // Загружаем файлы. Vercel хранит файлы по хэшу, поэтому сначала пробуем создать
  // публикацию: если каких-то файлов у Vercel ещё нет, он вернёт их список
  // (missing_files) — грузим только их и пробуем снова. Повторная публикация
  // тяжёлого прототипа не перекачивает картинки и шрифты, которые не менялись.
  const bySha = new Map(files.map(f => [f.sha, f]))
  async function upload(shas) {
    const queue = [...new Set(shas)].map(s => bySha.get(s)).filter(Boolean)
    const worker = async () => {
      for (let f; (f = queue.shift());) {
        await api('/v2/files', {
          ...opts, method: 'POST', body: f.data,
          headers: { 'Content-Type': 'application/octet-stream', 'x-vercel-digest': f.sha, 'Content-Length': String(f.size) },
        })
      }
    }
    await Promise.all(Array.from({ length: 6 }, worker))
  }
  const createDeployment = () => api('/v13/deployments?skipAutoDetectionConfirmation=1', {
    ...opts, method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: project,
      target: 'production',
      meta: {
        protoKitId: myId,
        protoKitTitle: String(pkg.protoKit.title || pkg.name || '').slice(0, 120),
        ...(pkg.protoKit.figma ? { protoKitFigma: String(pkg.protoKit.figma) } : {}),
      },
      files: files.map(f => ({ file: f.path, sha: f.sha, size: f.size })),
      projectSettings: { framework: null, buildCommand: null, installCommand: null, outputDirectory: null },
    }),
  })
  let dep
  try {
    dep = await createDeployment()
  } catch (e) {
    if (e.vercel?.code !== 'missing_files') throw e
    await upload(e.vercel.missing?.length ? e.vercel.missing : files.map(f => f.sha))
    dep = await createDeployment()
  }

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
  // Запоминаем проект: следующий деплой этого прототипа обновит ту же ссылку.
  if (pkg.protoKit.vercelProject !== project) {
    pkg.protoKit.vercelProject = project
    savePkg()
  }

  console.log(`PROTO_URL=${url}`)
  console.log(`PROTO_PROJECT=${project}`)
  console.log(`PROTO_FILES=${files.length}`)
  if (takenName) console.log(`PROTO_NAME_TAKEN=${takenName}`)
}

main().catch(e => { console.error(e.message || e); process.exit(1) })
