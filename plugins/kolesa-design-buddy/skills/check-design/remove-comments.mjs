#!/usr/bin/env node
// Удаляет из Figma свои комментарии — те, что отправил post-comments.mjs. Отметить комментарий решённым
// снаружи Figma не даёт, поэтому после исправления он удаляется. Вернуть удалённое нельзя.
//
//   node remove-comments.mjs --file <fileKey> --ids 1,2,3 [--dry-run]
//
// --ids     — какие удалить; список исправленных печатает notes.mjs comments (строка IDS=…).
// --dry-run — всё проверить в Figma и показать, что будет удалено, ничего не удаляя.
//
// Удаляет, только если всё сразу: id записан в ~/.kolesa-design-buddy/comments-<fileKey>.json, автор — владелец
// токена, текст не меняли, на комментарий никто не ответил и его не отметили решённым. Иначе оставляет и даёт
// ссылку. Комментария уже нет — просто забывает его.
//
// Код 0 — готово; 2 — нет токена; 3 — Figma не пустила; 4 — упёрлись в лимит, остаток удалит повторный
// запуск; 1 — ошибка во входных данных, сеть, часть не удалена.

import { restartWithProxy, readToken, reportToken, figma, netError, deniedReason, retryAfter } from './figma-api.mjs'
import { readState, saveState, validFileKey } from './state.mjs'

restartWithProxy()

const MAX_WAIT = 120 // секунд
const MAX_LIMIT_HITS = 5
const sleep = s => new Promise(r => setTimeout(r, s * 1000))
const fail = msg => { console.error(msg); process.exit(1) }
class Stop extends Error { constructor(code, msg) { super(msg); this.code = code } }

let fileKey = null, ids = null, dryRun = false
for (let i = 2; i < process.argv.length; i++) {
  const a = process.argv[i]
  if (a === '--file') fileKey = process.argv[++i]
  else if (a === '--ids') ids = [...new Set(String(process.argv[++i] || '').split(',').map(s => s.trim()).filter(Boolean))]
  else if (a === '--dry-run') dryRun = true
  else fail(`Непонятный аргумент: ${a}`)
}
if (!fileKey || !ids?.length) fail('usage: node remove-comments.mjs --file <fileKey> --ids 1,2,3 [--dry-run]')
if (!validFileKey(fileKey)) fail('--file: нужен ключ файла из ссылки, а не вся ссылка')
if (ids.some(id => !/^\d+$/.test(id))) fail('--ids: id комментариев через запятую')

const state = readState('comments', fileKey, {})
const keyOf = id => Object.keys(state).find(k => state[k].id === id)
const strangers = ids.filter(id => !keyOf(id))
if (strangers.length) fail(`Ничего не удалено. Этих комментариев нет среди отправленных мной: ${strangers.join(', ')}`)

const t = readToken()
if (!t?.token) { reportToken(t); process.exit(2) }

const link = id => `https://www.figma.com/design/${fileKey}#${id}`
const short = s => { const x = s.replace(/\s+/g, ' '); return x.length > 70 ? x.slice(0, 69) + '…' : x }
const forget = id => { if (!dryRun) { delete state[keyOf(id)]; saveState('comments', fileKey, state) } }

let removed = 0, gone = 0, kept = 0, failed = 0, code = 0
try {
  const me = String((await ask('/v1/me', 'узнать, чей он (current_user:read)')).body?.id ?? '')
  if (!me) throw new Stop(1, 'Figma не сказала, чей это токен. Ничего не удаляю.')
  let list = await comments()
  for (const id of ids) {
    for (let hits = 0; ;) {
      const text = state[keyOf(id)].message
      const c = list.find(x => String(x.id) === id)
      if (!c) { gone++; forget(id); console.log(`${id}: в макете его уже нет`); break }
      const why = String(c.user?.id ?? '') !== me ? 'автор — не владелец токена'
        : String(c.message ?? '').trim() !== String(text ?? '').trim() ? 'текст в Figma другой, его правили'
        : list.some(x => String(x.parent_id ?? '') === id) ? 'на него ответили'
        : c.parent_id ? 'это ответ в чужой ветке'
        : c.resolved_at ? 'его уже отметили решённым' : ''
      if (why) { kept++; console.log(`${id}: оставил, ${why} — ${link(id)}`); break }
      if (dryRun) { removed++; console.log(`${id}: будет удалён — ${short(text)}`); break }

      const r = await call(`/v1/files/${fileKey}/comments/${id}`, { method: 'DELETE' })
      if (r.status >= 200 && r.status < 300) { removed++; forget(id); console.log(`${id}: удалён — ${short(text)}`); break }
      if (r.status === 404) { gone++; forget(id); console.log(`${id}: в макете его уже нет`); break }
      if (r.status === 429) {
        await limit(r, ++hits)
        list = await comments() // пока ждали, на комментарий могли ответить
        continue
      }
      if (r.status === 401 || r.status === 403) throw new Stop(3, `${id}: Figma не пустила (${r.status}). ${deniedReason(r.err, 'удалять комментарии (file_comments:write)')}`)
      failed++
      console.log(`${id}: не удалён (${r.status})${r.err ? `. Ответ Figma: ${r.err}` : ''} — ${link(id)}`)
      break
    }
  }
} catch (e) {
  if (!(e instanceof Stop)) throw e
  console.log(e.message)
  code = e.code
}
console.log(`${dryRun ? 'DRY_RUN=1\nTO_REMOVE' : 'REMOVED'}=${removed}\nALREADY_GONE=${gone}\nKEPT=${kept}\nFAILED=${failed}\nLEFT=${ids.length - removed - gone - kept - failed}`)
process.exitCode = code || (failed ? 1 : 0)

// Обрыв связи не страшен: удалился ли комментарий, покажет список при повторном запуске.
async function call(path, init) {
  try { return await figma(t.token, path, init) } catch (e) { throw new Stop(1, `Нет связи с Figma (${netError(e)}). Запусти ещё раз: что уже удалено, второй раз не считается.`) }
}

async function limit(r, hits) {
  const wait = retryAfter(r.headers.get('retry-after'))
  if (wait > MAX_WAIT || hits > MAX_LIMIT_HITS) throw new Stop(4, `Лимит Figma: подождать нужно примерно ${Math.ceil(wait / 60)} мин. Повторный запуск удалит остаток.\nRETRY_AFTER=${wait}`)
  console.log(`Лимит Figma, жду ${wait} с`)
  await sleep(wait)
}

async function ask(path, need) {
  for (let hits = 0; ;) {
    const r = await call(path)
    if (r.status === 200) return r
    if (r.status === 429) { await limit(r, ++hits); continue }
    if (r.status === 401 || r.status === 403) throw new Stop(3, `Ничего не удалено: Figma не пустила (${r.status}). ${deniedReason(r.err, need)}`)
    if (r.status === 404) throw new Stop(3, 'Ничего не удалено: Figma не нашла файл (404). Он удалён, или аккаунт токена его не видит.')
    throw new Stop(1, `Figma ответила ${r.status}, список комментариев не получен. Попробуй позже.`)
  }
}

async function comments() {
  const r = await ask(`/v1/files/${fileKey}/comments`, 'читать комментарии (file_comments:read)')
  if (!Array.isArray(r.body?.comments)) throw new Stop(1, 'Figma не прислала список комментариев. Удалять без проверки не стал.')
  return r.body.comments
}
