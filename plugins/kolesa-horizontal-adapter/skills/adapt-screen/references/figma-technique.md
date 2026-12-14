# Техника: Figma Plugin API через `use_figma`

## Правила

- Перед `use_figma` загрузить скилл `figma-use`; для видимых изменений ещё `figma-generate-design`.
- Страницу переключать один раз за вызов: `await figma.setCurrentPageAsync(page)`. До этого `findOne`/`findAll` по странице не работают: она не загружена.
- Шрифт файла — **Golos Text**, стили `Regular` и `SemiBold` (без пробела). Перед созданием или правкой текста — `await figma.loadFontAsync(...)`.
- `layoutSizingHorizontal/Vertical = 'FILL'` и `'HUG'` ставить **после** `appendChild`/`insertChild` в AL-родителя, иначе ошибка.
- `resize()` сбрасывает sizing в FIXED. Порядок: сначала `resize()`, потом sizing.
- `HUG` допустим только у фреймов и инстансов с автолейаутом и у текста. Для остальных оставь FIXED.
- Узлы не клонируются между файлами. Исходник и шаблоны должны быть в одном файле.
- Каждый вызов возвращает (`return`) ID созданных и изменённых узлов и список проблем. Ничего не выводи через `console.log`, вся нужная информация — в `return`.
- Крупные экраны — по одной колонке за вызов, иначе упрёшься в лимиты времени и размера ответа.
- Финальная проверка — один `get_screenshot` секции.

## Фрагменты

Это заготовки. Перед запуском сверь их с тем, что увидел при разведке, и поправь под экран.

### Поиск шаблонов по именам

```js
const page = figma.root.children.find(p => p.name === 'Layouts'); // нет — см. ниже
await figma.setCurrentPageAsync(page);

const tplRoot = page.findOne(n => n.name === 'iOS · Шаблоны адаптации');
const resultsRoot = page.findOne(n => n.name === 'iOS' && n.type === 'FRAME');

const VARIANTS = [
  'Small',
  'Duo внешний экран',
  'Duo внутренний вертикальный экран',
  'Duo внутренний горизонтальный экран',
];
const SUFFIX = { long: 'скролл', single: 'фикс. высота' };

function findColumn(variant, type) {
  const name = `Шаблон · ${variant} · ${SUFFIX[type]}`;
  return tplRoot.findOne(n => n.name === name);
}
```

Если страницы «Layouts» нет (файл переименовали), найди фрейм шаблонов на всех страницах: перебери `figma.root.children`, для каждой `await page.loadAsync()` и `page.findOne(...)`. Не нашёл — остановись и спроси дизайнера, где шаблоны.

### Секция результата

```js
await figma.loadFontAsync({ family: 'Golos Text', style: 'SemiBold' });

const section = figma.createFrame();
section.name = screenName;
section.layoutMode = 'VERTICAL';
section.paddingTop = 40; section.paddingRight = 48;
section.paddingBottom = 48; section.paddingLeft = 48;
section.itemSpacing = 32;
section.cornerRadius = 32;
section.fills = [{ type: 'SOLID', color: { r: 0xB2/255, g: 0xB8/255, b: 0xC6/255 } }];
resultsRoot.appendChild(section);
section.layoutSizingHorizontal = 'HUG';
section.layoutSizingVertical = 'HUG';

const title = figma.createText();
title.fontName = { family: 'Golos Text', style: 'SemiBold' };
title.fontSize = 32;
title.characters = screenName;
title.fills = [{ type: 'SOLID', color: { r: 0x1C/255, g: 0x1F/255, b: 0x24/255 } }];
section.appendChild(title);

const variantsRow = figma.createFrame();
variantsRow.name = 'Варианты';
variantsRow.layoutMode = 'HORIZONTAL';
variantsRow.itemSpacing = 64;
variantsRow.fills = [];
section.appendChild(variantsRow);
variantsRow.layoutSizingHorizontal = 'HUG';
variantsRow.layoutSizingVertical = 'HUG';
```

Если у «iOS» нет автолейаута, поставь секцию правее последней: `section.x = max(child.x + child.width) + 80`, `section.y` как у соседей.

### Колонка: клон, слот, контейнер

```js
const col = findColumn(variant, type).clone();
variantsRow.appendChild(col);
col.name = `${screenName} · ${variant}`;

const slot = col.findOne(n => n.name === 'Slot · Контент');
const container = slot.parent;
let index = container.children.indexOf(slot);
slot.remove();
```

### Длинный экран: блоки по порядку

```js
const blocks = source.children.filter(n => n.visible);
for (const b of blocks) {
  const copy = b.clone();
  container.insertChild(index++, copy);
  copy.layoutSizingHorizontal = 'FILL';
  if ('layoutMode' in copy && copy.layoutMode !== 'NONE') copy.layoutSizingVertical = 'HUG';
}
```

Если у исходника есть обёртка (Body, Content, скролл-контейнер), блоки — дети этой обёртки, а не корня. Решай по разведке. Навбар, таб-бар и закреплённая кнопка — тоже блоки, порядок сохраняется.

### Одноэкранный: клон фрейма целиком

```js
let copy = source.clone();
// Исключение 1: весь экран — один инстанс. Детач до вставки, пока ширина 360.
if (copy.type === 'INSTANCE' && wholeScreenIsInstance) copy = copy.detachInstance();
container.insertChild(index, copy);
copy.layoutSizingHorizontal = 'FILL';
copy.layoutSizingVertical = 'FILL';
```

### Статус-бар (только Duo)

```js
const STATUS = /^status ?bar$/i;
const bars = copyRoot.findAll(n => STATUS.test(n.name));
for (const bar of bars) bar.visible = false; // в инстансе это допустимый оверрайд
```

### Растягивание детей по Small

«Во всю ширину в Small» = ширина ребёнка ≈ ширине родителя минус его горизонтальные отступы (допуск 1 pt).

```js
function wasFullWidth(node, parent) {
  const pl = parent.paddingLeft ?? 0, pr = parent.paddingRight ?? 0;
  return Math.abs(node.width - (parent.width - pl - pr)) <= 1;
}

function insideInstance(node) {
  for (let p = node.parent; p && p.type !== 'PAGE'; p = p.parent) if (p.type === 'INSTANCE') return true;
  return false;
}

const problems = [];
function stretch(node) {
  const parent = node.parent;
  const inInstance = insideInstance(node);
  const parentAL = 'layoutMode' in parent && parent.layoutMode !== 'NONE';

  if (parentAL) {
    try { node.layoutSizingHorizontal = 'FILL'; }
    catch (e) { problems.push(`${node.name}: FILL не встал (${e.message})`); }
  } else if (!inInstance) {
    if (node.constraints.horizontal === 'CENTER') {
      node.x = 0; node.resize(parent.width, node.height);
    }
    node.constraints = { ...node.constraints, horizontal: 'STRETCH' };
  } else {
    problems.push(`${node.name}: внутри инстанса без AL, не растягивается — не детачил`);
  }
}
```

Кнопка во всю ширину, центрированная в родителе без боковых отступов (правило «Кнопки во всю ширину» в `rules.md`):

```js
function stretchButton(btn, margin = 16) {
  const p = btn.parent;
  const sidePad = (p.paddingLeft || 0) + (p.paddingRight || 0);
  if (sidePad > 0 && p.children.length === 1) { btn.layoutSizingHorizontal = 'FILL'; return; }
  const wrap = figma.createAutoLayout('HORIZONTAL', { name: 'Button wrap', paddingLeft: margin, paddingRight: margin });
  wrap.fills = [];
  p.insertChild(p.children.indexOf(btn), wrap);
  wrap.layoutSizingHorizontal = 'FILL';
  wrap.layoutSizingVertical = 'HUG';
  wrap.appendChild(btn);
  btn.layoutSizingHorizontal = 'FILL';
}
```

`margin` — отступ кнопки в Small: `(ширина контейнера − ширина кнопки) / 2`.

Сравнивать надо с исходником: собери на разведке список путей (имена от корня) слоёв, которые в Small во всю ширину, и в клоне растягивай только их. Ширину в клоне не меряй: после вставки она уже другая.

### Картинки

```js
const imgs = copyRoot.findAll(n =>
  Array.isArray(n.fills) && n.fills.some(f => f.type === 'IMAGE' && (f.scaleMode === 'CROP' || f.scaleMode === 'STRETCH')));
for (const n of imgs) {
  const w = smallWidthByPath[pathOf(n)], h = smallHeightByPath[pathOf(n)];
  if ('layoutSizingHorizontal' in n) { n.layoutSizingHorizontal = 'FIXED'; n.layoutSizingVertical = 'FIXED'; }
  if (w && h) n.resize(w, h);
  else problems.push(`${n.name}: не нашёл размер в Small`);
}
```

### Градиент купона (исключение 2)

```js
const k = newW / 328;
const fills = JSON.parse(JSON.stringify(frame.fills));
for (const f of fills) if (f.type === 'GRADIENT_LINEAR') {
  const t = f.gradientTransform;
  t[0][0] *= k; t[1][0] *= k;
}
frame.resize(newW, frame.height);
frame.fills = fills;
```

После `resize()` проверь абсолютный x детей с constraint MAX (`absoluteTransform[0][2]`) против «x в Small + dW»: `resize` их уже сдвинул, второй сдвиг лишний.

### Возврат результата

```js
return {
  section: section.id,
  columns: { [variant]: col.id },
  problems,
};
```
