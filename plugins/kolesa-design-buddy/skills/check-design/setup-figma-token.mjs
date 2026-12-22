#!/usr/bin/env node
// Настройка токена Figma для комментариев в макете. Значение токена никогда не печатает.
//
//   node setup-figma-token.mjs status   — есть ли токен
//   node setup-figma-token.mjs create   — создать ~/.kolesa-design-buddy/figma.json с заглушкой
//                                         { "token": "…" }, если файла ещё нет (существующий не трогает)
//   node setup-figma-token.mjs check    — спросить у Figma, рабочий ли токен и чей он
//
// Выход (строки KEY=value):
//   FIGMA_TOKEN_FROM=<путь|none>      — где лежит токен
//   FIGMA_TOKEN_PLACEHOLDER=1         — в файле ещё заглушка, токен не вставлен
//   FIGMA_TOKEN_BROKEN=1              — файл испорчен при вставке (стёрты кавычки, лишние символы)
//   FIGMA_TOKEN_FILE=<путь>           — файл, который создан или уже был (create)
//   FIGMA_TOKEN_CREATED=1             — файл создан сейчас (create)
//   FIGMA_TOKEN_OK=1                  — Figma приняла токен (check)
//   FIGMA_ACCOUNT=<имя (почта)>       — от чьего имени уйдут комментарии (check)
//   FIGMA_TOKEN_NO_SCOPE=1            — токен принят, но без права current_user:read (check)
//   FIGMA_TOKEN_BAD=<код HTTP>        — токен неверный, истёк или удалён (check)
//   FIGMA_NETWORK_ERROR=<текст>       — Figma не ответила как надо (check)
//   FIGMA_TOKEN_EXPIRED=1             — вместе с BAD: Figma прямо сказала, что срок токена истёк (check)
//   FIGMA_TOKEN_AGE_DAYS=<дни>        — вместе с BAD и SOON: сколько дней назад меняли файл с токеном (check)
//   FIGMA_TOKEN_SOON=1                — вместе с OK: файлу 80 дней и больше, срок скоро закончится (check)
//   FIGMA_ERROR=<текст>               — вместе с BAD: пояснение Figma, если прислала (check)
// Токен Figma живёт не дольше 90 дней.
// Нужны права file_comments:write, file_comments:read и current_user:read. Первые два заранее не проверяются:
// их нехватка видна только при отправке и удалении комментариев.
// Код 0 — всё хорошо; 2 — токена нет, заглушка или файл испорчен; 3 — токен не принят; 1 — сеть или ошибка.

import { writeFileSync, existsSync, mkdirSync, chmodSync, statSync } from 'node:fs'
import { PLACEHOLDER, HOME_DIR, TOKEN_FILE, restartWithProxy, readToken, reportToken, figma, netError, isScopeError, isExpiredError } from './figma-api.mjs'

restartWithProxy()
const cmd = process.argv[2] || 'status'

if (cmd === 'status') {
  process.exitCode = reportToken(readToken()) ? 0 : 2
} else if (cmd === 'create') {
  mkdirSync(HOME_DIR, { recursive: true, mode: 0o700 })
  const created = !existsSync(TOKEN_FILE)
  if (created) writeFileSync(TOKEN_FILE, `{ "token": "${PLACEHOLDER}" }\n`, { mode: 0o600 })
  try { chmodSync(TOKEN_FILE, 0o600) } catch {}
  console.log(`FIGMA_TOKEN_FILE=${TOKEN_FILE}`)
  if (created) console.log('FIGMA_TOKEN_CREATED=1')
} else if (cmd === 'check') {
  process.exitCode = await check()
} else {
  console.error(`Неизвестная команда: ${cmd}. Есть status, create, check.`)
  process.exitCode = 1
}

async function check() {
  const t = readToken()
  if (!reportToken(t)) return 2
  let r
  try { r = await figma(t.token, '/v1/me') } catch (e) {
    console.log(`FIGMA_NETWORK_ERROR=${netError(e)}`)
    return 1
  }
  const age = Math.max(0, Math.floor((Date.now() - statSync(TOKEN_FILE).mtimeMs) / 86_400_000))
  if (r.status === 200 && r.body) {
    console.log('FIGMA_TOKEN_OK=1')
    if (age >= 80) console.log(`FIGMA_TOKEN_SOON=1\nFIGMA_TOKEN_AGE_DAYS=${age}`)
    const { handle, email } = r.body
    if (handle || email) console.log(`FIGMA_ACCOUNT=${handle && email ? `${handle} (${email})` : handle || email}`)
    return 0
  }
  if (r.status === 403 && isScopeError(r.err)) { console.log('FIGMA_TOKEN_NO_SCOPE=1'); return 3 }
  if (r.status === 401 || r.status === 403) {
    console.log(`FIGMA_TOKEN_BAD=${r.status}`)
    if (isExpiredError(r.err)) console.log('FIGMA_TOKEN_EXPIRED=1')
    console.log(`FIGMA_TOKEN_AGE_DAYS=${age}`)
    if (r.err) console.log(`FIGMA_ERROR=${r.err}`)
    return 3
  }
  console.log(`FIGMA_NETWORK_ERROR=HTTP ${r.status}`)
  return 1
}
