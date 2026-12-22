# Техника: Figma Plugin API через `use_figma`

## Правила

- Перед `use_figma` загрузить скилл `figma-use`; для видимых изменений ещё `figma-generate-design`.
- Страницу переключать один раз за вызов: `await figma.setCurrentPageAsync(page)`. До этого `findOne`/`findAll` по странице не работают: она не загружена.
- Шрифт файла — **Golos Text**, стили `Regular` и `SemiBold` (без пробела). Перед созданием или правкой текста — `await figma.loadFontAsync(...)`.
- `layoutSizingHorizontal/Vertical = 'FILL'` и `'HUG'` ставить **после** `appendChild`/`insertChild` в AL-родителя, иначе ошибка.
- `resize()` сбрасывает sizing в FIXED. Порядок: сначала `resize()`, потом sizing.
- `HUG` допустим только у фреймов и инстансов с автолейаутом и у текста. Для остальных оставь FIXED.
- Узлы не клонируются между файлами. Работай в файле исходника: оболочки там создаст сборщик.
- Каждый вызов возвращает (`return`) ID созданных и изменённых узлов и список проблем. Ничего не выводи через `console.log`, вся нужная информация — в `return`.
- Крупные экраны — по одной колонке за вызов, иначе упрёшься в лимиты времени и размера ответа.
- Финальная проверка — один `get_screenshot` секции.

## Фрагменты

Это заготовки. Перед запуском сверь их с тем, что увидел при разведке, и поправь под экран.

### Оболочки: `assets/build-shells.js`

Прочитай файл целиком и передай в `code` вызова `use_figma` без изменений, а перед ним — одну строку с запросом:

```js
const REQUEST = { platform: 'ios', type: 'long', screen: 'Избранное', nearId: '12:345' };
// дальше — весь текст assets/build-shells.js
```

| Параметр | Значение |
|---|---|
| `platform` | `'ios'` или `'android'` |
| `type` | `'long'` (скролл, высота по контенту) или `'single'` (фикс. высота) |
| `screen` | название экрана |
| `nearId` | ID исходника: секция встанет на его странице справа от всего |
| `parentId` | вместо `nearId`: ID фрейма результатов «iOS» / «Android», секция ляжет внутрь |
| `variants` | необязательно: список имён, если нужны не все 4 варианта |

Ответ: `{ page, section, row, columns: { '<вариант>': { column, screen, container, slot, outline, size } }, missing }`.

Бары iOS — инстансы из библиотеки Apple «iOS and iPadOS 27», подключать её к файлу не нужно. Не открылась — на месте бара серая заглушка и строка в `missing`. Если вызов упал с ошибкой, посмотри, не осталась ли на странице недособранная секция, удали её (только свою) и повтори.

### Колонка: слот и контейнер

```js
const slot = await figma.getNodeByIdAsync(slotId); // columns[variant].slot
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

### Статус-бар (только iOS Duo)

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

### Тексты с фиксированной шириной

Правило «Тексты с фиксированной шириной» в `rules.md`. Запускай на колонках, кроме Small, после растягивания контейнеров. Работает и внутри инстансов.

```js
async function stretchTexts(root) {
  const changed = [];
  for (const t of root.findAllWithCriteria({ types: ['TEXT'] })) {
    const p = t.parent;
    if (!t.visible || !('layoutMode' in p) || !['VERTICAL', 'HORIZONTAL'].includes(p.layoutMode)) continue;
    if (t.layoutPositioning === 'ABSOLUTE' || t.layoutSizingHorizontal !== 'FIXED' || t.textAlignHorizontal === 'CENTER') continue;
    const fs = typeof t.fontSize === 'number' ? t.fontSize : 16;
    const lh = typeof t.lineHeight === 'object' && t.lineHeight.unit === 'PIXELS' ? t.lineHeight.value : fs * 1.4;
    if (t.height < lh * 1.6) continue; // одна строка
    const flow = p.children.filter(c => c.visible && c.layoutPositioning !== 'ABSOLUTE');
    if (p.layoutMode === 'HORIZONTAL' && flow.some(c => c !== t && (c.type === 'TEXT' || c.width > 48))) continue; // рядом колонка или картинка
    const inner = p.width - p.paddingLeft - p.paddingRight;
    const used = p.layoutMode === 'VERTICAL' ? t.width
      : flow.reduce((s, c) => s + c.width, 0) + (p.primaryAxisAlignItems === 'SPACE_BETWEEN' ? 0 : p.itemSpacing * (flow.length - 1));
    if (inner - used < 16) continue; // места нет
    for (const s of t.getStyledTextSegments(['fontName'])) await figma.loadFontAsync(s.fontName);
    t.textAutoResize = 'HEIGHT';
    t.layoutSizingHorizontal = 'FILL';
    changed.push(t.id);
  }
  return changed;
}
```

Если контейнер текста сам не растянут, места не будет и текст пропустится: сначала растяни контейнер. Результат проверь на скриншоте.

### Строки таблиц

Правило «Строки таблиц» в `rules.md`. `row` — строка целиком (часто инстанс), внутри неё горизонтальный контейнер с двумя колонками. Запускай на каждой строке таблицы, на всех колонках, кроме Small. Работает и внутри инстансов.

```js
function stretchTableRow(row) {
  const isPair = n => 'layoutMode' in n && n.layoutMode === 'HORIZONTAL' && n.children.filter(c => c.visible).length === 2;
  const line = isPair(row) ? row : row.children.find(c => c.visible && isPair(c));
  if (!line) return null; // не две колонки — смотри вручную
  const [first, value] = line.children.filter(c => c.visible);
  row.layoutSizingHorizontal = 'FILL';
  if (line !== row) line.layoutSizingHorizontal = 'FILL';
  first.layoutSizingHorizontal = 'FILL';
  return { row: row.width, parent: row.parent.width, firstX: first.x, valueRight: value.x + value.width };
}
```

Проверь ответ: `row` равен ширине родителя без его отступов, `firstX` — левому отступу строки, `valueRight` — ширине строки без правого отступа.

### Слои без автолейаута: прижать и отцентровать

Правило «Слои во фреймах без автолейаута» в `rules.md`. `src` — фрейм в исходнике, `dst` — он же в клоне, уже растянутый. Положение бери из исходника. Внутри инстансов не работает: x там не меняется.

```js
function pinChildren(src, dst) {
  const W = src.width, dx = dst.width - W, ids = [];
  src.children.forEach((s, i) => {
    const d = dst.children[i];
    if (!d || !s.visible || s.width >= W * 0.9) return; // во всю ширину — это stretch()
    const c = s.x + s.width / 2;
    const side = Math.abs(c - W / 2) <= 2 ? 'CENTER' : c > W / 2 ? 'MAX' : 'MIN';
    if (side === 'MIN') return;
    d.x = s.x + (side === 'MAX' ? dx : dx / 2);
    d.constraints = { ...d.constraints, horizontal: side };
    ids.push(d.id);
  });
  return ids;
}
```

Это черновая раскладка: слой правее центра не всегда относится к правому краю (подпись сразу после текста слева). Сверь по скриншоту.

### Графики

Коэффициент: `k = (новая ширина − x0) / (правый край кривой в Small − x0)`, где `x0` — левый край кривой.

```js
// curve — фрейм кривой без автолейаута, x0 не меняется
function stretchCurve(curve, k) {
  const saved = curve.children.map(n => ({ n, x: n.x, w: n.width, h: n.height }));
  curve.resize(curve.width * k, curve.height);
  for (const { n, x, w, h } of saved) {
    if (n.type === 'VECTOR') { n.resize(w * k, h); n.x = x * k; }  // линия тянется
    else { n.resize(w, h); n.x = (x + w / 2) * k - w / 2; }        // точка, иконка, бейдж: только центр
  }
}
```

Колонки дней: шаг × `k`, промежуток прежний, ширина = новый шаг − промежуток, содержимое по центру колонки. Начало ряда сдвинь так, чтобы центр каждой колонки совпал с точкой кривой: `центр = x0 + (старый центр − x0) × k`. Перед правкой колонок с текстом загрузи шрифты.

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

Фото в карточках объявлений этот код не ловит: у них режим `FILL`, а тянется обёртка фото. В карточке Kolesa это `.ProductCardImage`, рядом с ней `.ProductCardLabelGroup`; обе стоят на FILL и делят ширину пополам. Верни обёртке размер из Small, тексту оставь FILL:

```js
const photos = copyRoot.findAll(n => n.name === '.ProductCardImage');
for (const n of photos) {
  const w = smallWidthByPath[pathOf(n)], h = smallHeightByPath[pathOf(n)];
  if (!w || !h) { problems.push(`${n.name}: не нашёл размер в Small`); continue; }
  const vertical = n.layoutSizingVertical;
  n.resize(w, h);                      // сначала resize: он сбрасывает sizing в FIXED
  n.layoutSizingHorizontal = 'FIXED';
  n.layoutSizingVertical = vertical;
}
```

В других карточках имя слоя может быть другим: ищи фото, которое стоит в одном горизонтальном ряду с текстом. Инстанс не детачить, хватает оверрайда размера.

### Картинка баннера, обрезанная справа (исключение 3)

У инстанса `Banner` картинка лежит в `illustration`: ABSOLUTE, прижата к правому краю. Сдвинуть её оверрайдом нельзя: `x` внутри инстанса не меняется, `resize()` проходит без ошибки, но ничего не двигает. Поэтому детачим сам баннер. После `detachInstance()` `illustration` теряет ABSOLUTE и встаёт в ряд с текстом, это надо вернуть:

```js
// small — баннер в Small, b — тот же баннер в широкой колонке
const smallIll = small.children.find(c => c.name === 'illustration');
const smallImg = smallIll.findOne(n => n.name === 'Banner img');
const right = n => n.absoluteBoundingBox.x + n.absoluteBoundingBox.width;
const visibleRight = Math.max(...smallImg.children.map(right));  // края самих картинок, не обёртки
const overflow = visibleRight - right(small);                    // > 0 — картинка обрезана
if (overflow > 0 && b.width > small.width) {
  const shift = Math.min(overflow + 16, b.width - small.width);
  const f = b.detachInstance();                                  // ID меняется, дальше работать с f
  const ill = f.children.find(c => c.name === 'illustration');
  ill.layoutPositioning = 'ABSOLUTE';
  ill.resize(smallIll.width, f.height - (small.height - smallIll.height));
  ill.constraints = { horizontal: 'MAX', vertical: 'STRETCH' };
  ill.x = f.width - ill.width - shift;
  ill.y = smallIll.y;
  ill.clipsContent = false;
}
```

Проверь, что высота баннера осталась как до детача, а правый край картинки не выходит за баннер. В других баннерах имена слоёв могут быть другими. Родитель баннера должен быть обычным фреймом: если баннер лежит внутри другого инстанса, детач разорвёт и его. Тогда не детачить, а записать в отчёт.

### Главный баннер: текст слева, картинка по центру (исключение 4)

В инстансе `.Hero banner` текст и картинка центрируются вместе, и на широкой колонке текст уезжает от левого края. `x` внутри инстанса не меняется, поэтому баннер детачим, а фрейм `Text` выносим в шапку сразу над баннером:

```js
// smallHeader и header — шапка в Small и в широкой колонке, hero — баннер в header
const isText = n => n.name === 'Text' && n.type === 'FRAME';
const st = smallHeader.findOne(isText).absoluteBoundingBox;
const sh = smallHeader.absoluteBoundingBox;
const x = st.x - sh.x, y = st.y - sh.y;
const f = hero.type === 'INSTANCE' ? hero.detachInstance() : hero;  // ID меняется, дальше работать с f
const text = f.findOne(isText);
for (const t of text.findAllWithCriteria({ types: ['TEXT'] }))
  for (const s of t.getStyledTextSegments(['fontName'])) await figma.loadFontAsync(s.fontName);
header.insertChild(header.children.indexOf(f) + 1, text);           // над баннером, под навбаром
if (header.layoutMode !== 'NONE') text.layoutPositioning = 'ABSOLUTE';
text.resize(st.width, st.height);
text.constraints = { horizontal: 'MIN', vertical: 'MIN' };
text.relativeTransform = [[1, 0, x], [0, 1, y]];                    // не x/y: после переноса текст бывает зеркальным
```

Проверь на скриншоте, что текст не зеркальный и не под навбаром, а центр картинки совпадает с центром баннера. Если текст уже стоит как в Small, ничего не делать и не детачить. В других баннерах имена слоёв могут быть другими. Если баннер лежит внутри другого инстанса, не детачить, а записать в отчёт.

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
