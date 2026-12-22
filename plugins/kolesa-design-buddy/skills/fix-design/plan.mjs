#!/usr/bin/env node
// План исправления макета по ДС. Работает с файлами в папке проверки (по умолчанию /tmp/ds-check).
//
//   node plan.mjs rules <audit-1.json> [audit-2.json …]   правила из ответов audit.js → rules.json; печатает, какие
//                                                         переменные и стили найти через search_design_system
//   node plan.mjs keys <search-1.json> [search-2.json …]  ключи из ответов search_design_system → keys.json
//   node plan.mjs script preview|apply --screens <id,id>  готовый текст apply.js для use_figma
//   node plan.mjs questions <preview-1.json> […] --file <fileKey>
//                                                         что исправлю сам / что спросить / что оставлю → Markdown
//   node plan.mjs decide "1а 2б 3-" [--recommended] [--skip <тип|id>,…]
//                                                         ответы дизайнера: буква варианта, «-» — не трогать
//   node plan.mjs summary <applied-1.json> […] --file <fileKey>   отчёт «что поменял» со ссылками на слои
//
// Общий флаг: --dir <папка> (по умолчанию /tmp/ds-check).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DEPRECATED_RE, deprecation } from '../check-design/marks.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..', '..'); // корень плагина
const readJson = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));

// ---------- аргументы ----------
const argv = process.argv.slice(2);
const cmd = argv.shift();
const opts = { dir: '/tmp/ds-check', files: [] };
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a === '--dir') opts.dir = argv[++i];
  else if (a === '--file') opts.fileKey = argv[++i];
  else if (a === '--screens') opts.screens = argv[++i].split(',').map((s) => s.trim().replace(/-/g, ':')).filter(Boolean);
  else if (a === '--recommended') opts.recommended = true;
  else if (a === '--skip') opts.skip = argv[++i].split(',').map((s) => s.trim()).filter(Boolean);
  else opts.files.push(a);
}
const P = (f) => path.join(opts.dir, f);
const save = (f, data) => { fs.mkdirSync(opts.dir, { recursive: true }); fs.writeFileSync(P(f), JSON.stringify(data, null, 2)); };
const load = (f, dflt) => (fs.existsSync(P(f)) ? readJson(P(f)) : dflt);
const die = (msg) => { console.error(msg); process.exit(1); };
const link = (id) => (opts.fileKey ? `[${id}](https://www.figma.com/design/${opts.fileKey}?node-id=${id.replace(/:/g, '-')})` : id);

// ---------- данные ДС ----------
const SPACING = [2, 4, 6, 8, 12, 16, 20, 24, 32, 40, 48, 56, 64];
const RADIUS = [4, 6, 8, 10, 12, 16, 18, 20, 24, 40, 48];
const WEIGHTS = { thin: 100, extralight: 200, light: 300, regular: 400, book: 400, medium: 500, semibold: 600, 'semi bold': 600, bold: 700, extrabold: 800, black: 900 };

function parseTokens(file) {
  const src = fs.readFileSync(path.join(root, 'kit', 'src', file), 'utf8');
  const colors = [], type = [];
  for (const m of src.matchAll(/--([a-z0-9-]+):\s*([^;]+);/g)) {
    const [, name, val] = m;
    const v = val.trim();
    let mm;
    if ((mm = v.match(/^#([0-9a-f]{6})$/i))) colors.push({ name, hex: '#' + mm[1].toLowerCase(), a: 1 });
    else if ((mm = v.match(/^rgba\((\d+),\s*(\d+),\s*(\d+),\s*([\d.]+)\)$/))) colors.push({ name, hex: '#' + [mm[1], mm[2], mm[3]].map((x) => (+x).toString(16).padStart(2, '0')).join(''), a: +mm[4] });
    else if ((mm = v.match(/^(\d{3})\s+(\d+)px\/(\d+)px/))) type.push({ name, weight: +mm[1], size: +mm[2], lh: +mm[3] });
  }
  return { colors, type };
}
const tNew = parseTokens('tokens/tokens.css');
const tSt = parseTokens('steppe/tokens.css');
const COLORS = [...tNew.colors, ...tSt.colors];
// текстовые стили: в новой ДС — все типографические токены, в Steppe — только 24 стиля --st-type-*
const TYPE_NEW = tNew.type;
const TYPE_ST = tSt.type.filter((t) => t.name.startsWith('st-type-'));

const TEXT_RE = /^(colors-(text|link)-|colors-(error|success)-text|st-fg-|st-[a-z-]*-on-)/;
const STROKE_RE = /^(colors-element-border|st-stroke-)/;
const ROLE_RU = { text: 'Цвет текста', fill: 'Заливка', stroke: 'Обводка' };

function deprecatedSwaps() {
  const published = load('published.json', {}); // его сохраняет проверка публикации из check-design
  const out = new Map();
  for (const file of ['core-ui.json', 'steppe.json', 'steppe-web.json']) {
    const m = readJson(path.join(root, 'manifest', file));
    for (const d of m.deprecated || []) {
      if (!d.key || !d.replacedBy) continue;
      const c = (m.components || []).find((x) => x.id === d.replacedBy);
      if (!c || !c.figma) continue;
      const toKey = c.figma.componentSetKey || c.figma.componentKey || null;
      const v = DEPRECATED_RE.test(d.name) ? { ok: true } : deprecation(published, d.key, toKey);
      const toName = (d.replacedByFigma && d.replacedByFigma.name) || c.figma.setName || c.name;
      out.set(d.key, { name: d.name, confirmed: v.ok, why: v.why, toName, toSetKey: c.figma.componentSetKey || null, toKey: c.figma.componentKey || null });
    }
  }
  return out;
}

function systemKeys() {
  const res = { new: new Set(), steppe: new Set() };
  for (const [file, set] of [['core-ui.json', res.new], ['steppe.json', res.steppe], ['steppe-web.json', res.steppe]]) {
    const m = readJson(path.join(root, 'manifest', file));
    for (const c of m.components || []) for (const k of [c.figma && c.figma.componentSetKey, c.figma && c.figma.componentKey]) if (k) set.add(k);
  }
  return res;
}

// css-имя токена → как назвать его дизайнеру и как искать в библиотеке
const prettyToken = (n) => n.replace(/^st-type-/, '').replace(/^st-/, '').replace(/^colors-/, '');
const searchQuery = (n) => prettyToken(n).replace(/-/g, ' ');
const norm = (s) => String(s).toLowerCase().replace(/[^a-z0-9а-я]+/g, '-').replace(/^-|-$/g, '');

// ---------- rules ----------
function cmdRules() {
  if (!opts.files.length) die('usage: node plan.mjs rules /tmp/ds-check/audit-*.json');
  const audits = opts.files.map(readJson);
  const screens = audits.flatMap((a) => a.screens || []);
  if (!screens.length) die('В ответах аудита нет экранов (screensOnly?): запусти audit.js по экранам.');
  // какие переменные уже есть в файле — чтобы рекомендовать привычные
  const used = {};
  for (const a of audits) for (const v of Object.values(a.variables || {})) if (v.name) used[norm(v.name)] = (used[norm(v.name)] || 0) + (v.n || 1);
  const usedCount = (css) => used[css] || used[css.replace(/^st-/, '')] || 0;
  const byUse = (list) => [...list].sort((x, y) => usedCount(y.name) - usedCount(x.name));

  // библиотека экрана: новая ДС или Steppe — по компонентам, которые дизайнер поставил сам
  const sysKeys = systemKeys();
  const sysOf = (s) => {
    let nw = 0, st = 0;
    for (const [k, it] of Object.entries(s.instances || {})) { if (sysKeys.new.has(k)) nw += it.n; if (sysKeys.steppe.has(k)) st += it.n; }
    return nw && !st ? 'new' : st && !nw ? 'steppe' : 'any';
  };
  const colorSys = new Map(); // цвет → какие ДС у экранов, где он встречается
  for (const s of screens) for (const k of Object.keys(s.colors || {})) { const set = colorSys.get(k) || new Set(); set.add(sysOf(s)); colorSys.set(k, set); }
  const poolFor = (k) => {
    const set = colorSys.get(k) || new Set(['any']);
    if (set.size === 1 && set.has('new')) return COLORS.filter((t) => !t.name.startsWith('st-'));
    if (set.size === 1 && set.has('steppe')) return COLORS.filter((t) => t.name.startsWith('st-'));
    return COLORS;
  };

  const rules = [];
  let ci = 0, ti = 0, si = 0, ri = 0, wi = 0;

  // цвета
  const colorKeys = new Set();
  for (const s of screens) for (const k of Object.keys(s.colors || {})) if (k !== 'gradient') colorKeys.add(k);
  for (const k of colorKeys) {
    const [hx, pct] = k.split(' ');
    const a = pct ? parseInt(pct) / 100 : 1;
    const pool = poolFor(k);
    const exact = pool.filter((t) => t.hex === hx && Math.abs(t.a - a) < 0.02);
    const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
    const [cr, cg, cb] = rgb(hx);
    const nearIn = (list) => {
      let near = null;
      for (const t of list) {
        const [r2, g2, b2] = rgb(t.hex);
        const d = Math.sqrt((cr - r2) ** 2 + (cg - g2) ** 2 + (cb - b2) ** 2) + Math.abs(a - t.a) * 255;
        if (!near || d < near.d) near = { ...t, d };
      }
      return near && near.d < 24 ? near : null; // дальше — цвета нет в ДС, не угадываем
    };
    // токены, подходящие по роли: цвет текста — только текстовые, обводка — бордеры (или любые не текстовые)
    const forRole = (list, role) => {
      const text = list.filter((t) => TEXT_RE.test(t.name)), notText = list.filter((t) => !TEXT_RE.test(t.name));
      if (role === 'text') return text;
      if (role === 'stroke') { const st = notText.filter((t) => STROKE_RE.test(t.name)); return st.length ? st : notText; }
      const fill = notText.filter((t) => !STROKE_RE.test(t.name));
      return fill.length ? fill : notText;
    };
    for (const role of ['text', 'fill', 'stroke']) {
      let options = [];
      let exactRole = false;
      if (exact.length) {
        options = forRole(exact, role);
        exactRole = options.length > 0;
        if (!options.length && role !== 'text') options = exact; // точный цвет есть, но в другой роли — спросим
      }
      if (!options.length) { const n = nearIn(forRole(pool, role)); if (n) options = [n]; }
      if (!options.length) continue;
      options = byUse(options).slice(0, 4);
      const alphas = Object.fromEntries(options.map((t) => [t.name, t.a]));
      rules.push({ id: `C${++ci}`, type: 'color', hex: hx, a, role, options: options.map((t) => t.name), alphas, exact: exactRole, label: `${ROLE_RU[role]} ${k}` });
    }
  }

  // текст без стиля
  const textKeys = new Map();
  for (const s of screens) for (const [k, it] of Object.entries(s.text || {})) if (!textKeys.has(k)) textKeys.set(k, it.sample || '');
  for (const [k, sample] of textKeys) {
    const m = k.match(/^(.*) (\S+(?: \S+)?) ([\d.]+)\/(\S+)$/);
    if (!m) continue;
    const [, family, style, size, lhRaw] = m;
    if (/sf pro/i.test(family)) continue; // системный шрифт iOS — допустим
    const lh = /^[\d.]+$/.test(lhRaw) ? +lhRaw : null;
    const web = /open sans/i.test(family); // веб-Steppe: Semibold = 600, в токенах кита — 500 (Roboto Medium)
    let w = WEIGHTS[style.toLowerCase()] || 400;
    if (web && w === 600) w = 500;
    const steppe = /roboto/i.test(family) || web;
    const pool = steppe ? TYPE_ST : TYPE_NEW;
    const inDs = steppe || /golos/i.test(family);
    let hits = pool.filter((t) => t.size === +size && t.weight === w && (lh == null || t.lh === lh));
    let exact = inDs && lh != null && hits.length > 0;
    if (!hits.length) hits = pool.filter((t) => t.size === +size && t.weight === w);
    if (!hits.length) hits = pool.filter((t) => t.size === +size);
    if (!hits.length) continue;
    rules.push({ id: `T${++ti}`, type: 'text', family, style, size: +size, lh: lh == null ? lhRaw : lh, options: hits.slice(0, 4).map((t) => t.name), exact, fontChange: !inDs, sample, label: `Текст ${family} ${style} ${size}/${lhRaw}` });
  }

  // отступы и скругления вне шкалы
  const near2 = (v, scale) => {
    const lo = [...scale].reverse().find((x) => x <= v), hi = scale.find((x) => x >= v);
    const opt = [lo, hi].filter((x) => x != null && x !== v);
    const uniq = [...new Set(opt)].sort((x, y) => Math.abs(x - v) - Math.abs(y - v));
    const auto = uniq.length && Math.abs(uniq[0] - v) <= 2 && (uniq.length < 2 || Math.abs(uniq[0] - v) < Math.abs(uniq[1] - v));
    const tie = uniq.length === 2 && Math.abs(uniq[0] - v) === Math.abs(uniq[1] - v);
    return { options: uniq, auto: !!auto, tie };
  };
  const spVals = new Set(), raVals = new Set();
  for (const s of screens) {
    for (const k of Object.keys(s.spacing || {})) { const [v, kind] = k.split('|'); if (kind === 'off' && +v <= 64) spVals.add(+v); }
    for (const k of Object.keys(s.radius || {})) { const [v, kind] = k.split('|'); if (kind === 'off' && +v <= 48) raVals.add(+v); }
  }
  for (const v of [...spVals].sort((x, y) => x - y)) { const n = near2(v, SPACING); if (n.options.length) rules.push({ id: `P${++si}`, type: 'spacing', value: v, options: n.options, exact: n.auto, tie: n.tie, label: `Отступ ${v}px` }); }
  for (const v of [...raVals].sort((x, y) => x - y)) { const n = near2(v, RADIUS); if (n.options.length) rules.push({ id: `R${++ri}`, type: 'radius', value: v, options: n.options, exact: n.auto, tie: n.tie, label: `Скругление ${v}px` }); }

  // устаревшие компоненты с известной заменой
  const swaps = deprecatedSwaps();
  const seen = new Set();
  for (const s of screens) for (const key of Object.keys(s.instances || {})) {
    if (seen.has(key) || !swaps.has(key)) continue;
    seen.add(key);
    const d = swaps.get(key);
    rules.push({ id: `S${++wi}`, type: 'swap', key, name: d.name, toName: d.toName, toSetKey: d.toSetKey, toKey: d.toKey, options: ['swap'], exact: true, confirmed: d.confirmed, why: d.why, label: `${d.confirmed ? 'Устаревший' : 'Возможно, устаревший'} «${d.name}» → «${d.toName}»` });
  }

  save('rules.json', { screens: screens.map((s) => ({ id: s.id, name: s.name })), rules });
  // что найти через search_design_system
  const vars = new Set(), styles = new Set();
  for (const r of rules) for (const o of r.options) { if (r.type === 'color') vars.add(o); if (r.type === 'text') styles.add(o); }
  const queries = [...[...vars].map((n) => ({ entity: 'variable', query: searchQuery(n) })), ...[...styles].map((n) => ({ entity: 'style', query: searchQuery(n) }))];
  const cnt = (t) => rules.filter((r) => r.type === t).length;
  console.log(`Правил: цвета ${cnt('color')}, текст ${cnt('text')}, отступы ${cnt('spacing')}, скругления ${cnt('radius')}, замены компонентов ${cnt('swap')}. Сохранено: ${P('rules.json')}`);
  console.log(`Экраны: ${screens.map((s) => s.id).join(',')}`);
  if (queries.length) {
    console.log(`\nНайди ключи одним вызовом search_design_system (queries ниже, по 20 за вызов), сохрани ответы в ${P('search-*.json')} и запусти: node plan.mjs keys ${P('search-*.json')}`);
    console.log(JSON.stringify(queries));
  }
}

// ---------- keys ----------
function cmdKeys() {
  if (!opts.files.length) die('usage: node plan.mjs keys /tmp/ds-check/search-*.json');
  const { rules } = load('rules.json', null) || die('Сначала node plan.mjs rules …');
  const found = [];
  const walk = (o, entity) => {
    if (Array.isArray(o)) { o.forEach((x) => walk(x, entity)); return; }
    if (!o || typeof o !== 'object') return;
    const ent = o.entity || entity;
    const key = o.key || o.variableKey || o.styleKey;
    if (typeof o.name === 'string' && typeof key === 'string') found.push({ name: o.name, key, entity: ent || null, lib: o.libraryName || o.library || null });
    for (const v of Object.values(o)) if (v && typeof v === 'object') walk(v, ent);
  };
  for (const f of opts.files) walk(readJson(f), null);
  const keys = load('keys.json', {});
  const need = new Map();
  for (const r of rules) for (const o of r.options) if (r.type === 'color' || r.type === 'text') need.set(o, r.type === 'color' ? 'variable' : 'style');
  const missing = [];
  for (const [css, entity] of need) {
    if (keys[css]) continue;
    const short = css.replace(/^st-(type-)?/, '').replace(/^colors-/, '');
    const cands = found.filter((f) => (!f.entity || f.entity === entity) && (() => {
      const n = norm(f.name);
      return n === css || n === css.replace(/^st-(type-)?/, '') || n.endsWith('-' + css.replace(/^st-(type-)?/, '')) || (entity === 'variable' && n.endsWith('-' + short) && n.includes('color'));
    })());
    if (cands.length) keys[css] = { key: cands[0].key, name: cands[0].name, lib: cands[0].lib };
    else missing.push(css);
  }
  save('keys.json', keys);
  console.log(`Ключей найдено: ${Object.keys(keys).length}. Сохранено: ${P('keys.json')}`);
  for (const [css, k] of Object.entries(keys)) console.log(`- ${css} → ${k.name}${k.lib ? ` (${k.lib})` : ''}`);
  if (missing.length) console.log(`\nНе нашлись (эти варианты отпадут, правило уйдёт в «спросить» или «не исправляю»): ${missing.join(', ')}`);
}

// ---------- script ----------
function cmdScript() {
  const mode = opts.files[0];
  if (!['preview', 'apply'].includes(mode) || !opts.screens || !opts.screens.length) die('usage: node plan.mjs script preview|apply --screens 1:2,1:3');
  const state = load('rules.json', null) || die('Сначала node plan.mjs rules …');
  const keys = load('keys.json', {});
  let rules = state.rules;
  if (mode === 'apply') {
    rules = rules.filter((r) => r.choice && r.choice !== 'skip');
    if (!rules.length) die('Нечего применять: ни у одного правила нет выбранного варианта (node plan.mjs questions / decide).');
  }
  const flatKeys = Object.fromEntries(Object.entries(keys).map(([k, v]) => [k, v.key]));
  const tpl = fs.readFileSync(path.join(here, 'apply.js'), 'utf8');
  const out = tpl
    .replace(/\/\*__MODE__\*\/'preview'/, JSON.stringify(mode))
    .replace(/\/\*__SCREENS__\*\/\[\]/, JSON.stringify(opts.screens))
    .replace(/\/\*__RULES__\*\/\[\]/, JSON.stringify(rules.map(({ label, sample, ...r }) => r)))
    .replace(/\/\*__KEYS__\*\/\{\}/, JSON.stringify(flatKeys));
  if (out.length > 49000) die(`Скрипт ${out.length} символов — больше лимита use_figma. Раздели экраны на меньшие пачки или убери пропущенные правила.`);
  process.stdout.write(out);
}

// ---------- merge preview / applied ----------
function mergeRuns(files) {
  const runs = files.map(readJson);
  const by = {}, unresolved = new Set(), errors = [], missing = [];
  for (const r of runs) {
    (r.unresolved || []).forEach((x) => unresolved.add(x));
    errors.push(...(r.errors || []));
    missing.push(...(r.missing || []));
    for (const [id, s] of Object.entries(r.rules || {})) {
      const b = by[id] || (by[id] = { n: 0, ids: [], screens: new Set(), variants: [], inexact: 0, changed: [] });
      b.n += s.n; s.ids.forEach((x) => b.ids.length < 3 && b.ids.push(x)); s.screens.forEach((x) => b.screens.add(x));
      (s.variants || []).forEach((v) => b.variants.length < 3 && b.variants.push(v));
      b.inexact += s.inexact || 0;
      (s.changed || []).forEach((x) => b.changed.push(x));
    }
  }
  return { by, unresolved, errors, missing };
}

const LETTERS = ['а', 'б', 'в', 'г', 'д'];
const optText = (r, o, keys) => {
  if (r.type === 'color' || r.type === 'text') return keys[o] ? keys[o].name : prettyToken(o);
  if (r.type === 'spacing' || r.type === 'radius') return `${o}px`;
  return `заменить на «${r.toName}»`;
};
const where = (b) => `${b.n} ${plural(b.n, 'слой', 'слоя', 'слоёв')} на ${b.screens.size} ${plural(b.screens.size, 'экране', 'экранах', 'экранах')}`;
function plural(n, one, few, many) { const m = n % 10, h = n % 100; return m === 1 && h !== 11 ? one : m >= 2 && m <= 4 && (h < 12 || h > 14) ? few : many; }

// ---------- questions ----------
function cmdQuestions() {
  if (!opts.files.length) die('usage: node plan.mjs questions /tmp/ds-check/preview-*.json --file <fileKey>');
  const state = load('rules.json', null) || die('Сначала node plan.mjs rules …');
  const keys = load('keys.json', {});
  const { by, unresolved, errors, missing } = mergeRuns(opts.files);
  const auto = [], ask = [], leave = [];
  let q = 0;
  for (const r of state.rules) {
    const b = by[r.id];
    delete r.choice; delete r.q; r.status = 'none';
    if (!b || !b.n) continue;
    r.count = b.n; r.ids = b.ids; r.screenCount = b.screens.size;
    r.all = r.all || r.options; // варианты до проверки в Figma — по ним решаем, бесспорно ли
    let options = r.all;
    if (r.type === 'color' || r.type === 'text') options = options.filter((o) => keys[o] && !unresolved.has(o));
    if (r.type === 'swap' && unresolved.has(r.toName || r.toSetKey || r.toKey)) options = [];
    if (!options.length) { r.status = 'leave'; r.why = 'не нашёл в библиотеке ДС, к чему привязать'; leave.push([r, b]); continue; }
    r.options = options;
    const isAuto = r.type === 'swap' ? b.inexact === 0 && r.confirmed
      : r.type === 'spacing' || r.type === 'radius' ? r.exact
      : r.exact && r.all.length === 1;
    if (r.type === 'swap') { r.variants = b.variants; r.inexact = b.inexact; }
    if (isAuto) { r.status = 'auto'; r.choice = options[0]; auto.push([r, b]); }
    else { r.status = 'ask'; r.q = ++q; ask.push([r, b]); }
  }
  save('rules.json', state);

  const out = [];
  const total = auto.reduce((a, [, b]) => a + b.n, 0);
  out.push(`**Исправлю сам** — ${auto.length ? `${total} ${plural(total, 'слой', 'слоя', 'слоёв')}` : 'бесспорного нет'}`);
  for (const [r, b] of auto) {
    const to = r.type === 'swap' ? `«${r.toName}» (вариант совпал)` : optText(r, r.choice, keys);
    out.push(`- ${r.label} → ${to}: ${where(b)}, например ${b.ids.map(link).join(', ')}`);
  }
  if (ask.length) {
    out.push('');
    out.push('**Нужен твой выбор** — ответь, например, «1а 2б 3-» («-» — не трогать):');
    for (const [r, b] of ask) {
      let head = `${r.q}. ${r.label}${r.sample ? ` («${r.sample}»)` : ''}: ${where(b)}, например ${b.ids.map(link).join(', ')}.`;
      if (r.type === 'color' && !r.exact) head += ' Точного токена нет, ближайший чуть отличается по цвету.';
      if (r.type === 'text' && r.fontChange) head += ` Шрифт ${r.family} не из ДС — стиль сменит его на шрифт ДС.`;
      if (r.type === 'text' && !r.fontChange && !r.exact) head += ' Точного стиля нет, ближайший отличается межстрочным или начертанием.';
      if (r.type === 'spacing' || r.type === 'radius') head += ' Значение заметно меняется — посмотри, как лучше.';
      if (r.type === 'swap' && !r.confirmed) head += ` Не уверен, что компонент старый: ${r.why}.`;
      if (r.type === 'swap' && b.inexact) head += ` Не все свойства старого компонента нашлись у нового: ${[...new Set(r.variants.flatMap((v) => v.missed))].join(', ') || 'варианты'} — проверь после замены.`;
      out.push(head);
      const opts2 = r.options.map((o, i) => `${LETTERS[i]}) ${optText(r, o, keys)}${i === 0 && r.options.length > 1 && !r.tie ? ' — рекомендую' : ''}`);
      opts2.push('-) не трогать');
      out.push('   ' + opts2.join('; '));
    }
  }
  if (leave.length) {
    out.push('');
    out.push('**Не смогу исправить сам:**');
    for (const [r, b] of leave) out.push(`- ${r.label}: ${where(b)} — ${r.why}`);
  }
  if (missing.length) out.push(`\nЭкраны не найдены: ${missing.join(', ')}`);
  if (errors.length) out.push(`\nОшибки при просмотре: ${errors.slice(0, 5).map((e) => `${e.rule} ${e.id}: ${e.msg}`).join('; ')}`);
  console.log(out.join('\n'));
}

// ---------- decide ----------
function cmdDecide() {
  const state = load('rules.json', null) || die('Сначала node plan.mjs rules …');
  const answers = opts.files.join(' ');
  const skipTypes = new Set(opts.skip || []);
  const byQ = new Map(state.rules.filter((r) => r.status === 'ask').map((r) => [r.q, r]));
  const done = [];
  for (const r of state.rules) {
    if (r.status === 'ask') r.choice = opts.recommended && (r.options.length === 1 || !r.tie) ? r.options[0] : 'skip'; // при равных вариантах рекомендации нет
    if (skipTypes.has(r.type) || skipTypes.has(r.id)) r.choice = 'skip';
  }
  for (const m of answers.matchAll(/(\d+)\s*[=:)]?\s*([абвгдabcde]|-|н)/gi)) {
    const r = byQ.get(+m[1]);
    if (!r) { done.push(`вопроса ${m[1]} нет`); continue; }
    const l = m[2].toLowerCase();
    const i = LETTERS.indexOf(l) >= 0 ? LETTERS.indexOf(l) : 'abcde'.indexOf(l);
    r.choice = l === '-' || l === 'н' || i < 0 || i >= r.options.length ? 'skip' : r.options[i];
  }
  save('rules.json', state);
  const go = state.rules.filter((r) => r.choice && r.choice !== 'skip');
  const skipped = state.rules.filter((r) => r.choice === 'skip');
  console.log(`Применю ${go.length} ${plural(go.length, 'правило', 'правила', 'правил')}, пропущу ${skipped.length}.`);
  for (const r of go) console.log(`+ ${r.id} ${r.label} → ${r.choice === 'swap' ? r.toName : r.choice}`);
  for (const r of skipped) console.log(`- ${r.id} ${r.label} — не трогаю`);
  if (done.length) console.log(done.join('\n'));
}

// ---------- summary ----------
function cmdSummary() {
  if (!opts.files.length) die('usage: node plan.mjs summary /tmp/ds-check/applied-*.json --file <fileKey>');
  const state = load('rules.json', null) || die('Нет rules.json');
  const keys = load('keys.json', {});
  const { by, errors } = mergeRuns(opts.files);
  const out = ['**Что поменял:**'];
  let any = false;
  for (const r of state.rules) {
    const b = by[r.id];
    if (!b || !b.changed.length) continue;
    any = true;
    const to = r.type === 'swap' ? `«${r.toName}»` : optText(r, r.choice, keys);
    const more = b.changed.length > 5 ? ` и ещё ${b.changed.length - 5}` : '';
    out.push(`- ${r.label} → ${to}: ${b.changed.length} ${plural(b.changed.length, 'слой', 'слоя', 'слоёв')} — ${b.changed.slice(0, 5).map(link).join(', ')}${more}`);
  }
  if (!any) out.push('- ничего');
  const skipped = state.rules.filter((r) => r.status !== 'none' && (r.choice === 'skip' || r.status === 'leave'));
  if (skipped.length) {
    out.push('', '**Не трогал:**');
    for (const r of skipped) out.push(`- ${r.label}: ${r.count} ${plural(r.count, 'слой', 'слоя', 'слоёв')}${r.status === 'leave' ? ` — ${r.why}` : ' — по твоему выбору'}${r.ids ? `, например ${r.ids.map(link).join(', ')}` : ''}`);
  }
  const failed = [];
  for (const e of errors.slice(0, 10)) failed.push(`- ${(state.rules.find((r) => r.id === e.rule) || {}).label || e.rule}: ${link(e.id)} — ${e.msg}`);
  // выбрано, но ничего не поменялось (не подключилась переменная, стиль или компонент)
  for (const r of state.rules) {
    if (!r.choice || r.choice === 'skip' || errors.some((e) => e.rule === r.id)) continue;
    const b = by[r.id];
    if (b && b.changed.length) continue;
    if (b && b.n) failed.push(`- ${r.label}: не удалось подключить ${r.type === 'swap' ? `«${r.toName}»` : optText(r, r.choice, keys)}, слои остались как были${r.ids ? `, например ${r.ids.map(link).join(', ')}` : ''}`);
  }
  if (failed.length) out.push('', '**Не получилось:**', ...failed);
  console.log(out.join('\n'));
}

const CMDS = { rules: cmdRules, keys: cmdKeys, script: cmdScript, questions: cmdQuestions, decide: cmdDecide, summary: cmdSummary };
if (!CMDS[cmd]) die('usage: node plan.mjs rules|keys|script|questions|decide|summary … (см. шапку файла)');
CMDS[cmd]();
