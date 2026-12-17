// Исправление макета по ДС — скрипт для Figma MCP use_figma.
// Руками не заполняй: готовый текст для use_figma печатает
//   node plan.mjs script preview|apply --screens <id,id,…>
// MODE 'preview' — ничего не меняет и ничего не импортирует, кроме наборов-замен для устаревших компонентов
//   (нужны, чтобы подобрать вариант): считает, что и где совпало с правилами.
// MODE 'apply'   — применяет правила с выбранным вариантом (choice), остальные пропускает.
// Правим только то, что дизайнер поставил сам: внутрь инстансов не заходим (как audit.js).
const MODE = /*__MODE__*/'preview';
const TARGET_IDS = /*__SCREENS__*/[];
const RULES = /*__RULES__*/[];
const KEYS = /*__KEYS__*/{};
const SAMPLES = 3;

const r2 = (v) => Math.round(v * 100) / 100;
const hex = (c) => '#' + [c.r, c.g, c.b].map((v) => Math.round(v * 255).toString(16).padStart(2, '0')).join('');
const isMixed = (v) => typeof v === 'symbol';
const WEIGHTS = { thin: 100, extralight: 200, light: 300, regular: 400, book: 400, medium: 500, semibold: 600, 'semi bold': 600, bold: 700, extrabold: 800, black: 900 };

// ---------- правила по типам ----------
const byType = (t) => RULES.filter((r) => r.type === t);
const colorRules = new Map(); // `${hex}|${a}|${role}` -> rule
for (const r of byType('color')) colorRules.set(`${r.hex}|${r.a}|${r.role}`, r);
const textRules = new Map();  // `${family}|${style}|${size}|${lh}` -> rule
for (const r of byType('text')) textRules.set(`${r.family}|${r.style}|${r.size}|${r.lh}`, r);
const spacingRules = new Map(); for (const r of byType('spacing')) spacingRules.set(r.value, r);
const radiusRules = new Map(); for (const r of byType('radius')) radiusRules.set(r.value, r);
const swapRules = new Map(); for (const r of byType('swap')) swapRules.set(r.key, r);

const stat = new Map(); // ruleId -> { n, ids, screens:Set }
function hit(rule, nodeId, screenId) {
  let s = stat.get(rule.id);
  if (!s) { s = { n: 0, ids: [], all: [], screens: new Set() }; stat.set(rule.id, s); }
  s.n++; s.screens.add(screenId);
  if (s.ids.length < SAMPLES) s.ids.push(nodeId);
}
// в отчёт «что поменял» попадает только то, что действительно поменялось
function done(rule, nodeId) { const s = stat.get(rule.id); if (s && s.all.length < 200 && !s.all.includes(nodeId)) s.all.push(nodeId); }
const errors = [];
const err = (rule, id, e) => { if (errors.length < 40) errors.push({ rule: rule.id, id, msg: String(e && e.message || e).slice(0, 160) }); };
const active = (r) => MODE === 'preview' || (r.choice && r.choice !== 'skip');

// ---------- импорт целей (кэш) ----------
const varCache = new Map(), styleCache = new Map(), setCache = new Map();
const unresolved = new Set();
async function variableFor(name) {
  if (varCache.has(name)) return varCache.get(name);
  let v = null;
  if (KEYS[name]) { try { v = await figma.variables.importVariableByKeyAsync(KEYS[name]); } catch (e) { v = null; } }
  if (!v) unresolved.add(name);
  varCache.set(name, v);
  return v;
}
async function styleFor(name) {
  if (styleCache.has(name)) return styleCache.get(name);
  let s = null;
  if (KEYS[name]) { try { s = await figma.importStyleByKeyAsync(KEYS[name]); } catch (e) { s = null; } }
  if (!s || s.type !== 'TEXT') { s = null; unresolved.add(name); }
  styleCache.set(name, s);
  return s;
}
async function targetFor(rule) {
  const k = rule.toSetKey || rule.toKey;
  if (setCache.has(k)) return setCache.get(k);
  let t = null;
  try { t = rule.toSetKey ? await figma.importComponentSetByKeyAsync(rule.toSetKey) : await figma.importComponentByKeyAsync(rule.toKey); } catch (e) { t = null; }
  if (!t) unresolved.add(rule.toName || k);
  setCache.set(k, t);
  return t;
}

// ---------- проверки и правки ----------
async function paints(node, field, styleField, screenId) {
  const ps = node[field];
  if (!ps || isMixed(ps) || !ps.length) return;
  const st = node[styleField];
  if (st && !isMixed(st)) return;
  const role = field === 'strokes' ? 'stroke' : node.type === 'TEXT' ? 'text' : 'fill';
  const applied = [];
  const next = [];
  for (const p of ps) {
    let q = p;
    if (p.type === 'SOLID' && p.visible !== false && !(p.boundVariables && p.boundVariables.color)) {
      const op = p.opacity == null ? 1 : r2(p.opacity);
      const rule = op === 0 ? null : colorRules.get(`${hex(p.color)}|${op}|${role}`);
      if (rule && active(rule)) {
        hit(rule, node.id, screenId);
        const v = MODE === 'apply' ? await variableFor(rule.choice) : null;
        if (v) {
          try {
            q = figma.variables.setBoundVariableForPaint(p, 'color', v);
            if (rule.alphas && rule.alphas[rule.choice] != null && rule.alphas[rule.choice] < 1) q = Object.assign({}, q, { opacity: 1 });
            applied.push(rule);
          } catch (e) { err(rule, node.id, e); }
        }
      }
    }
    next.push(q);
  }
  if (applied.length) {
    try {
      if (node.type === 'TEXT') { const fs = node.getStyledTextSegments(['fontName']); for (const s of fs) await figma.loadFontAsync(s.fontName); }
      node[field] = next;
      applied.forEach((r) => done(r, node.id));
    } catch (e) { err(applied[0], node.id, e); }
  }
}

async function texts(node, screenId) {
  let segs = [];
  try { segs = node.getStyledTextSegments(['fontName', 'fontSize', 'lineHeight', 'textStyleId']); } catch (e) { return; }
  const bv = ('boundVariables' in node && node.boundVariables) || {};
  if (bv.fontSize || bv.fontFamily || bv.fontStyle) return;
  for (const s of segs) {
    if (s.textStyleId) continue;
    const lh = s.lineHeight.unit === 'PIXELS' ? r2(s.lineHeight.value) : s.lineHeight.unit === 'PERCENT' ? r2(s.lineHeight.value) + '%' : 'auto';
    const rule = textRules.get(`${s.fontName.family}|${s.fontName.style}|${r2(s.fontSize)}|${lh}`);
    if (!rule || !active(rule)) continue;
    hit(rule, node.id, screenId);
    if (MODE === 'preview') continue;
    const st = await styleFor(rule.choice);
    if (!st) continue;
    try {
      await figma.loadFontAsync(s.fontName);
      await figma.loadFontAsync(st.fontName);
      await node.setRangeTextStyleIdAsync(s.start, s.end, st.id);
      done(rule, node.id);
    } catch (e) { err(rule, node.id, e); }
  }
}

function radius(node, screenId) {
  if (!('cornerRadius' in node)) return;
  const bv = ('boundVariables' in node && node.boundVariables) || {};
  const corners = isMixed(node.cornerRadius) ? ['topLeftRadius', 'topRightRadius', 'bottomLeftRadius', 'bottomRightRadius'] : ['cornerRadius'];
  const minSide = Math.min(node.width, node.height);
  for (const k of corners) {
    const v = node[k];
    if (!v || bv[k === 'cornerRadius' ? 'topLeftRadius' : k]) continue;
    if (v >= minSide / 2 - 0.5) continue; // «pill» — не трогаем
    const rule = radiusRules.get(r2(v));
    if (!rule || !active(rule)) continue;
    hit(rule, node.id, screenId);
    if (MODE === 'apply') { try { node[k] = rule.choice; done(rule, node.id); } catch (e) { err(rule, node.id, e); } }
  }
}

function spacing(node, screenId) {
  if (!('layoutMode' in node) || node.layoutMode === 'NONE' || node.layoutMode === 'GRID') return;
  const bv = ('boundVariables' in node && node.boundVariables) || {};
  const props = ['paddingLeft', 'paddingRight', 'paddingTop', 'paddingBottom'];
  if (node.primaryAxisAlignItems !== 'SPACE_BETWEEN') props.push('itemSpacing');
  if (node.layoutWrap === 'WRAP') props.push('counterAxisSpacing');
  for (const k of props) {
    const v = node[k];
    if (v == null || isMixed(v) || v <= 0 || bv[k]) continue;
    const rule = spacingRules.get(r2(v));
    if (!rule || !active(rule)) continue;
    hit(rule, node.id, screenId);
    if (MODE === 'apply') { try { node[k] = rule.choice; done(rule, node.id); } catch (e) { err(rule, node.id, e); } }
  }
}

// вариант замены: оси нового набора, которые совпали со старыми по имени и значению
function pickVariant(target, oldProps) {
  if (target.type === 'COMPONENT') return { comp: target, matched: [], missed: [], exact: true };
  const low = {};
  for (const [k, v] of Object.entries(oldProps || {})) low[k.toLowerCase()] = String(v).toLowerCase();
  let best = null;
  for (const c of target.children) {
    if (c.type !== 'COMPONENT') continue;
    const vp = c.variantProperties || {};
    const matched = [], missed = [];
    for (const [k, v] of Object.entries(vp)) {
      const o = low[k.toLowerCase()];
      if (o != null && o === String(v).toLowerCase()) matched.push(k); else missed.push(k);
    }
    const score = matched.length * 10 + (c === target.defaultVariant ? 1 : 0);
    if (!best || score > best.score) best = { comp: c, matched, missed, score };
  }
  if (!best) return null;
  const oldAxes = Object.keys(low).length;
  best.exact = oldAxes > 0 && best.matched.length === oldAxes;
  return best;
}

async function swap(node, screenId) {
  const mc = await node.getMainComponentAsync();
  if (!mc) return false;
  const set = mc.parent && mc.parent.type === 'COMPONENT_SET' ? mc.parent : null;
  const rule = swapRules.get(set ? set.key : mc.key);
  if (!rule || !active(rule)) return false;
  hit(rule, node.id, screenId);
  const target = await targetFor(rule);
  if (!target) return true;
  const pick = pickVariant(target, node.variantProperties);
  if (!pick) return true;
  const s = stat.get(rule.id);
  s.variants = s.variants || [];
  if (s.variants.length < SAMPLES) s.variants.push({ id: node.id, to: pick.comp.name, exact: pick.exact, missed: pick.missed });
  s.inexact = (s.inexact || 0) + (pick.exact ? 0 : 1);
  if (MODE === 'apply') { try { node.swapComponent(pick.comp); done(rule, node.id); } catch (e) { err(rule, node.id, e); } }
  return true;
}

async function walk(node, screenId) {
  if (node.visible === false) return;
  if (node.type === 'INSTANCE') { await swap(node, screenId); return; } // внутрь инстансов не заходим
  if ('fills' in node) await paints(node, 'fills', 'fillStyleId', screenId);
  if ('strokes' in node) await paints(node, 'strokes', 'strokeStyleId', screenId);
  if (node.type === 'TEXT') await texts(node, screenId);
  radius(node, screenId);
  spacing(node, screenId);
  if ('children' in node) for (const c of node.children) await walk(c, screenId);
}

const missing = [];
let page = null;
for (const id of TARGET_IDS) {
  const s = await figma.getNodeByIdAsync(id);
  if (!s) { missing.push(id); continue; }
  let p = s; while (p && p.type !== 'PAGE') p = p.parent;
  if (p && p !== page) { page = p; await figma.setCurrentPageAsync(p); }
  if (s.type === 'INSTANCE') { await swap(s, s.id); continue; }
  if ('fills' in s) await paints(s, 'fills', 'fillStyleId', s.id);
  spacing(s, s.id);
  if ('children' in s) for (const c of s.children) await walk(c, s.id);
}

const rules = {};
for (const [id, s] of stat) {
  rules[id] = { n: s.n, ids: s.ids, screens: [...s.screens] };
  if (s.variants) { rules[id].variants = s.variants; rules[id].inexact = s.inexact || 0; }
  if (MODE === 'apply') rules[id].changed = s.all;
}
return { mode: MODE, screens: TARGET_IDS, missing, rules, unresolved: [...unresolved], errors };
