// Оболочки устройств для горизонтальной адаптации. Работает в ЛЮБОМ файле Figma: шаблоны рядом не нужны.
// Перед этим кодом вставь строку REQUEST и отправь всё одним вызовом use_figma:
// const REQUEST = { platform: 'ios', type: 'long', screen: 'Название экрана', nearId: '1:2' };
//   platform — 'ios' | 'android';  type — 'long' (скролл) | 'single' (фикс. высота)
//   nearId   — исходный фрейм: по нему находим страницу и место;  parentId — вместо nearId, если секцию кладём внутрь фрейма
//   variants — необязательно: только эти варианты, имена как в W ниже
const IOS = REQUEST.platform === 'ios', LONG = REQUEST.type === 'long';
const anchor = await figma.getNodeByIdAsync(REQUEST.parentId || REQUEST.nearId);
if (!anchor) throw new Error('Не нашёл узел ' + (REQUEST.parentId || REQUEST.nearId));
let page = anchor; while (page.type !== 'PAGE') page = page.parent;
await figma.setCurrentPageAsync(page);

const GT = style => ({ family: 'Golos Text', style });
await Promise.all(['Regular', 'Medium', 'SemiBold'].map(s => figma.loadFontAsync(GT(s))));

const hex = (h, opacity = 1) => ({ type: 'SOLID', opacity, color: { r: parseInt(h.slice(0, 2), 16) / 255, g: parseInt(h.slice(2, 4), 16) / 255, b: parseInt(h.slice(4, 6), 16) / 255 } });
const missing = [];

// Фон телефона — переменная библиотеки colors/back/base; недоступна — тот же цвет без переменной.
let base = hex('F3F6F8');
if (IOS) {
  try { base = figma.variables.setBoundVariableForPaint(base, 'color', await figma.variables.importVariableByKeyAsync('1dc51092c85c085f05eb1a738a3daac72f82299d')); }
  catch (e) { missing.push('переменная colors/back/base — поставил цвет #F3F6F8'); }
}

// Цвет обводки габаритов — переменная colors/back/base-dark; недоступна — чёрный.
let dark = hex('000000');
try { dark = figma.variables.setBoundVariableForPaint(dark, 'color', await figma.variables.importVariableByKeyAsync('70dcdb0d60925aeda27f154d0ae9448d60f999c9')); }
catch (e) { missing.push('переменная colors/back/base-dark — обводка габаритов чёрным #000000'); }

// pad = [top, right, bottom, left]; h, v = 'FIXED' | 'HUG' | 'FILL'
function box(parent, name, dir, o = {}) {
  const f = figma.createFrame();
  f.name = name; f.layoutMode = dir;
  f.fills = o.fill ? [o.fill] : [];
  f.clipsContent = !!o.clip;
  f.itemSpacing = o.gap || 0;
  [f.paddingTop, f.paddingRight, f.paddingBottom, f.paddingLeft] = o.pad || [0, 0, 0, 0];
  f.primaryAxisAlignItems = o.main || 'MIN'; f.counterAxisAlignItems = o.cross || 'MIN';
  if (o.r) f.cornerRadius = o.r;
  parent.appendChild(f);
  if (o.w || o.ht) f.resize(o.w || f.width, o.ht || f.height);
  f.layoutSizingHorizontal = o.h || 'HUG'; f.layoutSizingVertical = o.v || 'HUG';
  if (o.minH) f.minHeight = o.minH;
  return f;
}
function text(parent, chars, style, size, color, align) {
  const t = figma.createText();
  t.fontName = GT(style); t.fontSize = size; t.characters = chars; t.name = chars.split('\n')[0]; t.fills = [hex(color)];
  if (align) t.textAlignHorizontal = align;
  parent.appendChild(t);
  return t;
}
// Бары Apple — из библиотеки Figma «iOS and iPadOS 27» (доступна в любом файле). variant — свойства нужного варианта.
const cache = {};
async function lib(parent, key, variant, name, w, h, props) {
  let inst;
  try {
    const set = cache[key] = cache[key] || await figma.importComponentSetByKeyAsync(key);
    const comp = set.children.find(c => Object.entries(variant).every(([k, v]) => c.variantProperties[k] === v));
    if (!comp) throw new Error('нет варианта ' + JSON.stringify(variant));
    inst = comp.createInstance();
  } catch (e) {
    missing.push(`${name}: библиотека недоступна (${e.message}) — на месте бара серая заглушка`);
    inst = figma.createFrame(); inst.fills = [hex('8C94A1', 0.25)];
  }
  inst.name = name; parent.appendChild(inst);
  if (inst.type === 'INSTANCE' && props) inst.setProperties(props);
  if (inst.targetAspectRatio) inst.unlockAspectRatio();
  if (Math.abs(inst.width - w) > 0.5 || Math.abs(inst.height - h) > 0.5) inst.resize(w, h);
  return inst;
}
function slot(parent) {
  const s = box(parent, 'Slot · Контент', 'VERTICAL', { fill: hex('458CFF', 0.08), r: 16, clip: true, pad: [24, 24, 24, 24], gap: 8, main: 'CENTER', cross: 'CENTER', h: 'FILL', v: 'FILL', minH: IOS && LONG ? 600 : 0 });
  s.strokes = [hex('458CFF')]; s.strokeWeight = 2; s.strokeAlign = 'INSIDE'; s.dashPattern = [8, 6];
  text(s, 'Slot · Контент', 'SemiBold', 18, '2B66D9');
  text(s, LONG ? 'Блоки экрана по порядку,\nкаждый W FILL / H HUG' : 'Экран без скролла: исходный фрейм целиком,\nW FILL, H FILL, дети на constraints', 'Regular', 14, '2B66D9', 'CENTER');
}
function fold(parent, w, h, x, y, constraints) {
  const r = figma.createRectangle();
  r.name = 'Складка'; r.fills = [hex('FF8C1A', 0.22)]; r.resize(w, h);
  parent.appendChild(r); r.layoutPositioning = 'ABSOLUTE';
  r.x = x; r.y = y; r.constraints = constraints; r.visible = false;
}

// Обводка по габаритам устройства: размер всегда как у экрана, вместе с длинным контентом не растёт.
// Рисуется снаружи, поэтому у оболочки clip выключен. Лежит последним слоем, замок, глазик включён.
function outline(shell, w, h) {
  const r = figma.createRectangle();
  r.name = 'Габариты экрана'; r.fills = []; r.resize(w, h);
  r.strokes = [dark]; r.strokeWeight = 8; r.strokeAlign = 'OUTSIDE';
  for (const k of ['topLeftRadius', 'topRightRadius', 'bottomLeftRadius', 'bottomRightRadius']) r[k] = shell[k];
  shell.clipsContent = false;
  shell.appendChild(r); r.layoutPositioning = 'ABSOLUTE';
  r.x = 0; r.y = 0; r.constraints = { horizontal: 'MIN', vertical: 'MIN' }; r.locked = true;
  return r;
}

const V = LONG ? 'HUG' : 'FIXED', PANE = LONG ? 'HUG' : 'FILL';
const TABS = n => ({ Minimized: 'False', Tabs: String(n), Type: 'Default' });
const statusDuo = p => lib(p, '4d9a643c0a0c3a00bc4a752f784b5d09fa102c53', { Type: 'Vertical' }, 'Status bar - iPhone Duo', 48, 83);
const tabsDuo = (p, n, h) => lib(p, 'b7c1d56972c8b30931710183e6d7583ca1d4e00f', TABS(n), 'Tab Bar - iPhone Duo', 48, h);
const tabBar = async (p, w) => {
  const t = await lib(p, '971f4862d60ea7fb60429ff57f4e51dc42758f6a', TABS(5), 'Tab Bar', w, 95);
  if (w === 360) t.layoutSizingHorizontal = 'FILL';
};

const W = IOS ? {
  'Small': ['360 × 800', async col => {
    const s = box(col, 'Body', 'VERTICAL', { fill: base, r: 16, clip: true, w: 360, ht: 800, h: 'FIXED', v: V });
    slot(box(s, 'Контент', 'VERTICAL', { gap: 8, h: 'FILL', v: PANE, minH: LONG ? 705 : 0 }));
    await tabBar(s, 360);
  }],
  'Duo внешний экран': ['466 × 678', async col => {
    const s = box(col, 'Container', 'HORIZONTAL', { fill: base, clip: true, w: 466, ht: 678, h: 'FIXED', v: V });
    s.topLeftRadius = s.bottomLeftRadius = 8; s.topRightRadius = s.bottomRightRadius = 48;
    slot(box(s, 'Body', 'VERTICAL', { fill: base, r: 16, clip: true, pad: [0, 8, 0, 0], gap: 8, h: 'FILL', v: PANE, minH: LONG ? 678 : 0 }));
    const pc = box(s, 'Pane controls', 'VERTICAL', { pad: [30, 23, 24, 11], gap: 24, cross: 'CENTER', w: 82, ht: 669, h: 'HUG', v: 'FIXED' });
    await statusDuo(pc);
    const c = box(pc, 'Controls', 'VERTICAL', { gap: 16, main: 'MAX', cross: 'CENTER', h: 'HUG', v: 'FILL' });
    await tabsDuo(c, 5, 260);
  }],
  'Duo внутренний вертикальный экран': ['669 × 951', async col => {
    const s = box(col, 'Screen', 'VERTICAL', { fill: hex('F1F2F5'), r: 28, clip: true, cross: 'CENTER', w: 669, ht: 951, h: 'FIXED', v: V });
    const tb = await lib(s, 'a91d71509492f6288f3018b69d9bd1c02d24c021', { Sheet: 'False', Style: 'Title' }, 'Toolbar - Top - iPhone Duo', 669, 84, {
      'Show Subtitle#5561:8': true, 'Show Title#12884:2': false, 'Show Status Bar#12887:15': true,
      'Show Leading#12886:12': false, 'Show Reserved Region#12886:22': false, 'Show Trailing#12886:17': false });
    if (tb.type === 'INSTANCE') tb.minHeight = 84;
    slot(box(s, 'Pane', 'VERTICAL', { clip: true, pad: [0, 20, 0, 20], gap: 8, h: 'FILL', v: PANE, minH: LONG ? 772 : 0 }));
    await tabBar(s, 409);
    fold(s, 669, 16, 0, 467.5, { horizontal: 'MIN', vertical: 'MIN' });
  }],
  'Duo внутренний горизонтальный экран': ['951 × 669', async col => {
    const s = box(col, 'Screen', 'HORIZONTAL', { fill: hex('F1F2F5'), r: 28, clip: true, w: 951, ht: 669, h: 'FIXED', v: V });
    slot(box(s, 'Pane · во всю ширину', 'VERTICAL', { clip: true, pad: [20, 12, 20, 20], gap: 8, h: 'FILL', v: PANE, minH: LONG ? 669 : 0 }));
    const vb = box(s, 'Vertical Bar', 'VERTICAL', { pad: [24, 24, 24, 12], gap: 8, cross: 'CENTER', w: 84, ht: 669, h: 'FIXED', v: 'FIXED' });
    const top = box(vb, 'Top', 'VERTICAL', { gap: 6, cross: 'CENTER', h: 'HUG', v: 'FILL' });
    const fr = box(top, 'Frame', 'VERTICAL', { gap: 12, cross: 'CENTER' });
    await statusDuo(fr);
    await tabsDuo(fr, 4, 210);
    fold(s, 16, 669, 467.5, 0, { horizontal: 'MIN', vertical: 'MIN' });
  }],
} : Object.fromEntries([
  ['Исходник 360', 360, 800, 'телефон'],
  ['Fold внешний экран', 411, 960, 'Galaxy Z Fold 7'],
  ['Fold внутренний вертикальный экран', 750, 832, 'Galaxy Z Fold 7'],
  ['Fold внутренний горизонтальный экран', 832, 750, 'Galaxy Z Fold 7'],
].map(([name, w, h, device]) => [name, [`${w} × ${h} dp · ${device}`, async col => {
  const s = box(col, 'Screen', 'VERTICAL', { fill: hex('F1F2F5'), r: 16, clip: true, w, ht: h, h: 'FIXED', v: V });
  const body = w === 832 ? box(s, 'Body', 'HORIZONTAL', { clip: true, h: 'FILL', v: PANE }) : s;
  slot(box(body, 'Pane · во всю ширину', 'VERTICAL', { clip: true, gap: 8, h: 'FILL', v: PANE, minH: LONG ? h - 24 : 0 }));
  const nav = box(s, 'Навигация · 24', 'HORIZONTAL', { fill: hex('8C94A1', 0.25), clip: true, pad: [0, 0, 0, 12], cross: 'CENTER', w, ht: 24, h: 'FILL', v: 'FIXED' });
  text(nav, 'Навигация · 24', 'Medium', 9, '1C1F24');
  if (w === 750) fold(s, 24, 832, 363, 0, { horizontal: 'CENTER', vertical: 'STRETCH' });
  if (w === 832) fold(s, 832, 24, 0, 363, { horizontal: 'STRETCH', vertical: LONG ? 'MIN' : 'CENTER' });
}]]));

const names = REQUEST.variants || Object.keys(W);
const wrong = names.filter(n => !W[n]);
if (wrong.length) throw new Error('Нет таких вариантов: ' + wrong.join(', ') + '. Есть: ' + Object.keys(W).join(', '));

// Секция результата: внутри parentId или справа от всего, что есть на странице.
const parent = REQUEST.parentId ? anchor : page;
const right = Math.max(...parent.children.map(n => n.x + n.width), 0);
let root = anchor; while (root.parent !== page) root = root.parent;
const section = box(parent, REQUEST.screen, 'VERTICAL', { fill: hex('B2B8C6'), r: 32, pad: [40, 48, 48, 48], gap: 32 });
if (!('layoutMode' in parent) || parent.layoutMode === 'NONE') {
  section.x = right + 80; section.y = REQUEST.parentId ? Math.min(...parent.children.filter(n => n !== section).map(n => n.y), 80) : root.y;
}
text(section, REQUEST.screen, 'SemiBold', 32, '1C1F24');
const row = box(section, 'Варианты', 'HORIZONTAL', { gap: 64 });

const columns = {};
for (const name of names) {
  const [size, build] = W[name];
  const col = box(row, `${REQUEST.screen} · ${name}`, 'VERTICAL', { gap: 28 });
  const head = box(col, 'Header', 'VERTICAL', { gap: 8, clip: true });
  text(head, name, 'SemiBold', 24, '1C1F24');
  text(head, size, 'Regular', 16, '000000');
  await build(col);
  const [devW, devH] = size.match(/\d+/g).map(Number);
  const frame = outline(col.children[1], devW, devH);
  const s = col.findOne(n => n.name === 'Slot · Контент');
  columns[name] = { column: col.id, screen: col.children[1].id, container: s.parent.id, slot: s.id, outline: frame.id, size: [col.children[1].width, col.children[1].height] };
}
return { page: page.id, section: section.id, row: row.id, columns, missing };
