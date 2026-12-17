// Тексты в макете — скрипт для Figma MCP use_figma.
// Руками не заполняй: готовый текст для use_figma печатает
//   node plan.mjs script collect --screens <id,id,…>   — собрать тексты экранов (макет не меняется)
//   node plan.mjs script kz --screens <id,id,…>        — сделать копии экранов для казахской версии и собрать их тексты
//   node plan.mjs script apply                          — применить правки из changes.json
// Что не трогаем: тексты внутри мастер-компонентов (COMPONENT, COMPONENT_SET) — поменяются все инстансы.
// Тексты внутри инстансов меняем как переопределение в экране: сам компонент в библиотеке не меняется.
const MODE = /*__MODE__*/'collect';
const TARGET_IDS = /*__SCREENS__*/[];
const CHANGES = /*__CHANGES__*/[];
const MAX_TEXTS = 400;
const MAX_CHARS = 800;

const missing = [];
const errors = [];
const err = (id, e) => { if (errors.length < 60) errors.push({ id, msg: String((e && e.message) || e).slice(0, 200) }); };

async function goToPage(node) {
  let p = node;
  while (p && p.type !== 'PAGE') p = p.parent;
  if (p && figma.currentPage !== p) await figma.setCurrentPageAsync(p);
}

// мастер-компонент выше по дереву (внутри экрана или сам экран)
function masterAbove(node) {
  for (let p = node.parent; p && p.type !== 'PAGE' && p.type !== 'DOCUMENT'; p = p.parent) {
    if (p.type === 'COMPONENT' || p.type === 'COMPONENT_SET') return p;
  }
  return null;
}
function instanceAbove(node, stop) {
  for (let p = node.parent; p && p !== stop.parent; p = p.parent) if (p.type === 'INSTANCE') return p;
  return null;
}
function hiddenOnPath(node, screen) {
  for (let p = node; p; p = p.parent) {
    if (p.visible === false) return true;
    if (p === screen) break;
  }
  return false;
}

// ---------- collect / kz ----------
async function collectFrom(screens) {
  const texts = [];
  const skipped = { hidden: 0, master: [], empty: 0 };
  let more = false;
  for (const s of screens) {
    const nodes = s.type === 'TEXT' ? [s] : s.findAll((n) => n.type === 'TEXT');
    for (const n of nodes) {
      if (hiddenOnPath(n, s)) { skipped.hidden++; continue; }
      const chars = n.characters;
      if (!chars.trim()) { skipped.empty++; continue; }
      if (masterAbove(n)) {
        if (skipped.master.length < 40) skipped.master.push({ id: n.id, screen: s.id, text: chars.slice(0, 80) });
        continue;
      }
      if (texts.length >= MAX_TEXTS) { more = true; break; }
      const inst = instanceAbove(n, s);
      const size = typeof n.fontSize === 'number' ? Math.round(n.fontSize * 10) / 10 : 'mixed';
      texts.push({
        id: n.id,
        screen: s.id,
        layer: n.name.slice(0, 60),
        inst: inst ? inst.name.slice(0, 60) : null,
        prop: !!(n.componentPropertyReferences && n.componentPropertyReferences.characters),
        size,
        w: Math.round(n.width),
        fixed: n.textAutoResize === 'NONE' || n.textAutoResize === 'TRUNCATE',
        trunc: n.textTruncation === 'ENDING',
        text: chars.length > MAX_CHARS ? chars.slice(0, MAX_CHARS) + '…' : chars,
        cut: chars.length > MAX_CHARS,
      });
    }
    if (more) break;
  }
  return { texts, skipped, more };
}

async function loadScreens(ids) {
  const out = [];
  for (const id of ids) {
    const s = await figma.getNodeByIdAsync(id);
    if (!s || s.type === 'PAGE' || s.type === 'DOCUMENT') { missing.push(id); continue; }
    out.push(s);
  }
  return out;
}

// ---------- apply ----------
async function loadFonts(node) {
  const segs = node.getStyledTextSegments(['fontName']);
  for (const s of segs) await figma.loadFontAsync(s.fontName);
}

// меняем только отличающийся кусок, чтобы стиль остальной части (жирный, цвет, ссылка) остался как был
function replaceMiddle(node, from, to) {
  let a = 0;
  while (a < from.length && a < to.length && from[a] === to[a]) a++;
  let b = 0;
  while (b < from.length - a && b < to.length - a && from[from.length - 1 - b] === to[to.length - 1 - b]) b++;
  const delEnd = from.length - b;
  const ins = to.slice(a, to.length - b);
  if (a === 0 && b === 0) { node.characters = to; return; }
  // новый кусок берёт стиль заменяемого текста (или соседнего, если это вставка)
  if (ins) node.insertCharacters(delEnd, ins, delEnd > 0 ? 'BEFORE' : 'AFTER');
  if (delEnd > a) node.deleteCharacters(a, delEnd);
}

// текст, привязанный к свойству компонента, меняем через свойство инстанса
function propOwner(node) {
  const ref = node.componentPropertyReferences && node.componentPropertyReferences.characters;
  if (!ref) return null;
  for (let p = node.parent; p && p.type !== 'PAGE'; p = p.parent) {
    if (p.type === 'INSTANCE' && p.componentProperties && p.componentProperties[ref]) return { inst: p, key: ref };
  }
  return null;
}

async function applyChanges() {
  const done = [], stale = [], skipped = [];
  for (const ch of CHANGES) {
    for (const id of ch.ids) {
      const n = await figma.getNodeByIdAsync(id);
      if (!n || n.type !== 'TEXT') { missing.push(id); continue; }
      if (masterAbove(n)) { skipped.push({ id, why: 'мастер-компонент' }); continue; }
      if (n.characters !== ch.from) { stale.push({ id, now: n.characters.slice(0, 120) }); continue; }
      await goToPage(n);
      const h0 = n.height, w0 = n.width;
      try {
        await loadFonts(n);
        const owner = propOwner(n);
        if (owner) owner.inst.setProperties({ [owner.key]: ch.to });
        else replaceMiddle(n, ch.from, ch.to);
        if (n.characters !== ch.to) { err(id, 'после правки текст отличается от плана'); continue; }
        done.push({
          id,
          grew: Math.round(n.height) > Math.round(h0) || Math.round(n.width) > Math.round(w0),
          fixed: n.textAutoResize === 'NONE' || n.textAutoResize === 'TRUNCATE',
        });
      } catch (e) { err(id, e); }
    }
  }
  return { done, stale, skipped };
}

// ---------- run ----------
if (MODE === 'collect') {
  const screens = await loadScreens(TARGET_IDS);
  for (const s of screens) await goToPage(s);
  const r = await collectFrom(screens);
  return {
    mode: MODE, fileKey: figma.fileKey || null, file: figma.root.name,
    screens: screens.map((s) => ({ id: s.id, name: s.name, w: Math.round(s.width), h: Math.round(s.height) })),
    missing, ...r, errors,
  };
}

if (MODE === 'kz') {
  // копия каждого экрана справа от оригинала, с пометкой «KZ» в имени; оригинал не меняется
  const screens = await loadScreens(TARGET_IDS);
  const copies = [];
  for (const s of screens) {
    await goToPage(s);
    if (s.type === 'TEXT' || s.parent.type === 'INSTANCE') { err(s.id, 'это не экран, а слой внутри экрана — дай ссылку на сам экран'); continue; }
    try {
      const c = s.clone();
      const parent = s.parent;
      const inAutoLayout = 'layoutMode' in parent && parent.layoutMode && parent.layoutMode !== 'NONE';
      parent.insertChild(parent.children.indexOf(s) + 1, c);
      if (!inAutoLayout) { c.x = s.x + s.width + 80; c.y = s.y; }
      c.name = s.name + ' — KZ';
      copies.push({ from: s.id, id: c.id, name: c.name });
    } catch (e) { err(s.id, e); }
  }
  const cloned = [];
  for (const c of copies) { const n = await figma.getNodeByIdAsync(c.id); if (n) cloned.push(n); }
  const r = await collectFrom(cloned);
  return {
    mode: MODE, fileKey: figma.fileKey || null, file: figma.root.name,
    copies,
    screens: cloned.map((s) => ({ id: s.id, name: s.name, w: Math.round(s.width), h: Math.round(s.height) })),
    missing, ...r, errors,
  };
}

if (MODE === 'apply') {
  const r = await applyChanges();
  return { mode: MODE, fileKey: figma.fileKey || null, missing, ...r, errors };
}

return { error: 'unknown mode ' + MODE };
