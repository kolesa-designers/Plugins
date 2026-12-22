#!/usr/bin/env node
// Правка текстов в макете — помощник для скилла edit-texts. Рабочие файлы — в /tmp/pomogayka-texts.
//
//   node plan.mjs script collect --screens 1:2,1:3   текст texts.js для use_figma: собрать тексты (макет не меняется)
//   node plan.mjs script kz --screens 1:2            текст texts.js: копии экранов для казахской версии + их тексты
//   node plan.mjs list <collect-*.json…>             список текстов с номерами T1, T2… (одинаковые тексты — одной строкой)
//   node plan.mjs questions [plan.json] --file KEY   план для дизайнера: «исправлю сам», «нужен твой выбор», «не трогаю»
//   node plan.mjs decide "1а 2б 3-" [--recommended] [--no-auto]   ответ дизайнера → changes.json
//   node plan.mjs script apply                       текст texts.js: применить changes.json
//   node plan.mjs summary <applied-*.json…> --file KEY   отчёт «что поменял» со ссылками на слои
//
// plan.json пишет Claude (по умолчанию /tmp/pomogayka-texts/plan.json):
//   { "items": [
//     { "t": "T3", "type": "auto",   "to": "новый текст", "why": "причина из редполитики" },
//     { "t": "T5", "type": "choice", "options": ["вариант а", "вариант б"], "recommended": 0, "why": "…" },
//     { "t": "T7", "type": "note",   "why": "почему не трогаю (цена — к UX-редактору и т. п.)" } ] }
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const DIR = '/tmp/pomogayka-texts';
fs.mkdirSync(DIR, { recursive: true });

const die = (m) => { console.error(m); process.exit(1); };
const readJson = (f) => {
  const raw = fs.readFileSync(f, 'utf8').trim();
  try { return JSON.parse(raw); } catch (e) {
    // ответ use_figma иногда сохраняют обёрнутым в текст — берём первый JSON-объект
    const a = raw.indexOf('{'), b = raw.lastIndexOf('}');
    if (a >= 0 && b > a) return JSON.parse(raw.slice(a, b + 1));
    throw e;
  }
};
const load = (name, def) => { const f = path.join(DIR, name); return fs.existsSync(f) ? readJson(f) : def; };
const save = (name, v) => fs.writeFileSync(path.join(DIR, name), JSON.stringify(v, null, 2));

const [cmd, ...rest] = process.argv.slice(2);
const opts = { files: [] };
for (let i = 0; i < rest.length; i++) {
  const a = rest[i];
  if (a === '--screens') opts.screens = rest[++i].split(',').map((s) => s.trim().replace('-', ':')).filter(Boolean);
  else if (a === '--file') opts.file = rest[++i];
  else if (a === '--recommended') opts.recommended = true;
  else if (a === '--no-auto') opts.noAuto = true;
  else opts.files.push(a);
}

const link = (key, id) => key ? `https://www.figma.com/design/${key}?node-id=${id.replace(':', '-')}` : `узел ${id}`;
const q = (s) => `«${String(s).replace(/\n/g, ' ⏎ ')}»`;
const LETTERS = 'абвгде';

// ---------- script ----------
function cmdScript() {
  const mode = opts.files[0];
  if (!['collect', 'kz', 'apply'].includes(mode)) die('usage: node plan.mjs script collect|kz --screens 1:2,1:3  |  node plan.mjs script apply');
  let screens = [], changes = [];
  if (mode === 'apply') {
    changes = load('changes.json', null) || die('Сначала node plan.mjs decide …');
    if (!changes.length) die('Нечего применять: в changes.json нет правок.');
  } else {
    screens = opts.screens || die('Укажи экраны: --screens 1:2,1:3');
  }
  const tpl = fs.readFileSync(path.join(here, 'texts.js'), 'utf8');
  const out = tpl
    .replace(/\/\*__MODE__\*\/'collect'/, JSON.stringify(mode))
    .replace(/\/\*__SCREENS__\*\/\[\]/, JSON.stringify(screens))
    .replace(/\/\*__CHANGES__\*\/\[\]/, JSON.stringify(changes.map(({ ids, from, to }) => ({ ids, from, to }))));
  if (out.length > 49000) die(`Скрипт ${out.length} символов — больше лимита use_figma. Применяй правки пачками: раздели plan.json по экранам.`);
  process.stdout.write(out);
}

// ---------- list ----------
function cmdList() {
  if (!opts.files.length) die('usage: node plan.mjs list /tmp/pomogayka-texts/collect-*.json');
  const runs = opts.files.map(readJson);
  const screens = {}, idScreen = {}, groups = new Map(), master = [], missing = [], errors = [];
  let hidden = 0, more = false, fileKey = opts.file || null, file = null;
  for (const r of runs) {
    fileKey = fileKey || r.fileKey; file = file || r.file;
    (r.screens || []).forEach((s) => { screens[s.id] = s; });
    for (const t of r.texts || []) {
      const k = t.text;
      let g = groups.get(k);
      if (!g) { g = { text: t.text, cut: t.cut, ids: [], screens: [], inst: t.inst, prop: t.prop, fixed: false, size: t.size }; groups.set(k, g); }
      g.ids.push(t.id);
      idScreen[t.id] = t.screen;
      if (!g.screens.includes(t.screen)) g.screens.push(t.screen);
      g.fixed = g.fixed || t.fixed || t.trunc;
    }
    hidden += (r.skipped && r.skipped.hidden) || 0;
    master.push(...((r.skipped && r.skipped.master) || []));
    missing.push(...(r.missing || []));
    errors.push(...(r.errors || []));
    more = more || r.more;
  }
  const list = [...groups.values()].map((g, i) => ({ t: 'T' + (i + 1), ...g }));
  save('texts.json', { fileKey, file, screens, idScreen, list, copies: runs.flatMap((r) => r.copies || []) });
  console.log(`Файл: ${file || '—'}${fileKey ? ` (${fileKey})` : ''}`);
  for (const sid of Object.keys(screens)) {
    const s = screens[sid];
    console.log(`\n## ${s.name} (${s.id}, ${s.w}×${s.h})`);
    for (const g of list.filter((x) => x.screens[0] === sid)) {
      const tags = [g.ids.length > 1 ? `×${g.ids.length}` : '', g.inst ? `в компоненте «${g.inst}»` : '', g.fixed ? 'рамка фиксированной ширины' : '', g.cut ? 'текст обрезан в списке' : '', g.size !== 'mixed' ? `${g.size}px` : ''].filter(Boolean).join(', ');
      console.log(`${g.t} ${q(g.text)}${tags ? `  [${tags}]` : ''}`);
    }
  }
  if (hidden) console.log(`\nСкрытые слои не берём: ${hidden}.`);
  if (master.length) console.log(`Внутри мастер-компонентов, не трогаю (${master.length}): ${master.slice(0, 10).map((m) => q(m.text)).join(', ')}`);
  if (missing.length) console.log(`Не нашлись узлы: ${missing.join(', ')}`);
  if (errors.length) console.log(`Ошибки: ${errors.map((e) => `${e.id}: ${e.msg}`).join('; ')}`);
  if (more) console.log('\nТекстов больше 400 — собрал не все. Прогони collect меньшими пачками экранов.');
}

// ---------- questions ----------
function readPlan() {
  const f = opts.files[0] || path.join(DIR, 'plan.json');
  const plan = readJson(f);
  const texts = load('texts.json', null) || die('Сначала node plan.mjs list …');
  const byT = Object.fromEntries(texts.list.map((g) => [g.t, g]));
  const items = (plan.items || plan).map((it, i) => {
    const g = byT[it.t] || die(`В plan.json пункт ${i + 1}: нет текста ${it.t} в списке.`);
    if (it.type === 'auto' && typeof it.to !== 'string') die(`Пункт ${it.t}: у auto нужен "to".`);
    if (it.type === 'choice' && !(Array.isArray(it.options) && it.options.length)) die(`Пункт ${it.t}: у choice нужны "options".`);
    if (g.cut && it.type !== 'note') die(`Пункт ${it.t}: текст длиннее 800 символов, целиком не собран — такой текст не правлю скриптом, оставь его note.`);
    return { ...it, g };
  });
  return { items, texts };
}

function cmdQuestions() {
  const { items, texts } = readPlan();
  const key = opts.file || texts.fileKey;
  // сначала «исправлю сам», потом «нужен выбор» — номера идут подряд по разделам
  let n = 0;
  const order = { auto: 0, choice: 1, note: 2 };
  const numbered = [...items].sort((a, b) => order[a.type] - order[b.type])
    .map((it) => ({ ...it, n: it.type === 'note' ? null : ++n }));
  save('plan-state.json', numbered.map(({ g, ...it }) => it));
  const where = (it) => {
    const s = texts.screens[it.g.screens[0]];
    const more = it.g.ids.length > 1 ? ` (${it.g.ids.length} места)` : '';
    return `${s ? s.name : it.g.screens[0]}${more}, ${link(key, it.g.ids[0])}`;
  };
  const auto = numbered.filter((x) => x.type === 'auto');
  const choice = numbered.filter((x) => x.type === 'choice');
  const notes = numbered.filter((x) => x.type === 'note');
  if (auto.length) {
    console.log('### Исправлю сам\n');
    console.log('| № | Было | Стало | Почему | Где |\n|---|---|---|---|---|');
    for (const it of auto) console.log(`| ${it.n} | ${q(it.g.text)} | ${q(it.to)} | ${it.why || ''} | ${where(it)} |`);
  }
  if (choice.length) {
    console.log('\n### Нужен твой выбор\n');
    for (const it of choice) {
      console.log(`**${it.n}.** ${q(it.g.text)} — ${it.why || ''} (${where(it)})`);
      it.options.forEach((o, j) => console.log(`   ${LETTERS[j]}) ${q(o)}${it.recommended === j ? ' — советую' : ''}`));
      console.log('   -) не трогать');
    }
  }
  if (notes.length) {
    console.log('\n### Не трогаю\n');
    for (const it of notes) console.log(`- ${q(it.g.text)} — ${it.why || ''} (${where(it)})`);
  }
  if (!auto.length && !choice.length) console.log('Править нечего.');
}

// ---------- decide ----------
function cmdDecide() {
  const state = load('plan-state.json', null) || die('Сначала node plan.mjs questions …');
  const texts = load('texts.json', null) || die('Сначала node plan.mjs list …');
  const byT = Object.fromEntries(texts.list.map((g) => [g.t, g]));
  const answer = (opts.files[0] || '').toLowerCase().replace(/ё/g, 'е');
  const picks = {};
  for (const m of answer.matchAll(/(\d+)\s*([абвгдеabcdef]|-|—)/g)) {
    const n = +m[1];
    const c = m[2];
    picks[n] = c === '-' || c === '—' ? 'skip' : 'abcdef'.includes(c) ? 'abcdef'.indexOf(c) : LETTERS.indexOf(c);
  }
  const changes = [], lines = [], skipped = [];
  for (const it of state) {
    if (it.type === 'note') continue;
    const g = byT[it.t];
    let to = null;
    if (it.type === 'auto') {
      if (picks[it.n] === 'skip' || opts.noAuto) { skipped.push(it.n); continue; }
      to = it.to;
    } else {
      let p = picks[it.n];
      if (p === undefined && opts.recommended && typeof it.recommended === 'number') p = it.recommended;
      if (p === undefined || p === 'skip') { skipped.push(it.n); continue; }
      if (!it.options[p]) die(`Пункт ${it.n}: варианта «${LETTERS[p]}» нет.`);
      to = it.options[p];
    }
    if (to === g.text) continue;
    changes.push({ t: it.t, ids: g.ids, from: g.text, to });
    lines.push(`${it.n}. ${q(g.text)} → ${q(to)}${g.ids.length > 1 ? ` (${g.ids.length} места)` : ''}`);
  }
  save('changes.json', changes);
  console.log(changes.length ? `Применю (${changes.length}):\n${lines.join('\n')}` : 'Нечего применять.');
  if (skipped.length) console.log(`Не трогаю: ${skipped.join(', ')}`);
}

// ---------- summary ----------
function cmdSummary() {
  if (!opts.files.length) die('usage: node plan.mjs summary /tmp/pomogayka-texts/applied-*.json --file KEY');
  const runs = opts.files.map(readJson);
  const texts = load('texts.json', { screens: {}, list: [] });
  const changes = load('changes.json', []);
  const key = opts.file || texts.fileKey || (runs.find((r) => r.fileKey) || {}).fileKey;
  const byId = {};
  for (const c of changes) for (const id of c.ids) byId[id] = c;
  const screenOf = texts.idScreen || {};
  const done = runs.flatMap((r) => r.done || []);
  const stale = runs.flatMap((r) => r.stale || []);
  const errors = runs.flatMap((r) => r.errors || []);
  const missing = runs.flatMap((r) => r.missing || []);
  const grew = done.filter((d) => d.grew && d.fixed);
  const seen = new Set();
  console.log(`Поменял текстов: ${done.length}.`);
  for (const d of done) {
    const c = byId[d.id];
    if (!c || seen.has(c.t + d.id)) continue;
    seen.add(c.t + d.id);
    const s = texts.screens[screenOf[d.id]];
    console.log(`- ${s ? s.name + ': ' : ''}${q(c.from)} → ${q(c.to)} — ${link(key, d.id)}`);
  }
  if (grew.length) console.log(`\nПроверь, влезает ли (текст стал длиннее, а рамка фиксированная): ${grew.map((d) => link(key, d.id)).join(', ')}`);
  if (stale.length) console.log(`\nНе тронул — текст поменяли после плана: ${stale.map((s) => `${q(s.now)} ${link(key, s.id)}`).join('; ')}`);
  if (missing.length) console.log(`\nНе нашлись слои: ${missing.join(', ')}`);
  if (errors.length) console.log(`\nНе получилось: ${errors.map((e) => `${link(key, e.id)} — ${e.msg}`).join('; ')}`);
}

const CMDS = { script: cmdScript, list: cmdList, questions: cmdQuestions, decide: cmdDecide, summary: cmdSummary };
if (!CMDS[cmd]) die('usage: node plan.mjs script|list|questions|decide|summary … (см. шапку файла)');
CMDS[cmd]();
