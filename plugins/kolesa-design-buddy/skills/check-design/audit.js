// Аудит макета по ДС — скрипт для Figma MCP use_figma (только чтение, ничего не меняет).
// Как запускать: замени значения TARGET_IDS ниже и передай весь текст файла в use_figma.
//   TARGET_IDS — id узлов из ссылки (node-id=1-3955 → '1:3955'): экран, секция, группа или страница.
//   Секция / страница / группа раскрывается в экраны (фреймы и инстансы размера телефона).
//   Если экранов больше SCREEN_LIMIT — скрипт вернёт только список экранов (screensOnly),
//   тогда запускай его пачками, передавая в TARGET_IDS id экранов.
const TARGET_IDS = ['__NODE_ID__'];
const SCREEN_LIMIT = 5;     // экранов за один вызов (ответ use_figma ограничен ~48 КБ)
const SAMPLES = 3;          // сколько id-примеров хранить на одну находку

const SPACING = [0, 2, 4, 6, 8, 12, 16, 20, 24, 32, 40, 48, 56, 64];
const RADIUS = [0, 4, 6, 8, 10, 12, 16, 18, 20, 24, 40, 48];

const r2 = (v) => Math.round(v * 100) / 100;
const hex = (c) => '#' + [c.r, c.g, c.b].map((v) => Math.round(v * 255).toString(16).padStart(2, '0')).join('');
const isMixed = (v) => typeof v === 'symbol';

// ---------- экраны ----------
function isScreen(n) {
  if (!['FRAME', 'INSTANCE', 'COMPONENT'].includes(n.type) || n.visible === false) return false;
  const w = n.width, h = n.height;
  const phone = w >= 300 && w <= 480 && h >= 480;
  const desktop = w >= 960 && h >= 480;
  return phone || desktop;
}
const missing = [];
async function collectScreens() {
  const out = [];
  let page = null;
  for (const id of TARGET_IDS) {
    const n = await figma.getNodeByIdAsync(id);
    if (!n) { missing.push(id); continue; }
    let p = n; while (p && p.type !== 'PAGE') p = p.parent;
    if (p && p !== page) { page = p; await figma.setCurrentPageAsync(p); }
    if (n.type !== 'PAGE' && n.type !== 'SECTION' && n.type !== 'GROUP' && isScreen(n)) { out.push(n); continue; }
    const kids = n.type === 'PAGE' || n.type === 'SECTION' || n.type === 'GROUP' ? n.children : ('children' in n ? n.children : []);
    for (const k of kids) {
      if (isScreen(k)) out.push(k);
      else if ((k.type === 'SECTION' || k.type === 'GROUP') && 'children' in k) for (const kk of k.children) if (isScreen(kk)) out.push(kk);
    }
    if (!kids.some(isScreen) && !out.length) out.push(n); // не похоже на экраны — проверяем узел целиком
  }
  return out;
}

// ---------- сбор ----------
const varIds = new Map();   // variableId -> count
const styleIds = new Map(); // styleId -> count
function useVar(id) { if (id) varIds.set(id, (varIds.get(id) || 0) + 1); }
function useStyle(id) { if (id && typeof id === 'string') styleIds.set(id, (styleIds.get(id) || 0) + 1); }

function bucket(map, key, nodeId, extra) {
  let b = map.get(key);
  if (!b) { b = Object.assign({ n: 0, ids: [] }, extra || {}); map.set(key, b); }
  b.n++;
  if (b.ids.length < SAMPLES) b.ids.push(nodeId);
  return b;
}

async function mainKey(inst) {
  const mc = await inst.getMainComponentAsync();
  if (!mc) return null;
  const set = mc.parent && mc.parent.type === 'COMPONENT_SET' ? mc.parent : null;
  return {
    key: set ? set.key : mc.key,
    name: set ? set.name : mc.name,
    variant: set ? mc.name : null,
    remote: mc.remote,
  };
}

function paintsCheck(node, field, styleField, S) {
  const paints = node[field];
  if (!paints || isMixed(paints) || !paints.length) return;
  const styleId = node[styleField];
  if (styleId && !isMixed(styleId)) { useStyle(styleId); return; }
  for (const p of paints) {
    if (p.visible === false) continue;
    if (p.type === 'SOLID') {
      const bound = p.boundVariables && p.boundVariables.color;
      if (bound) { useVar(bound.id); continue; }
      const op = p.opacity == null ? 1 : r2(p.opacity);
      if (op === 0) continue;
      bucket(S.colors, hex(p.color) + (op < 1 ? ' ' + Math.round(op * 100) + '%' : ''), node.id, { where: field === 'fills' ? (node.type === 'TEXT' ? 'text' : 'fill') : 'stroke' });
    } else if (p.type.startsWith('GRADIENT')) {
      bucket(S.colors, 'gradient', node.id, { where: field });
    }
  }
}

function textCheck(node, S) {
  const fams = new Set();
  let segs = [];
  try { segs = node.getStyledTextSegments(['fontName', 'fontSize', 'lineHeight', 'textStyleId']); } catch (e) { segs = []; }
  for (const s of segs) {
    fams.add(s.fontName.family);
    S.fonts[s.fontName.family] = (S.fonts[s.fontName.family] || 0) + 1;
    if (s.textStyleId) { useStyle(s.textStyleId); continue; }
    const bv = ('boundVariables' in node && node.boundVariables) || {};
    if (bv.fontSize || bv.fontFamily || bv.fontStyle) {
      for (const k of ['fontSize', 'fontFamily', 'fontStyle', 'lineHeight', 'fontWeight']) {
        const a = bv[k]; if (Array.isArray(a)) a.forEach((x) => useVar(x.id)); else if (a) useVar(a.id);
      }
      continue;
    }
    const lh = s.lineHeight.unit === 'PIXELS' ? r2(s.lineHeight.value) : s.lineHeight.unit === 'PERCENT' ? r2(s.lineHeight.value) + '%' : 'auto';
    const key = `${s.fontName.family} ${s.fontName.style} ${r2(s.fontSize)}/${lh}`;
    const b = bucket(S.text, key, node.id);
    if (!b.sample) b.sample = node.characters.slice(0, 40);
  }
}

function radiusCheck(node, S) {
  if (!('cornerRadius' in node)) return;
  const bv = ('boundVariables' in node && node.boundVariables) || {};
  const vals = isMixed(node.cornerRadius)
    ? [['topLeftRadius', node.topLeftRadius], ['topRightRadius', node.topRightRadius], ['bottomLeftRadius', node.bottomLeftRadius], ['bottomRightRadius', node.bottomRightRadius]]
    : [['topLeftRadius', node.cornerRadius]];
  const minSide = Math.min(node.width, node.height);
  for (const [k, v] of vals) {
    if (!v) continue;
    if (bv[k]) { useVar(bv[k].id); continue; }
    const pill = v >= minSide / 2 - 0.5;
    const kind = pill ? 'pill' : RADIUS.includes(r2(v)) ? 'scale' : 'off';
    bucket(S.radius, `${r2(v)}|${kind}`, node.id);
  }
}

function spacingCheck(node, S) {
  if (!('layoutMode' in node) || node.layoutMode === 'NONE' || node.layoutMode === 'GRID') return;
  const bv = ('boundVariables' in node && node.boundVariables) || {};
  const props = ['paddingLeft', 'paddingRight', 'paddingTop', 'paddingBottom'];
  if (node.primaryAxisAlignItems !== 'SPACE_BETWEEN') props.push('itemSpacing');
  if (node.layoutWrap === 'WRAP') props.push('counterAxisSpacing');
  for (const k of props) {
    const v = node[k];
    if (v == null || isMixed(v) || v === 0) continue;
    if (bv[k]) { useVar(bv[k].id); continue; }
    const kind = v < 0 ? 'negative' : SPACING.includes(r2(v)) ? 'scale' : 'off';
    bucket(S.spacing, `${r2(v)}|${kind}`, node.id, { prop: k });
  }
}

function effectsCheck(node, S) {
  if (!('effects' in node) || !node.effects || !node.effects.length) return;
  if (node.effectStyleId && !isMixed(node.effectStyleId)) { useStyle(node.effectStyleId); return; }
  for (const e of node.effects) {
    if (e.visible === false) continue;
    if (e.boundVariables && Object.keys(e.boundVariables).length) { Object.values(e.boundVariables).forEach((a) => useVar(a.id)); continue; }
    bucket(S.effects, e.type + (e.radius != null ? ' ' + e.radius : ''), node.id);
  }
}

const VECTORISH = ['VECTOR', 'BOOLEAN_OPERATION', 'STAR', 'POLYGON', 'LINE', 'ELLIPSE'];

async function walk(node, S, inside) {
  if (node.visible === false) return;
  if (node.type === 'INSTANCE') {
    const mk = await mainKey(node);
    const k = mk ? mk.key : 'no-main:' + node.name;
    if (inside) { // вложенные — компактно: [имя, сколько, внутри чего]
      const r = S.nested.get(k);
      if (r) r[1]++; else S.nested.set(k, [mk ? mk.name : node.name, 1, inside]);
    } else {
      bucket(S.instances, k, node.id, mk ? { name: mk.name, remote: mk.remote, w: Math.round(node.width), h: Math.round(node.height) } : { name: node.name, remote: null });
    }
    // переопределения внутри инстанса: перекраска и шрифт мимо токенов
    if (!inside && 'overrides' in node) {
      for (const o of node.overrides) {
        const f = o.overriddenFields;
        if (!f.some((x) => ['fills', 'strokes', 'fontSize', 'fontName', 'textStyleId', 'cornerRadius', 'itemSpacing', 'paddingLeft', 'paddingTop'].includes(x))) continue;
        S.overrideNodes.push(o.id);
      }
    }
    if ('children' in node) for (const c of node.children) await walk(c, S, inside || (mk ? mk.name : node.name));
    return;
  }
  if (inside) { // внутри инстанса стили — ответственность библиотеки; смотрим только вложенные инстансы
    if ('children' in node) for (const c of node.children) await walk(c, S, inside);
    return;
  }
  if ('detachedInfo' in node && node.detachedInfo) bucket(S.detached, node.detachedInfo.type === 'library' ? node.detachedInfo.componentKey : 'local:' + node.detachedInfo.componentId, node.id, { name: node.name });
  if ('fills' in node) paintsCheck(node, 'fills', 'fillStyleId', S);
  if ('strokes' in node) paintsCheck(node, 'strokes', 'strokeStyleId', S);
  if (node.type === 'TEXT') textCheck(node, S);
  radiusCheck(node, S);
  spacingCheck(node, S);
  effectsCheck(node, S);
  if (VECTORISH.includes(node.type) && node.width <= 48 && node.height <= 48 && node.type !== 'LINE') {
    bucket(S.vectors, (node.parent ? node.parent.name : '') + ' / ' + node.name, node.id, { w: Math.round(node.width), h: Math.round(node.height) });
    return;
  }
  if ('children' in node) for (const c of node.children) await walk(c, S, null);
}

// проверка нод, перекрашенных внутри инстансов
async function overridesCheck(S) {
  const res = new Map();
  for (const id of S.overrideNodes.slice(0, 200)) {
    const n = await figma.getNodeByIdAsync(id);
    if (!n) continue;
    const tmp = { colors: new Map(), text: new Map(), fonts: {}, radius: new Map(), spacing: new Map() };
    if ('fills' in n) paintsCheck(n, 'fills', 'fillStyleId', tmp);
    if ('strokes' in n) paintsCheck(n, 'strokes', 'strokeStyleId', tmp);
    if (n.type === 'TEXT') textCheck(n, tmp);
    for (const [k, v] of tmp.colors) bucket(res, 'color ' + k, id);
    for (const [k, v] of tmp.text) bucket(res, 'text ' + k, id);
  }
  return res;
}

// Где на экране первый слой каждой находки: { id: [x, y] } от левого верхнего угла экрана.
// Нужно, чтобы поставить комментарий рядом с проблемой; только первый слой — ответ use_figma ограничен.
async function positions(s, S, ov) {
  const pos = {};
  const box = s.absoluteBoundingBox;
  if (!box) return pos;
  const scaled = (m) => [...m].filter(([k]) => /\|(off|negative)$/.test(k)).map(([, b]) => b);
  const found = [S.colors, S.text, S.effects, S.detached, S.vectors, S.instances, ov].flatMap((m) => [...m.values()]).concat(scaled(S.radius), scaled(S.spacing));
  for (const { ids: [id] } of found) {
    if (id in pos) continue;
    let b = null;
    try { const n = await figma.getNodeByIdAsync(id); b = n && n.absoluteBoundingBox; } catch (e) {} // без места комментарий встанет в угол экрана
    if (b) pos[id] = [Math.round(b.x - box.x), Math.round(b.y - box.y)];
  }
  return pos;
}

const toObj = (m) => Object.fromEntries([...m.entries()].sort((a, b) => b[1].n - a[1].n));

const screens = await collectScreens();
const realScreens = screens;
if (realScreens.length > SCREEN_LIMIT) {
  return { screensOnly: true, note: `Экранов ${realScreens.length} > ${SCREEN_LIMIT}: запусти пачками по id`, screens: realScreens.map((s) => ({ id: s.id, name: s.name, type: s.type, w: Math.round(s.width), h: Math.round(s.height) })) };
}

const result = { screens: [], missing };
for (const s of realScreens) {
  const S = { colors: new Map(), text: new Map(), fonts: {}, radius: new Map(), spacing: new Map(), effects: new Map(), detached: new Map(), vectors: new Map(), instances: new Map(), nested: new Map(), overrideNodes: [] };
  if (s.type === 'INSTANCE') await walk(s, S, null);
  else { // сам фрейм экрана тоже проверяем (фон и т. п.)
    if ('fills' in s) paintsCheck(s, 'fills', 'fillStyleId', S);
    spacingCheck(s, S);
    for (const c of s.children) await walk(c, S, null);
  }
  const ov = await overridesCheck(S);
  result.screens.push({
    id: s.id, name: s.name, type: s.type, w: Math.round(s.width), h: Math.round(s.height),
    fonts: S.fonts,
    colors: toObj(S.colors), text: toObj(S.text), radius: toObj(S.radius), spacing: toObj(S.spacing),
    effects: toObj(S.effects), detached: toObj(S.detached), vectors: toObj(S.vectors),
    instances: toObj(S.instances), nested: Object.fromEntries(S.nested), overrides: toObj(ov),
    pos: await positions(s, S, ov),
  });
}

// переменные и стили: имя, библиотека или локальные
const vars = {};
for (const [id, n] of varIds) {
  try {
    const v = await figma.variables.getVariableByIdAsync(id);
    if (!v) { vars[id] = { n, missing: true }; continue; }
    let coll = null;
    try { const c = await figma.variables.getVariableCollectionByIdAsync(v.variableCollectionId); coll = c ? c.name : null; } catch (e) {}
    vars[id] = { n, name: v.name, remote: v.remote, collection: coll, key: v.key };
  } catch (e) { vars[id] = { n, error: String(e).slice(0, 80) }; }
}
const styles = {};
for (const [id, n] of styleIds) {
  try {
    const st = await figma.getStyleByIdAsync(id);
    styles[id] = st ? { n, name: st.name, type: st.type, remote: st.remote, key: st.key } : { n, missing: true };
  } catch (e) { styles[id] = { n, error: String(e).slice(0, 80) }; }
}
result.variables = vars;
result.styles = styles;
result.file = { name: figma.root.name };
const size = JSON.stringify(result).length;
result.bytes = size;
return result;
