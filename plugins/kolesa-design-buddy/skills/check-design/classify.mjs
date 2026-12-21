#!/usr/bin/env node
// Разбор результата audit.js: сверяет ключи компонентов с манифестами кита, цвета и шрифты —
// с токенами ДС, и печатает черновик отчёта (Markdown) + список ключей, которые надо уточнить.
//
//   node classify.mjs <audit1.json> [audit2.json …] [--libs libs.json] [--file <fileKey>] [--json]
//
// audit*.json — то, что вернул use_figma с audit.js (как есть, по одному файлу на вызов).
// libs.json   — необязательно: { "<componentKey>": "Имя библиотеки", … } из search_design_system,
//               для ключей, которых нет в манифестах (скрипт выведет их в «Уточнить библиотеку»).
// --file      — fileKey макета, чтобы в отчёте были ссылки на узлы.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..', '..'); // корень плагина
const readJson = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));

// ---------- аргументы ----------
const args = process.argv.slice(2);
const inputs = [];
let libsPath = null, fileKey = null, asJson = false;
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--libs') libsPath = args[++i];
  else if (args[i] === '--file') fileKey = args[++i];
  else if (args[i] === '--json') asJson = true;
  else inputs.push(args[i]);
}
if (!inputs.length) { console.error('usage: node classify.mjs audit.json [...] [--libs libs.json] [--file fileKey] [--json]'); process.exit(1); }
const libs = libsPath ? readJson(libsPath) : {};

// ---------- манифесты ----------
const known = new Map(); // key -> { lib, name, deprecated?, replacedBy? }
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
    known.set(d.key, { lib, name: d.name + suffix, deprecated: true, replacedBy: repl ? repl.name : d.replacedBy || null, note: d.note || '' });
  }
  for (const d of m.knownNotInKit || []) if (d.key && !known.has(d.key)) known.set(d.key, { lib, name: d.name });
}
addManifest('components.json', 'Kolesa DS');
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
const coreIcons = iconNames('components/Icon/coreIcons.ts');
const tanbaIcons = iconNames('steppe/tanbaIcons.ts');

const DEPRECATED_RE = /deprecat|depricat|устар|_legacy\/|❌/i;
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
const NEW_DS = new Set(['Kolesa DS', 'Core Icons', 'Core Illustrations']);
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

const report = [];
for (const s of screens) {
  const R = { id: s.id, name: s.name, errors: [], warnings: [], info: [], libs: {} };
  const libCount = (lib, n) => { R.libs[lib] = (R.libs[lib] || 0) + n; };

  // компоненты верхнего уровня
  for (const [key, it] of Object.entries(s.instances || {})) {
    const c = classify(key, it.name, it.w, it.h);
    libCount(c.lib, it.n);
    if (c.deprecated) R.errors.push({ kind: 'deprecated', text: `Устаревший компонент «${it.name}» × ${it.n}` + (c.replacedBy ? ` → замените на «${c.replacedBy}»` : ''), ids: it.ids });
    else if (c.lib === '?') unknownKeys.set(key, { name: it.name, w: it.w, h: it.h, screen: s.name });
    else if (!it.remote && it.remote !== null) R.warnings.push({ kind: 'local', text: `Локальный компонент «${it.name}» × ${it.n} — не из библиотеки ДС`, ids: it.ids });
    else if (!NEW_DS.has(c.lib) && !STEPPE.has(c.lib) && c.lib !== 'Шаблоны Kolesa') R.warnings.push({ kind: 'foreign', text: `«${it.name}» × ${it.n} из библиотеки «${c.libRaw || c.lib}» — не ДС`, ids: it.ids });
  }
  // вложенные: только устаревшие и чужие иконки
  for (const [key, [name, n, inside]] of Object.entries(s.nested || {})) {
    const c = classify(key, name, 24, 24);
    if (c.deprecated) R.warnings.push({ kind: 'deprecated-nested', text: `Внутри «${inside}» устаревший «${name}» × ${n}` + (c.replacedBy ? ` (замена — «${c.replacedBy}»)` : '') });
    else if (c.lib === '?' && /^[A-Z][A-Za-z]+\/|^\d+\//.test(name)) unknownKeys.set(key, { name, nested: inside, screen: s.name });
  }
  // смешение Steppe и новой ДС (только то, что дизайнер поставил сам, верхний уровень)
  const newN = [...NEW_DS].reduce((a, l) => a + (R.libs[l] || 0), 0);
  const stN = [...STEPPE].reduce((a, l) => a + (R.libs[l] || 0), 0);
  if (newN && stN) R.warnings.push({ kind: 'mix', text: `На экране вместе новая ДС (${newN}) и Steppe (${stN}). Это допустимо только если так в проде; иначе выберите одну библиотеку для экрана.` });

  // отвязанные
  const det = {};
  for (const [key, it] of Object.entries(s.detached || {})) {
    const d = det[it.name] || (det[it.name] = { name: it.name, n: 0, ids: [], key });
    d.n += it.n; d.ids.push(...it.ids);
  }
  for (const it of Object.values(det)) {
    const key = it.key;
    const c = key.startsWith('local:') ? { lib: 'локальный' } : classify(key, it.name);
    R.errors.push({ kind: 'detached', text: `Отвязанный (detach) компонент «${it.name}» × ${it.n}` + (c.lib !== '?' ? ` (${c.lib}${c.name && c.name !== it.name ? ': ' + c.name : ''})` : '') + ' — верните инстанс из библиотеки', ids: it.ids });
  }
  // цвета
  for (const [k, it] of Object.entries(s.colors || {})) {
    if (k === 'gradient') { R.warnings.push({ kind: 'color', text: `Градиент без стиля × ${it.n}`, ids: it.ids }); continue; }
    const [hx, pct] = k.split(' ');
    const a = pct ? parseInt(pct) / 100 : 1;
    const pool = stN > newN ? [...tSt.colors, ...tNew.colors] : [...tNew.colors, ...tSt.colors];
    const near = nearestColor(hx, a, pool);
    const exact = pool.filter((t) => t.hex === hx && Math.abs(t.a - a) < 0.02).map((t) => t.name);
    const where = { fill: 'заливка', stroke: 'обводка', text: 'текст' }[it.where] || it.where;
    const hint = exact.length ? `значение как у токена ${exact.slice(0, 3).join(' / ')} — привяжите подходящую по смыслу переменную` : near && near.d < 24 ? `похоже на ${near.name} (${near.hex}) — проверьте и привяжите` : 'такого цвета нет в токенах ДС';
    (near && near.d < 24 ? R.warnings : R.errors).push({ kind: 'color', text: `Цвет ${k} (${where}) × ${it.n} без переменной: ${hint}`, ids: it.ids });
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
    R.warnings.push({ kind: 'text', text: `Текст без текстового стиля: ${k} × ${it.n} («${it.sample || ''}»)${hint}`, ids: it.ids });
  }
  // шрифты
  const fams = Object.keys(s.fonts || {});
  const odd = fams.filter((f) => !/golos|roboto|open sans|sf pro|inter/i.test(f));
  if (odd.length) R.warnings.push({ kind: 'font', text: `Шрифты вне ДС: ${odd.join(', ')} (в ДС — Golos Text, в Steppe — Roboto, в веб-Steppe — Open Sans; SF Pro допустим для системных элементов iOS)` });
  // скругления и отступы
  const okRad = [], okSp = [];
  for (const [k, it] of Object.entries(s.radius || {})) {
    const [v, kind] = k.split('|');
    if (kind === 'off') R.errors.push({ kind: 'radius', text: `Скругление ${v}px × ${it.n} — нет в шкале ДС (4, 6, 8, 10, 12, 16, 18, 20, 24, 40, 48)`, ids: it.ids });
    else if (kind === 'scale') okRad.push(`${v}px × ${it.n}`);
  }
  for (const [k, it] of Object.entries(s.spacing || {})) {
    const [v, kind] = k.split('|');
    if (kind === 'off') R.errors.push({ kind: 'spacing', text: `Отступ ${v}px (${it.prop}) × ${it.n} — нет в шкале ДС (2, 4, 6, 8, 12, 16, 20, 24, 32, 40, 48, 56, 64)`, ids: it.ids });
    else if (kind === 'negative') R.warnings.push({ kind: 'spacing', text: `Отрицательный отступ ${v}px (${it.prop}) × ${it.n}`, ids: it.ids });
    else okSp.push(`${v}px × ${it.n}`);
  }
  // у Steppe в ките нет токенов отступов и скруглений — для Steppe-экранов эту мелочь не показываем
  const steppeScreen = stN > newN;
  if (okSp.length && !steppeScreen) R.info.push({ kind: 'spacing', text: `Отступы по шкале ДС, но без привязки к токенам spacing: ${okSp.join(', ')}` });
  if (okRad.length && !steppeScreen) R.info.push({ kind: 'radius', text: `Скругления по шкале ДС, но без привязки к токенам: ${okRad.join(', ')}` });
  for (const [k, it] of Object.entries(s.effects || {})) R.warnings.push({ kind: 'effect', text: `Тень/эффект ${k} без стиля × ${it.n}`, ids: it.ids });
  for (const [k, it] of Object.entries(s.vectors || {})) R.warnings.push({ kind: 'vector', text: `Нарисованная вручную иконка/фигура «${k}» ${it.w}×${it.h} × ${it.n} — если это иконка, возьмите её из Core Icons (или Tanba для Steppe)`, ids: it.ids });
  for (const [k, it] of Object.entries(s.overrides || {})) R.warnings.push({ kind: 'override', text: `Внутри инстанса перекрашено/переопределено мимо токенов: ${k} × ${it.n}`, ids: it.ids });
  report.push(R);
}

// локальные переменные и стили
const localVars = Object.values(variables).filter((v) => v.remote === false);
const localStyles = Object.values(styles).filter((v) => v.remote === false);

if (asJson) {
  console.log(JSON.stringify({ report, unknownKeys: Object.fromEntries(unknownKeys), localVars, localStyles }, null, 2));
  process.exit(0);
}

const out = [];
const tot = (k) => report.reduce((a, r) => a + r[k].length, 0);
out.push(`# Проверка макета по ДС`);
out.push('');
out.push(`Экранов: ${report.length}. Ошибок: ${tot('errors')}, предупреждений: ${tot('warnings')}, мелочей: ${tot('info')}.`);
if (localVars.length || localStyles.length) {
  out.push('');
  out.push(`**Локальные токены файла** (созданы в макете, а не взяты из библиотеки ДС): ` + [...localVars.map((v) => v.name), ...localStyles.map((v) => v.name)].slice(0, 15).join(', '));
}
for (const r of report) {
  out.push('');
  out.push(`## ${r.name} (${link(r.id)})`);
  const libs = Object.entries(r.libs).filter(([l]) => l !== '?').map(([l, n]) => `${l} ${n}`).join(', ');
  if (libs) out.push(`Компоненты: ${libs}${r.libs['?'] ? `, неизвестно ${r.libs['?']}` : ''}`);
  if (!r.errors.length && !r.warnings.length) out.push('✅ Нарушений не найдено.');
  for (const [title, list] of [['Ошибки', r.errors], ['Предупреждения', r.warnings], ['Мелочи', r.info]]) {
    if (!list.length) continue;
    out.push(`**${title}**`);
    for (const it of list) out.push(`- ${it.text}${it.ids && it.ids.length ? ' — ' + it.ids.map(link).join(', ') : ''}`);
  }
}
if (unknownKeys.size) {
  out.push('');
  out.push('## Уточнить библиотеку');
  out.push('Этих ключей нет в манифестах кита. Найди их через search_design_system (по имени, сверь componentKey) и запусти скрипт ещё раз с --libs. Не нашлось точного совпадения — это продуктовая или неопубликованная библиотека: в отчёт в «Сомнения», не в ошибки.');
  for (const [k, v] of unknownKeys) out.push(`- ${k} «${v.name}»${v.nested ? ` внутри «${v.nested}»` : ''} (${v.screen})`);
}
console.log(out.join('\n'));
