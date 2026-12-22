// Память о своих замечаниях в макете: ~/.kolesa-design-buddy/<вид>-<fileKey>.json.
// Лежит в домашней папке, а не во временной, чтобы убрать замечания можно было и из нового чата.
// comments — отправленные комментарии: { ключ: { id, message, … } | { unknown: true, message, … } }
// placed   — поставленные аннотации: список записей
// Токена здесь нет и быть не должно.
import { readFileSync, writeFileSync, existsSync, renameSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { HOME_DIR } from './figma-api.mjs'

export const validFileKey = k => /^[A-Za-z0-9]+$/.test(k || '')
export const statePath = (kind, fileKey) => join(HOME_DIR, `${kind}-${fileKey}.json`)

// Не начинаем с чистого листа молча: иначе всё уйдёт в макет второй раз.
export function readState(kind, fileKey, empty) {
  const file = statePath(kind, fileKey)
  if (!existsSync(file)) return empty
  try { return JSON.parse(readFileSync(file, 'utf8')) } catch {
    console.error(`Не читается ${file}: в нём записано, что уже стоит в макете. Ничего не делаю.`)
    process.exit(1)
  }
}

export function saveState(kind, fileKey, data) {
  const file = statePath(kind, fileKey)
  mkdirSync(HOME_DIR, { recursive: true, mode: 0o700 })
  writeFileSync(`${file}.tmp`, JSON.stringify(data, null, 2) + '\n', { mode: 0o600 })
  renameSync(`${file}.tmp`, file)
}
