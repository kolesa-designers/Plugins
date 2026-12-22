#!/usr/bin/env node
// Отправляет замечания обычными комментариями Figma от имени владельца токена
// (~/.kolesa-design-buddy/figma.json, см. setup-figma-token.mjs). Только добавляет комментарии:
// слои, стили и аннотации не трогает. Убирает свои после исправления remove-comments.mjs.
//
//   node post-comments.mjs <comments.json> --file <fileKey> [--dry-run] [--retry-unknown]
//
// comments.json — список [{ message, nodeId, x, y }] (или { "comments": [...] }):
//   nodeId — id фрейма экрана, x и y — отступ точки от его левого верхнего угла.
//   Заготовку делает classify.mjs --comments, текст message пишет Claude.
//   Есть level (ошибка, предупреждение, мелочь, сомнение) — в начало текста встаёт значок уровня.
// --dry-run       — показать, что уйдёт, ничего не отправляя (токен не нужен).
// --retry-unknown — отправить и те, про которые неизвестно, дошли ли они (связь оборвалась на отправке).
//
// Повторный запуск не дублирует: отправленное записывается в ~/.kolesa-design-buddy/comments-<fileKey>.json
// после каждого комментария (id, текст и по какой находке он оставлен, без токена). Комментарий, который
// из макета уже удалили, считается не отправленным. На лимит Figma (429) скрипт ждёт сам, но не дольше двух минут подряд.
//
// Код 0 — всё отправлено; 2 — нет токена; 3 — Figma не пустила (токен, права или доступ к файлу);
// 4 — упёрлись в лимит, остаток отправит повторный запуск; 1 — ошибка во входных данных, сеть, часть не ушла.

import { readFileSync } from 'node:fs'
import { restartWithProxy, readToken, reportToken, figma, netError, deniedReason, retryAfter } from './figma-api.mjs'
import { commentKey, commentMessage, commentNode } from './marks.mjs'
import { readState, saveState, validFileKey } from './state.mjs'

restartWithProxy()

const MAX_WAIT = 120 // секунд
const MAX_LIMIT_HITS = 5 // столько раз подряд ждём ради одного комментария
const sleep = s => new Promise(r => setTimeout(r, s * 1000))
const fail = msg => { console.error(msg); process.exit(1) }

// ---------- вход ----------
let input = null, fileKey = null, dryRun = false, retryUnknown = false
for (let i = 2; i < process.argv.length; i++) {
  const a = process.argv[i]
  if (a === '--file') fileKey = process.argv[++i]
  else if (a === '--dry-run') dryRun = true
  else if (a === '--retry-unknown') retryUnknown = true
  else if (a.startsWith('--') || input) fail(`Непонятный аргумент: ${a}`)
  else input = a
}
if (!input || !fileKey) fail('usage: node post-comments.mjs <comments.json> --file <fileKey> [--dry-run] [--retry-unknown]')
if (!validFileKey(fileKey)) fail('--file: нужен ключ файла из ссылки, а не вся ссылка')

let list
try { list = JSON.parse(readFileSync(input, 'utf8')) } catch (e) { fail(`Не читается ${input}: ${e.message}`) }
if (!Array.isArray(list)) list = list?.comments
if (!Array.isArray(list) || !list.length) fail('В файле нет списка комментариев')

const problems = []
const seen = new Set()
const items = []
list.forEach((c, i) => {
  const message = commentMessage(c)
  const nodeId = commentNode(c)
  if (!message) problems.push(`№ ${i + 1}: пустой message`)
  if (!/^I?\d+:\d+(;\d+:\d+)*$/.test(nodeId)) problems.push(`№ ${i + 1}: неверный nodeId`)
  if (!Number.isFinite(c?.x) || !Number.isFinite(c?.y)) problems.push(`№ ${i + 1}: x и y должны быть числами`)
  const key = commentKey(fileKey, c)
  if (seen.has(key)) return // точный повтор в списке
  seen.add(key)
  // по этим полям notes.mjs потом поймёт, что замечание исправлено
  const about = { message, nodeId, level: c?.level || null, keys: c?.keys || [], layer: c?.layer || null, single: !!c?.single, screenId: c?.screenId || nodeId, screen: c?.screen || '' }
  items.push({ n: i + 1, key, message, nodeId, x: c?.x, y: c?.y, about })
})
if (problems.length) fail('Ничего не отправлено, сначала поправь список:\n' + problems.join('\n'))

// ---------- что уже отправлено ----------
const state = readState('comments', fileKey, {})
const save = () => saveState('comments', fileKey, state)

const t = readToken()
if (!dryRun && !t?.token) { reportToken(t); process.exit(2) }
if (!dryRun && items.some(c => state[c.key]?.id)) await dropDeleted(t.token)

const done = items.filter(c => state[c.key]?.id)
const unknown = items.filter(c => state[c.key]?.unknown && !retryUnknown)
const queue = items.filter(c => !done.includes(c) && !unknown.includes(c))
const short = s => { const t = s.replace(/\s+/g, ' '); return t.length > 70 ? t.slice(0, 69) + '…' : t }

for (const c of done) console.log(`№ ${c.n}: уже отправлен раньше (id ${state[c.key].id})`)
for (const c of unknown) console.log(`№ ${c.n}: неизвестно, дошёл ли в прошлый раз, — проверь в Figma: ${short(c.message)}`)

if (dryRun) {
  for (const c of queue) console.log(`№ ${c.n}: будет отправлен — экран ${c.nodeId}, точка ${c.x}, ${c.y}: ${c.message}`)
  console.log(`DRY_RUN=1\nTO_SEND=${queue.length}\nALREADY_SENT=${done.length}\nUNKNOWN=${unknown.length}`)
  process.exit(0)
}

// ---------- отправка ----------
let sent = 0, failed = 0, lost = unknown.length, code = 0
if (queue.length) {
  code = await send(t.token)
}
console.log(`SENT=${sent}\nALREADY_SENT=${done.length}\nFAILED=${failed}\nUNKNOWN=${lost}\nLEFT=${queue.length - sent - failed - (lost - unknown.length)}`)
process.exitCode = code || (failed || lost ? 1 : 0)

async function send(token) {
  for (const c of queue) {
    for (let hits = 0; ;) {
      // Отметка до отправки: если процесс прервут на полпути, повтор не создаст дубль молча.
      state[c.key] = { unknown: true, ...c.about }
      save()
      let r
      try {
        r = await figma(token, `/v1/files/${fileKey}/comments`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: c.message, client_meta: { node_id: c.nodeId, node_offset: { x: c.x, y: c.y } } }),
        })
      } catch (e) {
        const why = netError(e)
        if (/ENOTFOUND|EAI_AGAIN|ECONNREFUSED/.test(why)) { forget(c); console.log(`№ ${c.n}: не отправлен, нет связи с Figma (${why})`) }
        else { lost++; console.log(`№ ${c.n}: связь оборвалась на отправке (${why}), неизвестно, дошёл ли. Проверь в Figma`) }
        return 1
      }

      if (r.status >= 200 && r.status < 300) {
        const id = r.body?.id
        if (!id) { lost++; console.log(`№ ${c.n}: Figma ответила без id, неизвестно, дошёл ли. Проверь в Figma`); break }
        state[c.key] = { id: String(id), ...c.about }
        save()
        sent++
        console.log(`№ ${c.n}: отправлен (id ${id})`)
        break
      }
      if (r.status >= 500) {
        lost++
        console.log(`№ ${c.n}: сбой на стороне Figma (${r.status}), неизвестно, дошёл ли. Проверь в Figma и запусти ещё раз позже`)
        return 1
      }
      forget(c)

      if (r.status === 429) {
        const wait = retryAfter(r.headers.get('retry-after'))
        if (wait > MAX_WAIT || ++hits > MAX_LIMIT_HITS) {
          console.log(`Лимит Figma на комментарии: подождать нужно примерно ${Math.ceil(wait / 60)} мин. Остановился; повторный запуск отправит только остаток.\nRETRY_AFTER=${wait}`)
          return 4
        }
        console.log(`Лимит Figma, жду ${wait} с`)
        await sleep(wait)
        continue
      }

      if (r.status === 401 || r.status === 403) {
        console.log(`№ ${c.n}: Figma не пустила (${r.status}). ${deniedReason(r.err, 'оставлять комментарии (file_comments:write)')}`)
        return 3
      }
      const detail = r.err ? ` Ответ Figma: ${r.err}` : ''
      if (r.status === 404 && !sent && !done.length) {
        console.log(`№ ${c.n}: Figma не нашла файл (404). Ссылка неверная, файл удалён или аккаунт, в котором создан токен, его не видит.${detail}`)
        return 3
      }
      failed++
      console.log(`№ ${c.n}: не отправлен (${r.status}). ` + (r.status === 404 ? 'Похоже, экран удалили из макета.' : 'Figma не приняла этот комментарий.') + detail)
      break
    }
  }
  return 0
}

function forget(c) { delete state[c.key]; save() }

// Комментарий могли удалить руками: тогда он больше не «уже отправлен». Не вышло проверить — верим записи.
async function dropDeleted(token) {
  try {
    const r = await figma(token, `/v1/files/${fileKey}/comments`)
    if (r.status !== 200 || !Array.isArray(r.body?.comments)) return
    const alive = new Set(r.body.comments.map(c => String(c.id)))
    for (const c of items) if (state[c.key]?.id && !alive.has(state[c.key].id)) delete state[c.key]
    save()
  } catch {}
}
