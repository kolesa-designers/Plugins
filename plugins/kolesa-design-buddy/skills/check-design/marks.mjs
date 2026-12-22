// Общее для замечаний в макете: уровни с их значком и цветом, ключ комментария, проверка публикации.
import { createHash } from 'node:crypto'

// Значок — в отчёте, значок и слово — в начале комментария, категория с цветом — у аннотации.
export const LEVELS = {
  'ошибка': { icon: '🔴', category: 'ДС: ошибка', color: 'red' },
  'предупреждение': { icon: '🟡', category: 'ДС: предупреждение', color: 'yellow' },
  'мелочь': { icon: '⚪', category: 'ДС: мелочь', color: 'teal' },
  'сомнение': { icon: '❓', category: 'ДС: сомнение', color: 'violet' },
}

const MARK_RE = /^(?:(?:🔴|🟡|⚪|❓)\uFE0F?\s*)?(?:(?:ошибка|предупреждение|мелочь|сомнение)\s*:\s*)?/iu
const title = level => level[0].toUpperCase() + level.slice(1)

// Ставит в начало текста значок и уровень словом: «🔴 Ошибка: …». Уже стоящие заменяет, а не добавляет вторые.
export function withMark(level, message) {
  const text = message.trim()
  const l = LEVELS[level]
  return l && text ? `${l.icon} ${title(level)}: ${text.replace(MARK_RE, '')}` : text
}

// Текст комментария в том виде, в каком он уходит в Figma.
export const commentMessage = c => withMark(c?.level, typeof c?.message === 'string' ? c.message : '')
export const commentNode = c => String(c?.nodeId ?? '').replace(/-/g, ':')
// Ключ, по которому post-comments.mjs помнит отправленное.
export const commentKey = (fileKey, c) =>
  createHash('sha256').update(JSON.stringify([fileKey, commentNode(c), c?.x, c?.y, commentMessage(c)])).digest('hex').slice(0, 24)

// Так в библиотеке помечают устаревшее в самом имени.
export const DEPRECATED_RE = /deprecat|depricat|устар|_legacy\/|❌/i

// Подтверждено ли, что старый компонент действительно снят с публикации. published: ключ → true | false | null.
// «Не найден» значит и «не опубликован», и «мне не видно», поэтому верим ему, только если замена при этом видна.
export function deprecation(published, key, replacementKey) {
  const old = published[key]
  if (old === true) return { ok: false, why: 'в списке кита он устаревший, но в библиотеке ещё опубликован' }
  if (old === false && replacementKey && published[replacementKey] === true) return { ok: true }
  if (old === false && !replacementKey) return { ok: false, why: 'в библиотеке он не находится, но замены в ките нет' }
  if (old === false) return { ok: false, why: 'в библиотеке не находится ни он, ни замена: возможно, просто нет доступа' }
  return { ok: false, why: 'не удалось проверить, опубликован ли он' }
}
