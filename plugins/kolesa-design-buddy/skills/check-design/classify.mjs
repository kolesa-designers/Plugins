#!/usr/bin/env node
// Разбор результата audit.js: сверяет ключи компонентов с манифестами кита, цвета и шрифты —
// с токенами ДС, и печатает черновик отчёта (Markdown) + список ключей, которые надо уточнить.
//
//   node classify.mjs <audit1.json> [audit2.json …] [--libs libs.json] [--published published.json] [--file <fileKey>]
//                     [--json] [--comments out.json] [--notes out.json]
//
// audit*.json — то, что вернул use_figma с audit.js (как есть, по одному файлу на вызов).
// libs.json   — необязательно: { "<componentKey>": "Имя библиотеки", … } из search_design_system,
//               для ключей, которых нет в манифестах (скрипт выведет их в «Уточнить библиотеку»).
// published.json — необязательно: { "<componentKey>": true | false | null, … } — ответ кода из раздела «Проверить
//               публикацию» (его печатает скрипт). Без него старый компонент попадёт в «Сомнения», а не в ошибки.
// --file      — fileKey макета, чтобы в отчёте были ссылки на узлы.
// --comments  — записать заготовку для post-comments.mjs: по комментарию на находку (кроме мелочей)
//               у первого такого слоя. draft — что нашлось, message пустой: его пишет Claude для дизайнера.
// --notes     — то же для notes.mjs: заготовка аннотаций, пустое поле — text.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { LEVELS, DEPRECATED_RE, deprecation } from './marks.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..', '..'); // корень плагина
const readJson = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));

// ---------- аргументы ----------
const args = process.argv.slice(2);
const inputs = [];
let libsPath = null, fileKey = null, asJson = false, commentsPath = null, notesPath = null, publishedPath = null;
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--libs') libsPath = args[++i];
  else if (args[i] === '--file') fileKey = args[++i];
  else if (args[i] === '--json') asJson = true;
  else if (args[i] === '--comments') commentsPath = args[++i];
  else if (args[i] === '--notes') notesPath = args[++i];
  else if (args[i] === '--published') publishedPath = args[++i];
  else inputs.push(args[i]);
}
if (!inputs.length) { console.error('usage: node classify.mjs audit.json [...] [--libs libs.json] [--published published.json] [--file fileKey] [--json] [--comments out.json] [--notes out.json]'); process.exit(1); }
const libs = libsPath ? readJson(libsPath) : {};
const published = publishedPath ? readJson(publishedPath) : {};

// ---------- манифесты ----------
const known = new Map(); // key -> { lib, name, deprecated?, replacement? }
function addManifest(file, lib, suffix = '') {
  const m = readJson(path.join(root, 'manifest', file));
  for (const c of m.components || []) {
    const f = c.figma || {};
    const name = c.name + suffix;
    for (const k of [f.componentSetKey, f.componentKey]) if (k) known.set(k, { lib, name });
    for (const r of [...(f.related || []), ...(f.nestedParts || [])]) if (r && r.key && !known.has(r.key)) known.set(r.key, { lib, name: `${name} · ${r.name || 'часть'}` });
  }
  for (const d of m.deprecated || []) {
    const repl = d.replacedBy ? (m.components || []).find((c) => c.id === d.replacedBy) : null;
    const f = (repl && repl.figma) || {};
    // называем замену так, как дизайнер найдёт её в Figma: имя набора и библиотека
    const replacement = repl ? { name: f.setName || repl.name, library: f.library || lib + suffix, key: f.componentSetKey || f.componentKey || null, ...d.replacedByFigma } : null;
    known.set(d.key, { lib, name: d.name + suffix, deprecated: true, replacement });
  }
  for (const d of m.knownNotInKit || []) if (d.key && !known.has(d.key)) known.set(d.key, { lib, name: d.name });
}
addManifest('core-ui.json', 'Core UI');
addManifest('steppe.json', 'Steppe');
addManifest('steppe-web.json', 'Steppe', ' (веб)'); // веб-Steppe — та же ДС Steppe, свои ключи
// шаблоны: собираем все объекты с key
(function walkTemplates(o, libTitle) {
  if (Array.isArray(o)) { o.forEach((x) => walkTemplates(x, libTitle)); return; }
  if (!o || typeof o !== 'object') return;
  const t = o.figmaLibraryName ? o.title || o.figmaLibraryName : libTitle;
  const key = o.key || (o.figma && o.figma.key);
  if (typeof key === 'string' && /^[0-9a-f]{40}$/.test(key) && !known.has(key)) {
    known.set(key, { lib: 'Шаблоны Kolesa', name: o.name || o.title || '', deprecated: !!o.deprecated, template: true });
  }
  for (const v of Object.values(o)) if (v && typeof v === 'object') walkTemplates(v, t);
})(readJson(path.join(root, 'manifest', 'templates.json')), null);

// иконки: имена из кита
function iconNames(file) {
  try {
    const src = fs.readFileSync(path.join(root, 'kit', 'src', file), 'utf8');
    return new Set([...src.matchAll(/^\s*["']?([a-z0-9][a-z0-9-]*)["']?\s*:/gm)].map((m) => m[1]));
  } catch { return new Set(); }
}
const coreIcons = iconNames('core-ui/Icon/coreIcons.ts');
const tanbaIcons = iconNames('steppe/tanbaIcons.ts');

const CORE_RE = /^([A-Z][A-Za-z]+\/)?([a-z0-9-]+?)-(300|400|500|600|700|900)$/;
const TANBA_RE = /^(\d+\/)?[A-Z][A-Za-z]+\/([a-z0-9-]+)$/;

function classify(key, name, w, h) {
  if (known.has(key)) return known.get(key);
  if (libs[key]) {
    const lib = libs[key];
    return { lib: normLib(lib), libRaw: lib, name, deprecated: DEPRECATED_RE.test(name) };
  }
  if (DEPRECATED_RE.test(name)) return { lib: '?', name, deprecated: true };
  const small = (w || 0) <= 48 && (h || 0) <= 48;
  let m = name.match(CORE_RE);
  if (m && coreIcons.has(m[2])) return { lib: 'Core Icons', name, icon: true, guess: true };
  m = name.match(TANBA_RE);
  if (m && small && tanbaIcons.has(m[2])) return { lib: 'Tanba', name, icon: true, guess: true };
  return { lib: '?', name };
}
function normLib(l) {
  if (/core icons/i.test(l)) return 'Core Icons';
  if (/tanba/i.test(l)) return 'Tanba';
  if (/steppe/i.test(l)) return 'Steppe';
  if (/templates/i.test(l)) return 'Шаблоны Kolesa';
  if (/core illustrations/i.test(l)) return 'Core Illustrations';
  return l;
}
const NEW_DS = new Set(['Core UI', 'Core Icons', 'Core Illustrations']);
const STEPPE = new Set(['Steppe', 'Tanba']);

// ---------- токены ----------
function parseTokens(file, prefix) {
  const src = fs.readFileSync(path.join(root, 'kit', 'src', file), 'utf8');
  const colors = [], type = [];
  for (const m of src.matchAll(/--([a-z0-9-]+):\s*([^;]+);/g)) {
    const [_, name, val] = m;
    const v = val.trim();
    let mm;
    if ((mm = v.match(/^#([0-9a-f]{6})$/i))) colors.push({ name: prefix + name, hex: '#' + mm[1].toLowerCase(), a: 1 });
    else if ((mm = v.match(/^rgba\((\d+),\s*(\d+),\s*(\d+),\s*([\d.]+)\)$/))) colors.push({ name: prefix + name, hex: '#' + [mm[1], mm[2], mm[3]].map((x) => (+x).toString(16).padStart(2, '0')).join(''), a: +mm[4] });
    else if ((mm = v.match(/^(\d{3})\s+(\d+)px\/(\d+)px/))) type.push({ name: prefix + name, weight: +mm[1], size: +mm[2], lh: +mm[3] });
  }
  return { colors, type };
}
const tNew = parseTokens('tokens/tokens.css', '');
const tSt = parseTokens('steppe/tokens.css', '');
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
function nearestColor(hexA, alpha, list) {
  const [r, g, b] = rgb(hexA);
  let best = null;
  for (const t of list) {
    const [r2, g2, b2] = rgb(t.hex);
    const d = Math.sqrt((r - r2) ** 2 + (g - g2) ** 2 + (b - b2) ** 2) + Math.abs(alpha - t.a) * 255;
    if (!best || d < best.d) best = { ...t, d };
  }
  return best;
}
const WEIGHTS = { thin: 100, extralight: 200, light: 300, regular: 400, book: 400, medium: 500, semibold: 600, 'semi bold': 600, bold: 700, extrabold: 800, black: 900 };
function nearestType(size, lh, styleName, list) {
  const w = WEIGHTS[(styleName || '').toLowerCase()] || 400;
  const hits = list.filter((t) => t.size === size && (lh == null || t.lh === lh) && t.weight === w);
  return hits.map((t) => t.name);
}

// ---------- разбор ----------
const audits = inputs.map(readJson);
const screens = audits.flatMap((a) => a.screens || []);
const variables = Object.assign({}, ...audits.map((a) => a.variables || {}));
const styles = Object.assign({}, ...audits.map((a) => a.styles || {}));
const link = (id) => fileKey ? `[${id}](https://www.figma.com/design/${fileKey}?node-id=${id.replace(/:/g, '-')})` : id;
const unknownKeys = new Map();

// Устаревший компонент: ошибка, только если он помечен в библиотеке или проверка подтвердила, что он снят с публикации.
const toCheck = new Map(); // ключ -> имя: что ещё не проверено
function deprecatedVerdict(key, c, name) {
  const r = c.replacement;
  const to = r ? `замена — «${r.name}» из библиотеки «${r.library}»` : '';
  if (c.template || DEPRECATED_RE.test(name) || DEPRECATED_RE.test(c.name)) return { ok: true, text: `помечен в библиотеке устаревшим${to ? ', ' + to : ''}` };
  if (!(key in published)) toCheck.set(key, name);
  if (r && r.key && !(r.key in published)) toCheck.set(r.key, r.name);
  const v = deprecation(published, key, r && r.key);
  return v.ok ? { ok: true, text: `из старой версии и больше не опубликован, ${to}` }
    : { ok: false, text: `возможно, из старой версии: ${v.why}${to ? `. Если старый, ${to}` : ''}` };
}

const report = [];
for (const s of screens) {
  const R = { id: s.id, name: s.name, errors: [], warnings: [], info: [], doubts: [], libs: {} };
  const libCount = (lib, n) => { R.libs[lib] = (R.libs[lib] || 0) + n; };

  // компоненты верхнего уровня
  for (const [key, it] of Object.entries(s.instances || {})) {
    const c = classify(key, it.name, it.w, it.h);
    libCount(c.lib, it.n);
    if (c.deprecated) {
      const v = deprecatedVerdict(key, c, it.name);
      (v.ok ? R.errors : R.doubts).push({ kind: 'deprecated', key: `deprecated|${key}`, n: it.n, text: `Компонент «${it.name}» × ${it.n} ${v.text}`, ids: it.ids });
    }
    else if (c.lib === '?') unknownKeys.set(key, { name: it.name, w: it.w, h: it.h, screen: s.name });
    else if (!it.remote && it.remote !== null) R.warnings.push({ kind: 'local', key: `local|${key}`, n: it.n, text: `Локальный компонент «${it.name}» × ${it.n} — не из библиотеки ДС`, ids: it.ids });
    else if (!NEW_DS.has(c.lib) && !STEPPE.has(c.lib) && c.lib !== 'Шаблоны Kolesa') R.warnings.push({ kind: 'foreign', key: `foreign|${key}`, n: it.n, text: `«${it.name}» × ${it.n} из библиотеки «${c.libRaw || c.lib}» — не ДС`, ids: it.ids });
  }
  // вложенные: только устаревшие и чужие иконки
  for (const [key, [name, n, inside]] of Object.entries(s.nested || {})) {
    const c = classify(key, name, 24, 24);
    // место замечания — внешний инстанс; одноимённых компонентов несколько — не угадываем
    const hosts = Object.values(s.instances || {}).filter((it) => it.name === inside);
    const ids = hosts.length === 1 ? hosts[0].ids.slice(0, 1) : undefined;
    if (c.deprecated) {
      const v = deprecatedVerdict(key, c, name);
      (v.ok ? R.warnings : R.doubts).push({ kind: 'deprecated-nested', key: `deprecated-nested|${key}`, n, text: `Внутри «${inside}» компонент «${name}» × ${n} ${v.text}`, ids });
    }
    else if (c.lib === '?' && /^[A-Z][A-Za-z]+\/|^\d+\//.test(name)) unknownKeys.set(key, { name, nested: inside, screen: s.name });
  }
  // смешение Steppe и новой ДС (только то, что дизайнер поставил сам, верхний уровень)
  const newN = [...NEW_DS].reduce((a, l) => a + (R.libs[l] || 0), 0);
  const stN = [...STEPPE].reduce((a, l) => a + (R.libs[l] || 0), 0);
  if (newN && stN) R.warnings.push({ kind: 'mix', key: 'mix', n: 1, text: `На экране вместе новая ДС (${newN}) и Steppe (${stN}). Это допустимо только если так в проде; иначе выберите одну библиотеку для экрана.` });

  // отвязанные
  const det = {};
  for (const [key, it] of Object.entries(s.detached || {})) {
    const d = det[it.name] || (det[it.name] = { name: it.name, n: 0, ids: [], key });
    d.n += it.n; d.ids.push(...it.ids);
  }
  for (const it of Object.values(det)) {
    const key = it.key;
    const c = key.startsWith('local:') ? { lib: 'локальный' } : classify(key, it.name);
    R.errors.push({ kind: 'detached', key: `detached|${it.name}`, n: it.n, text: `Отвязанный (detach) компонент «${it.name}» × ${it.n}` + (c.lib !== '?' ? ` (${c.lib}${c.name && c.name !== it.name ? ': ' + c.name : ''})` : '') + ' — верните инстанс из библиотеки', ids: it.ids });
  }
  // цвета
  for (const [k, it] of Object.entries(s.colors || {})) {
    if (k === 'gradient') { R.warnings.push({ kind: 'color', key: `color|${k}`, n: it.n, text: `Градиент без стиля × ${it.n}`, ids: it.ids }); continue; }
    const [hx, pct] = k.split(' ');
    const a = pct ? parseInt(pct) / 100 : 1;
    const pool = stN > newN ? [...tSt.colors, ...tNew.colors] : [...tNew.colors, ...tSt.colors];
    const near = nearestColor(hx, a, pool);
    const exact = pool.filter((t) => t.hex === hx && Math.abs(t.a - a) < 0.02).map((t) => t.name);
    const where = { fill: 'заливка', stroke: 'обводка', text: 'текст' }[it.where] || it.where;
    const hint = exact.length ? `значение как у токена ${exact.slice(0, 3).join(' / ')} — привяжите подходящую по смыслу переменную` : near && near.d < 24 ? `похоже на ${near.name} (${near.hex}) — проверьте и привяжите` : 'такого цвета нет в токенах ДС';
    (near && near.d < 24 ? R.warnings : R.errors).push({ kind: 'color', key: `color|${k}`, n: it.n, text: `Цвет ${k} (${where}) × ${it.n} без переменной: ${hint}`, ids: it.ids });
  }
  // текст
  for (const [k, it] of Object.entries(s.text || {})) {
    const m = k.match(/^(.*) (\S+) ([\d.]+)\/(\S+)$/);
    let hint = '';
    if (m) {
      const [, fam, style, size, lh] = m;
      const web = /open sans/i.test(fam); // веб-Steppe: Open Sans, Semibold = 600 (в токенах кита — 500, как Roboto Medium)
      const pool = /roboto/i.test(fam) || web ? tSt.type : tNew.type;
      const hits = nearestType(+size, /^\d/.test(lh) && !lh.endsWith('%') ? +lh : null, web && /semi/i.test(style) ? 'Medium' : style, pool);
      hint = hits.length ? ` — подходит стиль ${hits.slice(0, 2).join(' / ')}` : ' — такого сочетания нет в типографике ДС';
    }
    R.warnings.push({ kind: 'text', key: `text|${k}`, n: it.n, text: `Текст без текстового стиля: ${k} × ${it.n} («${it.sample || ''}»)${hint}`, ids: it.ids });
  }
  // шрифты
  const fams = Object.keys(s.fonts || {});
  const odd = fams.filter((f) => !/golos|roboto|open sans|sf pro|inter/i.test(f));
  if (odd.length) R.warnings.push({ kind: 'font', key: `font|${odd.join(', ')}`, n: 1, text: `Шрифты вне ДС: ${odd.join(', ')} (в ДС — Golos Text, в Steppe — Roboto, в веб-Steppe — Open Sans; SF Pro допустим для системных элементов iOS)` });
  // скругления и отступы
  const okRad = [], okSp = [];
  for (const [k, it] of Object.entries(s.radius || {})) {
    const [v, kind] = k.split('|');
    if (kind === 'off') R.errors.push({ kind: 'radius', key: `radius|${k}`, n: it.n, text: `Скругление ${v}px × ${it.n} — нет в шкале ДС (4, 6, 8, 10, 12, 16, 18, 20, 24, 40, 48)`, ids: it.ids });
    else if (kind === 'scale') okRad.push(`${v}px × ${it.n}`);
  }
  for (const [k, it] of Object.entries(s.spacing || {})) {
    const [v, kind] = k.split('|');
    if (kind === 'off') R.errors.push({ kind: 'spacing', key: `spacing|${k}`, n: it.n, text: `Отступ ${v}px (${it.prop}) × ${it.n} — нет в шкале ДС (2, 4, 6, 8, 12, 16, 20, 24, 32, 40, 48, 56, 64)`, ids: it.ids });
    else if (kind === 'negative') R.warnings.push({ kind: 'spacing', key: `spacing|${k}`, n: it.n, text: `Отрицательный отступ ${v}px (${it.prop}) × ${it.n}`, ids: it.ids });
    else okSp.push(`${v}px × ${it.n}`);
  }
  // у Steppe в ките нет токенов отступов и скруглений — для Steppe-экранов эту мелочь не показываем
  const steppeScreen = stN > newN;
  if (okSp.length && !steppeScreen) R.info.push({ kind: 'spacing', key: 'spacing-scale', n: okSp.length, text: `Отступы по шкале ДС, но без привязки к токенам spacing: ${okSp.join(', ')}` });
  if (okRad.length && !steppeScreen) R.info.push({ kind: 'radius', key: 'radius-scale', n: okRad.length, text: `Скругления по шкале ДС, но без привязки к токенам: ${okRad.join(', ')}` });
  for (const [k, it] of Object.entries(s.effects || {})) R.warnings.push({ kind: 'effect', key: `effect|${k}`, n: it.n, text: `Тень/эффект ${k} без стиля × ${it.n}`, ids: it.ids });
  for (const [k, it] of Object.entries(s.vectors || {})) R.warnings.push({ kind: 'vector', key: `vector|${k}`, n: it.n, text: `Нарисованная вручную иконка/фигура «${k}» ${it.w}×${it.h} × ${it.n} — если это иконка, возьмите её из Core Icons (или Tanba для Steppe)`, ids: it.ids });
  for (const [k, it] of Object.entries(s.overrides || {})) R.warnings.push({ kind: 'override', key: `override|${k}`, n: it.n, text: `Внутри инстанса перекрашено/переопределено мимо токенов: ${k} × ${it.n}`, ids: it.ids });
  report.push(R);
}

// локальные переменные и стили
const localVars = Object.values(variables).filter((v) => v.remote === false);
const localStyles = Object.values(styles).filter((v) => v.remote === false);

// находки экрана для заготовок: всё, кроме мелочей
const marked = (r) => [...r.errors.map((it) => ['ошибка', it]), ...r.warnings.map((it) => ['предупреждение', it]), ...r.doubts.map((it) => ['сомнение', it])];

if (notesPath) {
  const notes = report.flatMap((r) => marked(r).map(([level, it]) => {
    const layer = (it.ids && it.ids[0]) || null;
    const host = layer && layer.match(/^I([^;]+);/); // слой внутри инстанса — аннотация на сам инстанс
    return { text: '', level, nodeId: host ? host[1] : layer || r.id, layer, screen: r.name, screenId: r.id, keys: [it.key], draft: it.text };
  }));
  fs.writeFileSync(notesPath, JSON.stringify(notes, null, 2) + '\n');
  console.error(`Заготовка аннотаций: ${notes.length} → ${notesPath}`);
}

if (commentsPath) {
  const clamp = (v, max) => Math.min(Math.max(v, 0), max);
  const comments = report.flatMap((r, i) => {
    const s = screens[i];
    return marked(r).map(([level, it]) => {
      const layer = it.ids && it.ids[0];
      const [x, y] = (s.pos && s.pos[layer]) || [0, 0]; // про весь экран — в его левый верхний угол
      return { message: '', nodeId: s.id, x: clamp(x, s.w), y: clamp(y, s.h), screen: s.name, screenId: s.id, level, layer: layer || null, keys: [it.key], draft: it.text };
    });
  });
  fs.writeFileSync(commentsPath, JSON.stringify(comments, null, 2) + '\n');
  console.error(`Заготовка комментариев: ${comments.length} → ${commentsPath}`);
}

if (asJson) {
  console.log(JSON.stringify({ report, unknownKeys: Object.fromEntries(unknownKeys), toCheck: Object.fromEntries(toCheck), localVars, localStyles }, null, 2));
  process.exit(0);
}

const out = [];
const tot = (k) => report.reduce((a, r) => a + r[k].length, 0);
out.push(`# Проверка макета по ДС`);
out.push('');
out.push(`Экранов: ${report.length}. Ошибок: ${tot('errors')}, предупреждений: ${tot('warnings')}, мелочей: ${tot('info')}, сомнений: ${tot('doubts')}.`);
if (localVars.length || localStyles.length) {
  out.push('');
  out.push(`**Локальные токены файла** (созданы в макете, а не взяты из библиотеки ДС): ` + [...localVars.map((v) => v.name), ...localStyles.map((v) => v.name)].slice(0, 15).join(', '));
}
for (const r of report) {
  out.push('');
  out.push(`## ${r.name} (${link(r.id)})`);
  const libs = Object.entries(r.libs).filter(([l]) => l !== '?').map(([l, n]) => `${l} ${n}`).join(', ');
  if (libs) out.push(`Компоненты: ${libs}${r.libs['?'] ? `, неизвестно ${r.libs['?']}` : ''}`);
  if (!r.errors.length && !r.warnings.length && !r.doubts.length) out.push('✅ Нарушений не найдено.');
  for (const [title, list, level] of [['Ошибки', r.errors, 'ошибка'], ['Предупреждения', r.warnings, 'предупреждение'], ['Мелочи', r.info, 'мелочь'], ['Сомнения', r.doubts, 'сомнение']]) {
    if (!list.length) continue;
    out.push(`**${LEVELS[level].icon} ${title}**`);
    for (const it of list) out.push(`- ${it.text}${it.ids && it.ids.length ? ' — ' + it.ids.map(link).join(', ') : ''}`);
  }
}
if (unknownKeys.size) {
  out.push('');
  out.push('## Уточнить библиотеку');
  out.push('Этих ключей нет в манифестах кита. Найди их через search_design_system (по имени, сверь componentKey) и запусти скрипт ещё раз с --libs. Не нашлось точного совпадения — это продуктовая или неопубликованная библиотека: в отчёт в «Сомнения», не в ошибки.');
  for (const [k, v] of unknownKeys) out.push(`- ${k} «${v.name}»${v.nested ? ` внутри «${v.nested}»` : ''} (${v.screen})`);
}
if (toCheck.size) {
  out.push('');
  out.push('## Проверить публикацию');
  out.push('Эти компоненты по списку кита старые. Выполни код через use_figma в этом же макете (он ничего в нём не меняет), сохрани ответ в published.json и запусти скрипт ещё раз с --published. Пока не проверено, они в «Сомнениях».');
  for (const [k, name] of toCheck) out.push(`- ${k} «${name}»`);
  out.push('```js');
  out.push(`const KEYS = ${JSON.stringify([...toCheck.keys()])};
const out = {};
for (const key of KEYS) {
  const errors = [];
  for (const load of [figma.importComponentSetByKeyAsync, figma.importComponentByKeyAsync]) {
    try { await load.call(figma, key); out[key] = true; break; } catch (e) { errors.push(String((e && e.message) || e)); }
  }
  // «не найден» в обоих видах — не опубликован; любая другая ошибка — не знаем
  if (out[key] !== true) out[key] = errors.every((m) => /not found/i.test(m)) ? false : null;
}
return out;`);
  out.push('```');
}
console.log(out.join('\n'));
