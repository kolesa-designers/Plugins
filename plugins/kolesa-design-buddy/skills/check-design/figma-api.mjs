// Общее для setup-figma-token.mjs, post-comments.mjs и remove-comments.mjs: где лежит токен Figma и как ходить в её API.
// Значение токена эти скрипты никогда не печатают.

import { readFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { homedir } from 'node:os'
import { spawnSync } from 'node:child_process'

export const PLACEHOLDER = '…'
export const HOME_DIR = join(homedir(), '.kolesa-design-buddy')
export const TOKEN_FILE = join(HOME_DIR, 'figma.json')

// За корпоративным прокси встроенный fetch Node не ходит через HTTPS_PROXY сам.
export function restartWithProxy() {
  const proxyEnv = ['HTTPS_PROXY', 'https_proxy', 'HTTP_PROXY', 'http_proxy'].some(k => process.env[k])
  if (!proxyEnv || process.env.NODE_USE_ENV_PROXY) return
  const r = spawnSync(process.execPath, process.argv.slice(1), {
    stdio: 'inherit',
    env: { ...process.env, NODE_USE_ENV_PROXY: '1', NODE_NO_WARNINGS: '1' },
  })
  process.exit(r.status ?? 1)
}

// { token } | { placeholder: true } | { broken: true } | null
export function readToken() {
  if (!existsSync(TOKEN_FILE)) return null
  let token
  try { token = JSON.parse(readFileSync(TOKEN_FILE, 'utf8').replace(/^\uFEFF/, ''))?.token } catch { return { broken: true } }
  token = typeof token === 'string' ? token.trim() : ''
  if (!token || token === PLACEHOLDER || token === '...') return { placeholder: true }
  // В заголовок HTTP проходят только обычные латинские символы: остальное — ошибка вставки.
  if (!/^[\x21-\x7e]+$/.test(token)) return { broken: true }
  return { token }
}

// Строки статуса токена; true — токен вставлен.
export function reportToken(t) {
  console.log(`FIGMA_TOKEN_FROM=${t ? TOKEN_FILE : 'none'}`)
  if (t?.placeholder) console.log('FIGMA_TOKEN_PLACEHOLDER=1')
  if (t?.broken) console.log('FIGMA_TOKEN_BROKEN=1')
  return Boolean(t?.token)
}

// KDB_FIGMA_API — только для проверки скриптов на поддельном сервере на этом же компьютере:
// на любой другой адрес токен не уйдёт.
function apiBase() {
  const custom = process.env.KDB_FIGMA_API
  if (!custom) return 'https://api.figma.com'
  const u = new URL(custom)
  if (!['localhost', '127.0.0.1'].includes(u.hostname)) throw new Error('KDB_FIGMA_API: разрешён только localhost')
  return u.origin
}

// → { status, headers, body, err }: err — пояснение Figma, если она его прислала
export async function figma(token, path, init = {}) {
  const res = await fetch(apiBase() + path, {
    ...init,
    redirect: 'error', // чтобы токен не ушёл на чужой адрес
    signal: AbortSignal.timeout(30_000),
    headers: { ...init.headers, 'X-Figma-Token': token },
  })
  const text = await res.text()
  let body = null
  try { body = JSON.parse(text) } catch {}
  const err = String(body?.err || body?.message || '').split(token).join('***').replace(/\s+/g, ' ').slice(0, 200)
  return { status: res.status, headers: res.headers, body, err }
}

export const netError = e => String(e?.cause?.code || e?.message || e).slice(0, 120)
export const isScopeError = err => /scope/i.test(err)
export const isExpiredError = err => /expir/i.test(err)

// Почему Figma не пустила (401 или 403). need — право, без которого этот запрос не проходит.
export const deniedReason = (err, need) => (isScopeError(err)
  ? `У токена нет права ${need}: нужен новый токен с этим правом.`
  : isExpiredError(err)
    ? 'Срок токена истёк (Figma даёт не больше 90 дней): нужен новый.'
    : /token/i.test(err)
      ? 'Токен больше не работает. Скорее всего, истёк (Figma даёт не больше 90 дней), но мог быть удалён или вставлен не полностью: нужен новый.'
      : `Скорее всего, у аккаунта, в котором создан токен, нет доступа к этому файлу, или у токена нет права ${need}.`) + (err ? ` Ответ Figma: ${err}` : '')

// Retry-After — секунды или дата; нет заголовка — минута.
export function retryAfter(h) {
  if (h == null || h.trim() === '') return 60
  const s = Number(h)
  if (Number.isFinite(s)) return Math.max(1, Math.ceil(s))
  const at = Date.parse(h)
  return Number.isNaN(at) ? 60 : Math.max(1, Math.ceil((at - Date.now()) / 1000))
}
