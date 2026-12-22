#!/usr/bin/env node
// Замечания проверки аннотациями Figma: ставит с цветом по уровню, а после исправлений убирает свои.
// Сам в Figma не ходит: печатает код для use_figma, а ответ этого кода принимает следующей командой.
//
//   node notes.mjs add <notes.json> --file <fileKey> [--from N]   код, который ставит аннотации
//   node notes.mjs saved <notes.json> <ответ.json> --file <fileKey>   запомнить поставленное в журнал
//   node notes.mjs close --file <fileKey> --after after-1.json [--after after-2.json …]
//                        [--libs libs.json] [--published published.json]
//                                                                 код, который убирает исправленное
//   node notes.mjs closed <ответ.json> --file <fileKey>           итог: сколько закрыто и что осталось
//   node notes.mjs comments --file <fileKey> --after after-1.json […]   какие отправленные комментарии исправлены
//                                                                 (удаляет их потом remove-comments.mjs)
//
// notes.json — заготовка classify.mjs --notes. Claude заполняет text; keys и layer не трогает: по ним видно,
//   что замечание исправлено. single: true — замечание только про этот слой, а не про все такие же.
//   Замечание, которое Claude увидел глазами, — без keys: его закрывает дизайнер.
// Журнал — ~/.kolesa-design-buddy/placed-<fileKey>.json, переживает новый чат. В нём то, что Figma реально
//   сохранила: по этому и узнаём свои аннотации.
//   Не совпал текст, категория или к аннотации что-то добавили — её правил человек, не трогаем.
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { LEVELS } from './marks.mjs'
import { readState, saveState, validFileKey } from './state.mjs'

const here = path.dirname(fileURLToPath(import.meta.url))
const MAX = 60 // аннотаций за один вызов use_figma
const fail = msg => { console.error(msg); process.exit(1) }

// ---------- аргументы ----------
const argv = process.argv.slice(2)
const cmd = argv.shift()
const opts = { files: [], after: [], pass: [] }
for (let i = 0; i < argv.length; i++) {
  const a = argv[i]
  if (a === '--file') opts.fileKey = argv[++i]
  else if (a === '--from') opts.from = Number(argv[++i])
  else if (a === '--after') { opts.after.push(argv[++i]); while (argv[i + 1] && !argv[i + 1].startsWith('--')) opts.after.push(argv[++i]) }
  else if (a === '--libs' || a === '--published') opts.pass.push(a, argv[++i])
  else if (a.startsWith('--')) fail(`Непонятный аргумент: ${a}`)
  else opts.files.push(a)
}
const COMMANDS = { add: [cmdAdd, 1], saved: [cmdSaved, 2], close: [cmdClose, 0], closed: [cmdClosed, 1], comments: [cmdComments, 0] }
if (!COMMANDS[cmd] || opts.files.length !== COMMANDS[cmd][1]) fail('usage: node notes.mjs add|saved|close|closed|comments … (примеры — в начале файла)')
if (!validFileKey(opts.fileKey)) fail('--file: нужен ключ файла из ссылки, а не вся ссылка')

const readJson = p => { try { return JSON.parse(fs.readFileSync(p, 'utf8')) } catch (e) { return fail(`Не читается ${p}: ${e.message}`) } }
const readJournal = () => readState('placed', opts.fileKey, [])
const saveJournal = j => saveState('placed', opts.fileKey, j)
const colon = id => String(id ?? '').replace(/-/g, ':')
const link = id => `[${id}](https://www.figma.com/design/${opts.fileKey}?node-id=${colon(id).replace(/:/g, '-')})`
const short = s => { const t = String(s || '').replace(/\s+/g, ' '); return t.length > 90 ? t.slice(0, 89) + '…' : t }
const sameKeys = (a, b) => [...(a || [])].sort().join('\n') === [...(b || [])].sort().join('\n')
const same = (a, b) => a.nodeId === b.nodeId && sameKeys(a.keys, b.keys) && ((a.keys || []).length > 0 || a.text === b.text)

// При чтении Figma отдаёт у аннотации и label, и labelMarkdown, а записать обратно даёт только один.
const CLEAN = `const clean = (a) => { const { label, ...rest } = a; return a.labelMarkdown ? rest : { ...a }; };`

COMMANDS[cmd][0]()

// ---------- поставить ----------
function readNotes() {
  const list = readJson(opts.files[0])
  if (!Array.isArray(list) || !list.length) fail('В файле нет списка замечаний')
  const problems = []
  const notes = list.map((n, i) => {
    const it = { ...n, text: String(n?.text ?? '').trim(), nodeId: colon(n?.nodeId), keys: n?.keys || [] }
    if (!it.text) problems.push(`№ ${i + 1}: пустой text`)
    if (!/^\d+:\d+$/.test(it.nodeId)) problems.push(`№ ${i + 1}: неверный nodeId (слой внутри инстанса — ставь на сам инстанс)`)
    if (!LEVELS[it.level]) problems.push(`№ ${i + 1}: level — один из: ${Object.keys(LEVELS).join(', ')}`)
    if (!Array.isArray(it.keys)) problems.push(`№ ${i + 1}: keys — список`)
    else if (it.keys.length && !it.draft) problems.push(`№ ${i + 1}: есть keys, но нет draft — возьми запись из заготовки целиком`)
    if (!it.screenId) problems.push(`№ ${i + 1}: нет screenId`)
    return it
  })
  if (problems.length) fail('Ничего не поставлено, сначала поправь список:\n' + problems.join('\n'))
  return notes
}

function cmdAdd() {
  const open = readJournal().filter(p => !p.closed)
  const from = opts.from || 0
  // Уже стоящие тоже передаём: код проверит в макете, не убрал ли их дизайнер руками.
  const all = readNotes().map((n, i) => {
    const p = open.find(x => same(x, n))
    return { ...n, i, known: p ? { categoryId: p.categoryId, label: p.label, labelMarkdown: p.labelMarkdown } : undefined }
  })
  const now = all.slice(from, from + MAX)
  if (!now.length) { console.log('NOTHING_TO_ADD'); return }
  if (all.length > from + MAX) console.error(`За один раз ставлю ${MAX}, останется ${all.length - from - MAX}: после saved запусти add ещё раз с --from ${from + MAX}`)
  const used = [...new Set(now.map(n => n.level))].map(l => ({ level: l, label: LEVELS[l].category, color: LEVELS[l].color }))
  console.log(`const CATEGORIES = ${JSON.stringify(used)};
const NOTES = ${JSON.stringify(now.map(({ i, nodeId, level, text, known }) => ({ i, nodeId, level, text, known })))};
${CLEAN}
const have = await figma.annotations.getAnnotationCategoriesAsync();
const ids = {};
for (const c of CATEGORIES) {
  const found = have.find((h) => h.label === c.label) || await figma.annotations.addAnnotationCategoryAsync({ label: c.label, color: c.color });
  ids[c.level] = found.id;
}
const raw = (a) => JSON.stringify([a.categoryId || null, a.label || '', a.labelMarkdown || '']);
const placed = [], kept = [], failed = [];
for (const nodeId of [...new Set(NOTES.map((n) => n.nodeId))]) {
  const mine = NOTES.filter((n) => n.nodeId === nodeId);
  try {
    const node = await figma.getNodeByIdAsync(nodeId);
    if (!node || !('annotations' in node)) throw new Error(node ? 'на этот слой аннотацию поставить нельзя' : 'слоя нет');
    const is = (a, n) => a.categoryId === ids[n.level] && (a.labelMarkdown === n.text || a.label === n.text);
    const before = [...node.annotations];
    const free = before.filter((a) => !mine.some((n) => is(a, n) || (n.known && raw(n.known) === raw(a))));
    const state = (n) => {
      const own = before.find((a) => is(a, n) || (n.known && raw(n.known) === raw(a)));
      if (own) return own;
      // стояла раньше, теперь на слое другая аннотация той же категории — похоже, её правил человек
      return n.known && free.some((a) => a.categoryId === n.known.categoryId) ? 'edited' : null;
    };
    const was = new Map(mine.map((n) => [n, state(n)]));
    const add = mine.filter((n) => !was.get(n));
    if (add.length) node.annotations = [...before.map(clean), ...add.map((n) => ({ labelMarkdown: n.text, categoryId: ids[n.level] }))];
    // запоминаем то, что Figma сохранила: она может немного переписать текст
    const after = [...node.annotations];
    for (const n of mine) {
      if (was.get(n) === 'edited') { kept.push({ i: n.i, nodeId }); continue; }
      const a = was.get(n) || after[before.length + add.indexOf(n)];
      if (a) placed.push({ i: n.i, nodeId, categoryId: a.categoryId, label: a.label, labelMarkdown: a.labelMarkdown });
      else failed.push({ i: n.i, nodeId, why: 'Figma не сохранила аннотацию' });
    }
  } catch (e) { for (const n of mine) failed.push({ i: n.i, nodeId, why: String((e && e.message) || e) }); }
}
return { placed, kept, failed };`)
}

function cmdSaved() {
  const notes = readNotes()
  const res = readJson(opts.files[1])
  if (!Array.isArray(res?.placed)) fail('В ответе нет placed: сохрани ответ use_figma как есть')
  let journal = readJournal().filter(p => !p.closed)
  for (const p of res.placed) {
    const n = notes[p.i]
    if (!n || n.nodeId !== p.nodeId) fail(`Ответ не от этого списка (№ ${p.i + 1}): notes.json меняли после add?`)
    const entry = { nodeId: p.nodeId, categoryId: p.categoryId, label: p.label, labelMarkdown: p.labelMarkdown, level: n.level, text: n.text, keys: n.keys, layer: n.layer || null, single: !!n.single, screen: n.screen || '', screenId: colon(n.screenId) }
    journal = [...journal.filter(x => !same(x, entry)), entry]
  }
  saveJournal(journal)
  console.log(`Стоит аннотаций: ${res.placed.length}`)
  if (res.kept?.length) console.log(`Уже стояли, и текст правили руками, — не трогал: ${res.kept.length}`)
  for (const f of res.failed || []) console.log(`- не поставлена № ${f.i + 1} на ${link(f.nodeId)}: ${f.why}`)
}

// ---------- исправлено ли ----------
// Для записи с keys, layer, single, screenId: '' — исправлено, иначе причина, почему нет.
function checker() {
  if (!opts.after.length) fail('Нужен повторный аудит: --after after-1.json')
  const raw = new Map(opts.after.flatMap(f => readJson(f).screens || []).map(s => [s.id, s]))
  const res = JSON.parse(execFileSync(process.execPath, [path.join(here, 'classify.mjs'), ...opts.after, ...opts.pass, '--json'], { encoding: 'utf8', maxBuffer: 1 << 28 }))
  const now = new Map(res.report.map(r => [r.id, r]))
  return e => {
    if (!e.keys?.length) return 'замечено глазами, проверкой не подтвердить'
    const id = colon(e.screenId), r = now.get(id), s = raw.get(id)
    if (!r) return 'экран не проверен повторно'
    const found = [...r.errors, ...r.warnings, ...r.info, ...r.doubts]
    for (const key of e.keys) {
      const f = found.find(x => x.key === key)
      if (f) {
        // Замечание про один слой: такие же места на экране ещё есть, но этот слой мог быть уже исправлен.
        const ids = f.ids || []
        if (!e.single || !e.layer || ids.includes(e.layer)) return 'ещё находится'
        if (f.n > ids.length) return 'таких мест осталось много, по этому слою не видно, исправлен ли он'
        continue
      }
      // Компонент на экране остался, но проверка его не узнала (например, запущена без --libs): это не «исправлено».
      const component = key.match(/^(?:deprecated|deprecated-nested|local|foreign)\|(.+)$/)?.[1]
      if (component && (s?.instances?.[component] || s?.nested?.[component])) return 'компонент ещё на экране'
      if (key === 'mix' && r.libs['?']) return 'не все компоненты на экране удалось узнать'
    }
    return ''
  }
}

// ---------- убрать ----------
function cmdClose() {
  const journal = readJournal()
  if (!journal.some(p => !p.closed)) { console.log('NOTHING_TO_CLOSE\nСвоих аннотаций в этом макете нет.'); return }
  const why = checker()
  const targets = []
  journal.forEach((p, i) => {
    if (p.closed) return
    p.why = why(p)
    if (!p.why) targets.push({ i, nodeId: p.nodeId, categoryId: p.categoryId, label: p.label, labelMarkdown: p.labelMarkdown })
  })
  saveJournal(journal)
  if (!targets.length) { console.log('NOTHING_TO_CLOSE'); summary(journal, 0); return }
  if (targets.length > MAX) console.error(`За один раз убираю ${MAX} из ${targets.length}: после closed запусти close ещё раз`)
  console.log(`const TARGETS = ${JSON.stringify(targets.slice(0, MAX))};
${CLEAN}
const text = (a) => JSON.stringify([a.categoryId || null, a.label || '', a.labelMarkdown || '']);
const removed = [], kept = [];
for (const t of TARGETS) {
  try {
    const node = await figma.getNodeByIdAsync(t.nodeId);
    if (!node) { kept.push({ i: t.i, gone: true }); continue; }
    let hidden = false;
    for (let p = node; p && p.type !== 'PAGE'; p = p.parent) if (p.visible === false) hidden = true;
    if (hidden) { kept.push({ i: t.i, why: 'слой скрыт, проверка его не видит' }); continue; }
    const before = [...(node.annotations || [])];
    // своя — только если совпали и категория, и текст, и к ней ничего не добавили
    const at = before.findIndex((a) => text(a) === text(t) && !(a.properties && a.properties.length));
    if (at < 0) {
      const touched = before.some((a) => text(a) === text(t) || a.categoryId === t.categoryId);
      kept.push(touched ? { i: t.i, why: 'аннотацию правили руками' } : { i: t.i, gone: true });
      continue;
    }
    const rest = before.filter((_, k) => k !== at);
    node.annotations = rest.map(clean);
    const after = [...node.annotations];
    if (after.length === rest.length && after.every((a, k) => text(a) === text(rest[k]))) removed.push({ i: t.i });
    else kept.push({ i: t.i, why: 'после удаления остальные аннотации слоя выглядят иначе, проверь его' });
  } catch (e) { kept.push({ i: t.i, why: String((e && e.message) || e) }); }
}
return { removed, kept };`)
}

function cmdClosed() {
  const res = readJson(opts.files[0])
  if (!Array.isArray(res?.removed) || !Array.isArray(res?.kept)) fail('В ответе нет removed и kept: сохрани ответ use_figma как есть')
  const journal = readJournal()
  for (const { i } of res.removed) if (journal[i]) journal[i].closed = 'claude'
  for (const k of res.kept) if (journal[k.i]) { if (k.gone) journal[k.i].closed = 'нет в макете'; else journal[k.i].why = k.why }
  saveJournal(journal)
  summary(journal, res.removed.length, res.kept.filter(k => k.gone).length)
}

function summary(journal, n, gone = 0) {
  console.log(`Закрыто аннотаций: ${n}`)
  if (gone) console.log(`Уже убраны без меня: ${gone}`)
  const open = journal.filter(p => !p.closed)
  if (!open.length) { console.log('Не осталось ни одной.'); return }
  console.log(`Осталось: ${open.length}`)
  for (const p of open) console.log(`- ${LEVELS[p.level].icon} ${link(p.nodeId)} ${short(p.text)} — ${p.why || 'исправлено, убрать следующим запуском close'}`)
}

// ---------- комментарии ----------
function cmdComments() {
  const state = readState('comments', opts.fileKey, {})
  const mine = Object.values(state).filter(c => c.id)
  const lost = Object.values(state).filter(c => c.unknown)
  if (lost.length) console.log(`Неизвестно, дошли ли до Figma, их не проверяю: ${lost.length}`)
  if (!mine.length) { console.log('NOTHING_TO_REMOVE\nСвоих комментариев в этом макете нет.'); return }
  const why = checker()
  const line = c => `- ${link(c.nodeId)} ${short(c.message)}`
  const checked = mine.map(c => ({ c, why: why(c) }))
  const done = checked.filter(x => !x.why), left = checked.filter(x => x.why)
  console.log(`Исправлено, можно удалить: ${done.length}`)
  for (const { c } of done) console.log(line(c))
  console.log(`Осталось: ${left.length}`)
  for (const x of left) console.log(`${line(x.c)} — ${x.why}`)
  console.log(done.length ? `IDS=${done.map(x => x.c.id).join(',')}` : 'NOTHING_TO_REMOVE')
}
