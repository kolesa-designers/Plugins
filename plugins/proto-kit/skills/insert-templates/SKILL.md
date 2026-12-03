---
name: insert-templates
description: Вставляет готовые экраны из библиотеки шаблонов Kolesa (Templates 2.0) в Figma-файл дизайнера инстансами. Используй, когда дизайнер просит «добавь экраны главной», «вставь ЛК», «накидай весь флоу подачи», «возьми экраны из темплейтов/шаблонов», «нужны экраны избранного / авторизации / оплаты» и т. п.
---

# Добавь экраны из шаблонов в Figma

Цель: по запросу дизайнера найти нужные экраны в каталоге шаблонов и поставить их в его Figma-файл **инстансами опубликованной библиотеки** (не перерисовкой и не копией). Так экраны остаются связаны с Templates и обновляются вместе с ними.

## Где что лежит

Корень плагина — `${CLAUDE_PLUGIN_ROOT}` (Claude Code подставляет сюда реальный путь установки). Если в этой строке видна сама переменная, корень — две папки выше этого файла: путь к нему дан в строке «Base directory for this skill». Папка плагина только для чтения: ничего в ней не меняй.

- `manifest/templates.json` — каталог. В `libraries[]` по одной библиотеке шаблонов (сейчас `kolesa` — «🏛 Templates 2.0»). В каждой:
  - `sections[]` — разделы (Главная, Страница объявления, Личный кабинет…) с `synonyms` для поиска по смыслу и списком экранов `screens`;
  - `flows[]` — сквозные флоу («Путь покупателя», «Подача объявления», «Личный кабинет»…) с упорядоченными шагами `steps` (id шаблонов);
  - `templates[]` — сами шаблоны: `kind` (`screen` — целый экран, `block` — блок экрана), `figma.key` + `figma.keyType`, варианты, `published`, `deprecated`.

Исходный файл шаблонов **никогда не меняй** — только читай.

## Шаги

### 1. Понять, куда вставлять
Нужна ссылка на Figma-файл дизайнера (и, если есть, страница или фрейм). Нет ссылки — попроси одну. Вставляй в указанную страницу; если страница не указана — в текущую первую страницу файла, правее всего существующего.

### 2. Найти шаблоны
Прочитай `manifest/templates.json` и сопоставь запрос:
1. **Флоу** — если в запросе «флоу», «весь путь», «сценарий» или совпадение с `flows[].title` / `synonyms` → берём `steps` по порядку.
2. **Раздел** — совпадение с `sections[].title` / `synonyms` («главная», «лк», «кабинет», «подача», «избранное») → берём все `screens` раздела.
3. **Конкретный экран** — совпадение с `templates[].name` («Объявление_Легковые», «Пейвол _ new»).
4. **Вариант** — уточнения запроса переводи в значения вариантов: «пустое избранное» → `Empty=True`; «подача запчастей» → `Category=Запчасти`; «ЛК дилера» → `Тип=Дилер`; «скелетон главной» → вариант `Skeleton`. Без уточнения — вариант по умолчанию. Если у раздела экран с осью вариантов по смыслу «разные экраны» (Авторизация: шаги входа; Избранное: разделы), вставь все значения этой оси рядом — так дизайнер увидит весь раздел.

Правила отбора:
- По умолчанию вставляй **экраны** (`kind: screen`). Блоки (`kind: block`) — только если дизайнер просит именно блок («баннер», «боттомшит оплаты VIP»).
- Пропускай `deprecated` и предлагай актуальный экран того же раздела.
- Вставлять можно только `figma.published: true`. Сабкомпоненты с `_` в начале имени Figma не публикует — вместо них вставь экран, в котором этот блок есть, и скажи об этом.
- Если у шаблона есть `figma.publishedVariants` / `publishedBooleans` — в файле шаблонов есть неопубликованные правки. Варианты бери из `published*` (они реально придут в файл), а в отчёте упомяни, что в Templates есть неопубликованные изменения.
- Запрос неоднозначный (подходит больше ~10 экранов или несколько разделов) — покажи короткий список того, что вставишь, и сразу вставляй самый вероятный вариант; не жди подтверждения, если дизайнер не просил.

### 3. Вставить
Через Figma MCP: `create_session` с ключом файла дизайнера, затем один `use_figma` на одну страницу. Перед первым `use_figma` загрузи скиллы `figma-use` и `figma-generate-design`. Шаблон скрипта:

```js
// ITEMS: [{key, set: true|false, pick: {Ось: 'значение'}, bools: {'Имя': true}, label: '1. Главная'}]
const ITEMS = [/* … */];
const TITLE = 'Шаблоны: <запрос дизайнера>';
const page = figma.currentPage; // или await figma.setCurrentPageAsync(нужная страница)
const imported = await Promise.all(ITEMS.map(i => i.set
  ? figma.importComponentSetByKeyAsync(i.key) : figma.importComponentByKeyAsync(i.key)));
await figma.loadFontAsync({ family: 'Inter', style: 'Medium' });
let maxX = 0; for (const n of page.children) maxX = Math.max(maxX, n.x + n.width);
const row = figma.createAutoLayout('HORIZONTAL', { name: TITLE, itemSpacing: 80 });
row.fills = []; row.x = maxX + 200; row.y = 0;
const out = [];
ITEMS.forEach((it, i) => {
  let comp = imported[i];
  if (it.set) comp = comp.children.find(v => Object.entries(it.pick || {})
      .every(([k, val]) => v.variantProperties?.[k] === val)) || comp.defaultVariant;
  const col = figma.createAutoLayout('VERTICAL', { name: it.label, itemSpacing: 16 }); col.fills = [];
  const cap = figma.createText(); cap.fontName = { family: 'Inter', style: 'Medium' };
  cap.fontSize = 20; cap.characters = it.label; col.appendChild(cap);
  const inst = comp.createInstance();
  if (it.bools) { const props = {}; for (const [name, val] of Object.entries(it.bools)) {
      const key = Object.keys(inst.componentProperties).find(k => k.split('#')[0] === name);
      if (key) props[key] = val; } if (Object.keys(props).length) inst.setProperties(props); }
  col.appendChild(inst); row.appendChild(col);
  out.push({ label: it.label, id: inst.id, variant: comp.name });
});
return { rowId: row.id, inserted: out };
```

- Подписи — порядковый номер и короткое название экрана (для флоу — в порядке шагов).
- Не отсоединяй инстансы (`detachInstance`) и не перерисовывай экраны.
- Ошибка импорта ключа («not found») — шаблон не опубликован: пропусти его, вставь остальное и скажи об этом.
- Много экранов (>12) — разбей на несколько рядов по разделам, каждый ряд отдельным фреймом.

### 4. Проверить и отчитаться
Один скриншот ряда (`get_screenshot`) — убедиться, что экраны встали и не пустые. Отчёт дизайнеру — коротко, по-русски:
- ссылка на вставленный ряд (`https://www.figma.com/design/<файл>?node-id=<rowId>`);
- что вставлено (раздел/флоу, экраны, варианты);
- что пропущено и почему (устаревшее, не опубликовано, нет в каталоге) и что предложено взамен;
- если в Templates нашлись неопубликованные правки у вставленных экранов — одной строкой.

## Если шаблона нет в каталоге
Каталог снят с файла Templates на дату `scannedAt`. Если дизайнер называет экран, которого нет: поищи через `search_design_system` в библиотеке `figmaLibraryName` (новые экраны появляются там раньше, чем в каталоге). Нашёлся — вставь по найденному ключу и отметь в отчёте, что каталог пора обновить (`scripts/build_templates_catalog.py`).
