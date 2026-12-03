"""Собирает plugins/proto-kit/manifest/components.json.

Источники (снимок 03.12.2026):
- Figma «ДС оверьвю» (eRzXZ1iHr4Hl212itTITzb, фрейм 4:16627): ключи наборов
  и свойства в том виде, как они опубликованы в библиотеках.
- База знаний kolesa DS (03_COMPONENTS/_figma/*.md): мастер-файлы, страницы спек.
- Таблица «DS-Компоненты», лист «Статус разработки»: статусы по платформам.

Поле `code` — ПРЕДЛОЖЕНИЕ (PROPOSED): API кита задаём сами, пока нет доступа
к репозиторию ДС. Когда появится зеркало репо, меняется только `code`.

Запуск: python3 scripts/build_manifest.py
"""
import json
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "plugins/proto-kit/manifest/components.json"


def fig(file_key, node=None):
    url = f"https://www.figma.com/design/{file_key}"
    return url + (f"?node-id={node}" if node else "")


B = "boolean"
T = "text"
I = "instance_swap"

components = [
    {
        "id": "cell",
        "name": "Cell",
        "figma": {
            "componentSetKey": "91f3ad116d59553eb05e20ba429efbd152485121",
            "setName": "Cell",
            "library": "Cell",
            "masterFile": "a5zkLOl4XqO52wt22n01qC",
            "masterUrl": fig("a5zkLOl4XqO52wt22n01qC"),
            "specUrl": fig("a5zkLOl4XqO52wt22n01qC", "18654-1421"),
            "publishedVariants": 288,
            "variantAxes": {
                "Size": ["S", "M", "L"],
                "Style": ["Default", "Secondary"],
                "State": ["Default", "Disabled"],
                "subtitleType": ["Default", "Link"],
                "contentOrder": ["Title First", "Subtitle First"],
                "isTitleHeavy": ["False", "True"],
                "isValueHeavy": ["False", "True"],
                "isSubValueBadge": ["False", "True"],
            },
            "properties": {
                "Title": T, "Subtitle": T, "Value": T, "SubValue": T,
                "hasSubTitle": B, "hasValue": B, "hasSubValue": B, "hasCounter": B,
                "hasBadge": B, "hasIcon": B, "hasLeftSlot": B, "hasRightSlot": B,
                "hasDivider": B, "changeIcon": I, "changeBadge": I, "changeRightBadge": I,
            },
            "nestedParts": [
                {"name": ".leftSlot", "key": "1b42be25a40810ab18699ede6d0996f0b877af2a"},
                {"name": ".rightSlot", "key": "9a81dfddffe4dcbc98aafbc5a37c0fcce273c451"},
                {"name": "Image", "key": "e66ecb4b5aae989c4fdc0e295d4a468ccd4e8289"},
            ],
            "related": [{"name": "CellCard", "key": "def2ff7ef60d4e3b17d6931f6628a02aab9501b6", "note": "отдельный компонент, в пилот не входит"}],
        },
        "status": {"design": "done", "vue": "done", "ios": "done", "android": "done", "readiness": "Готов для интеграции"},
        "code": {
            "component": "Cell",
            "implemented": True,
            "props": {
                "title": "Title", "subtitle": "Subtitle (если hasSubTitle)",
                "value": "Value (если hasValue)", "subValue": "SubValue (если hasSubValue)",
                "size": "Size → s|m|l", "variant": "Style → default|secondary",
                "disabled": "State=Disabled", "subtitleLink": "subtitleType=Link",
                "subtitleFirst": "contentOrder=Subtitle First",
                "titleHeavy": "isTitleHeavy", "valueHeavy": "isValueHeavy",
                "left": "слот: <CellImage/> (Type=Image), <Icon/> или свой узел",
                "right": "'chevron' или свой узел (тоггл/чекбокс/кнопка)", "badge": "hasBadge — узел <Badge/>", "subtitleIcon": "hasIcon", "counter": "hasCounter", "subValueBadge": "isSubValueBadge=True — узел <Badge/>", "onClick": "кликабельная ячейка",
                "divider": "hasDivider",
            },
        },
        "notes": ["Ручная спека: 03_COMPONENTS/Cell-Spec (draft). Vue-ревью 20.10 — Needs Work."],
    },
    {
        "id": "button",
        "name": "Button",
        "figma": {
            "componentSetKey": "8fdf7f1731a66159c32698dd525f7cb51782ddd9",
            "setName": "Button",
            "library": "Button",
            "masterFile": "uZ8L6Xp79f7SPJewPL9eKd",
            "masterUrl": fig("uZ8L6Xp79f7SPJewPL9eKd"),
            "publishedVariants": 520,
            "variantAxes": {
                "Variant": ["Accent", "Inverse", "Green", "Neutral", "Red", "Yellow", "Plus"],
                "Priority": ["Primary", "Secondary", "Tertiary"],
                "Size": ["L", "M", "S", "XS"],
                "State": ["Default", "Hover", "Pressed", "Loading"],
                "hasLabel": ["True", "False"],
                "hasIcon": ["True", "False"],
            },
            "properties": {"Text": T, "SubText": T, "hasSubText": B, "changeIcon": I},
            "nestedParts": [{"name": "icon-place-500", "key": "7075da161b032c9451cc866622d9c1a776f78801", "role": "иконка-заглушка"}],
        },
        "status": {"design": "done", "vue": "done", "ios": "done", "android": "done", "readiness": "Готов для интеграции", "version": "v3.0.0"},
        "code": {
            "component": "Button",
            "implemented": True,
            "props": {
                "label": "Text (если hasLabel=True)", "subText": "SubText (только Size=L и без иконки)",
                "variant": "Variant → accent|inverse|green|neutral|red|yellow|plus",
                "priority": "Priority → primary|secondary|tertiary",
                "size": "Size → l|m|s|xs (56/48/36/28)", "loading": "State=Loading",
                "icon": "changeIcon (если hasIcon=True); имя иконки из Icon или узел", "fill": "ширина по контейнеру (обычно задаёт ButtonBar)",
            },
        },
        "notes": ["Hover/Pressed — состояния платформы, не пропсы. Disabled в ДС нет.", "Не выключать hasLabel и hasIcon одновременно."],
    },
    {
        "id": "navbar",
        "name": "NavBar",
        "figma": {
            "componentSetKey": "d2a5bbe4748425f3c6a4392243f99db5166cd287",
            "setName": "NavBar",
            "library": "NavBar",
            "masterFile": "NcRJbFOeahMIDYevr6GxC3",
            "masterUrl": fig("NcRJbFOeahMIDYevr6GxC3"),
            "specUrl": fig("NcRJbFOeahMIDYevr6GxC3", "10743-1201"),
            "publishedVariants": 24,
            "variantAxes": {
                "System": ["iOS", "Android"],
                "isTitle": ["Title", "Logo", "No Content"],
                "Inverse": ["False", "True"],
                "hasLeftSlot": ["False", "True"],
            },
            "properties": {"Title": T, "Description": T, "hasDescription": B, "hasRightSlot": B},
            "nestedParts": [
                {"name": ".leftISlot", "key": "35d4671092e1a6ee1a67ab20316da3d26e29b585"},
                {"name": ".rightSlot", "key": "90840da6355a31957cc65e1df287725fc5e50f15"},
                {"name": ".rightIcon", "key": "125425df9bb646736a42668f7cd3b1a6a86705f5"},
            ],
            "related": [{
                "name": "NavBar_mobile_web",
                "key": "aa0d40dd8c883a78b2a72ebee272bb4efdc663ec",
                "note": "мобильный веб: оси Color (White|Blue), Inverse, isTitle, hasLeftSlot; текст заголовка в свойстве «Titile» (опечатка в Figma)",
                "nestedParts": [
                    {"name": ".leftISlot", "key": "67e2fb643f76c67fccc1dc5feee553c1d0866502"},
                    {"name": ".rightSlot", "key": "c43f3473efb05721d39a5dcac39116d82cb78f98"},
                    {"name": ".rightIcon", "key": "543bbdbb89b7c142c7609615c6346e28be846304"},
                ],
            }],
        },
        "status": {"design": "done", "vue": "backlog", "ios": "done", "android": "done", "readiness": "Не готов", "version": "v2.0.0 (в Figma 3.0.0)"},
        "code": {
            "component": "NavBar",
            "implemented": True,
            "props": {
                "platform": "System → ios|android; web — NavBar_mobile_web (webColor: Color → blue|white)",
                "mode": "isTitle → title|logo|none", "inverse": "Inverse",
                "title": "Title", "description": "Description (если hasDescription)",
                "left": "слот (back/close), есть если hasLeftSlot=True",
                "right": "массив {icon} (Icon / multi_Icons) | {text} (Action) | {filter, count} (Filter) | свой узел",
            },
        },
        "notes": ["Title и Logo взаимоисключающи.", "Версии в Figma/базе/таблице расходятся."],
    },
    {
        "id": "input",
        "name": "Input",
        "figma": {
            "componentSetKey": "ed4a8135a55bbc45b57dc56c2ddc69f515ee0912",
            "setName": "Input",
            "library": "Input",
            "masterFile": "aC43bxapx8gISfCZHc2HN1",
            "masterUrl": fig("aC43bxapx8gISfCZHc2HN1"),
            "specUrl": fig("aC43bxapx8gISfCZHc2HN1", "17826-1144"),
            "publishedVariants": 64,
            "variantAxes": {
                "Size": ["M", "S"],
                "State": ["Default", "Active", "Error", "Disabled"],
                "Filled": ["false", "true"],
                "Icons": ["false", "true"],
                "hasLabel": ["True", "False"],
            },
            "properties": {
                "Label": T, "Unit": T, "Required": B, "Hint": B, "hasPlaceholder": B,
                "hasLeftSlot": B, "hasRightSlot": B, "Bage": B, "hasIcon": B, "hasUnit": B,
                "Cursor": B, "Clear Icon": B, "ChangeIcon": I, "Change Icon": I,
            },
            "nestedParts": [{"name": ".Assets/Hint", "key": "b5a009136c15b4253dbc1f2678a615906631a851", "role": "подсказка/ошибка под полем"}],
        },
        "status": {"design": "done", "vue": "in progress", "ios": "done", "android": "done", "readiness": "Не готов", "tableName": "Inputs"},
        "code": {
            "component": "Input",
            "implemented": True,
            "props": {
                "label": "Label", "value": "Filled=true → значение из макета",
                "size": "Size → m|s (56/48)", "error": "State=Error (строка — текст ошибки в подсказке)", "disabled": "State=Disabled", "forceActive": "State=Active как в макете, без фокуса",
                "required": "Required", "hint": "текст .Assets/Hint (если Hint)",
                "mask": "Type у вложенного Asset/Placeholder: default|card|iin|account|date|phone|number",
                "unit": "Unit (если hasUnit)", "leftIcon": "ChangeIcon (если hasLeftSlot)",
                "rightIcon": "Change Icon (если hasIcon)", "badge": "если Bage",
            },
        },
        "notes": ["State=Active в макете = поле в фокусе; в прототипе это поведение, не проп.", "Cursor и Clear Icon ни на что не влияют.", "Опечатка «Bage» и два свопа иконки — как в Figma."],
    },
    {
        "id": "buttonbar",
        "name": "ButtonBar",
        "figma": {
            "componentSetKey": "bff5cbaac66609cbc7e521eb3c03cafeaf5ed902",
            "setName": "ButtonBar",
            "library": "Button",
            "masterFile": "uZ8L6Xp79f7SPJewPL9eKd",
            "masterUrl": fig("uZ8L6Xp79f7SPJewPL9eKd"),
            "publishedVariants": 16,
            "variantAxes": {
                "Size": ["L", "M", "S", "XS"],
                "Layout": ["Vertical", "Horizontal"],
                "hasPadding": ["on", "off"],
            },
            "properties": {"hasDivider": B, "hasSecondButton": B},
            "nestedParts": [{"name": "Button", "key": "8fdf7f1731a66159c32698dd525f7cb51782ddd9", "role": "кнопки внутри"}],
        },
        "status": {"design": "done", "vue": "done", "ios": "done", "android": "done", "readiness": "Не готов", "tableName": "ButtonGroup", "version": "v3.0.0"},
        "code": {
            "component": "ButtonBar",
            "implemented": True,
            "props": {
                "layout": "Layout → vertical|horizontal", "size": "Size → l|m|s|xs (размер всех кнопок)",
                "padded": "hasPadding=on (отступы 16 + фон)", "divider": "hasDivider",
                "children": "1–3 Button (вторая если hasSecondButton, третья — ButtonGroup hasThirdButton)", "reversed": "ButtonGroup: VerticalReversed/HorizontalReversed", "sticky": "закрепить внизу экрана",
            },
        },
        "notes": [
            "В мастере набор уже переименован в ButtonGroup (32 варианта: + VerticalReversed/HorizontalReversed, hasThirdButton), но в библиотеке пока опубликован ButtonBar. В таблице статусов — ButtonGroup.",
            "Кнопка на всю ширину = Button внутри ButtonBar.",
        ],
    },
    {
        "id": "tabbar",
        "name": "TabBar",
        "figma": {
            "componentKey": "5298f36421eae23b48a8d08c997432454b380c39",
            "setName": "TabBar",
            "library": "TabBar",
            "masterFile": "yxPlubFIn8QI2HcsUF18xX",
            "masterUrl": fig("yxPlubFIn8QI2HcsUF18xX"),
            "publishedVariants": 1,
            "variantAxes": {},
            "properties": {"hasTab 3": B, "hasTab 4": B, "hasTab 5": B},
            "nestedParts": [
                {
                    "name": "Assets/Tab", "key": "016ec55ca848a2f2d7604cee4c45b2dc4e04a640", "role": "вкладка",
                    "variantAxes": {"State": ["Default", "Accent", "Selected"]},
                    "properties": {"Label": T, "hasLabel": B, "hasCounter": B, "icon": I},
                },
                {"name": "Divider", "key": "d39bca8c1a802a607ab8bc1eb0b9e0ee20ccd7b5"},
            ],
        },
        "status": {"design": "done", "vue": "done", "ios": "done", "android": "done", "readiness": "Готов для интеграции"},
        "code": {
            "component": "TabBar",
            "implemented": True,
            "props": {
                "items": "массив вкладок: {icon, label, counter?, accent?} — 2..5 (hasTab 3/4/5)",
                "active": "индекс вкладки с State=Selected",
            },
        },
        "notes": ["TabBar — одиночный компонент (не набор), ключ компонента, а не набора."],
    },
    {
        "id": "badge",
        "name": "Badge",
        "figma": {
            "componentSetKey": "58db9a97d6743650af820240fad44bc91a6e4095",
            "setName": "Badge",
            "library": "Badge",
            "masterFile": "s91JSl6Dh12DdW3xWvSn0z",
            "masterUrl": fig("s91JSl6Dh12DdW3xWvSn0z"),
            "specUrl": fig("s91JSl6Dh12DdW3xWvSn0z", "21399-69"),
            "publishedVariants": 72,
            "variantAxes": {
                "Size": ["L – 24px", "M – 20px", "S – 16px"],
                "Color": ["Gray", "Dark Gray", "Green", "Green-soft", "Blue-soft", "Blue-light", "Yellow", "Red", "Orange", "Dark-transparent", "White", "Red-soft"],
                "isPill": ["False", "True"],
            },
            "properties": {
                "label": T, "hint": T, "hasHint": B, "hasIconLeft": B, "hasIconRight": B,
                "IconLeft 400": I, "IconLeft 300": I, "IconRight 400": I, "IconRight 300": I,
            },
            "related": [{"name": "BadgePlus", "key": "c11d984846ed79b95b42c07646b5f50622fd07a6", "note": "логотип-бейдж Plus, оси color (blue|white), size (L|M|S)"}],
        },
        "status": {"design": "done", "vue": "done", "ios": "done", "android": "done", "readiness": "Готов для интеграции"},
        "code": {
            "component": "Badge",
            "implemented": True,
            "props": {
                "label": "label", "size": "Size → l|m|s (24/20/16)",
                "color": "Color → gray|dark-gray|green|green-soft|blue-soft|blue-light|blue-alt|yellow|red|orange|dark-transparent|white|red-soft",
                "pill": "isPill", "iconLeft": "IconLeft 400/300 (если hasIconLeft)",
                "iconRight": "IconRight 400/300 (если hasIconRight)", "hint": "hint (только Yellow)",
            },
        },
        "notes": ["В мастере 13 цветов (есть Blue-alt), в опубликованной библиотеке — 12."],
    },
    {
        "id": "chipgroup",
        "name": "ChipGroup",
        "figma": {
            "componentSetKey": "932ebb4abea2837bb47d20c384baea3ac8ffcc63",
            "setName": "ChipGroup",
            "library": "Chips",
            "masterFile": "EUsViLE1pYqAHv8moD8Dmv",
            "masterUrl": fig("EUsViLE1pYqAHv8moD8Dmv"),
            "specUrl": fig("EUsViLE1pYqAHv8moD8Dmv", "19075-678"),
            "publishedVariants": 8,
            "variantAxes": {
                "Size": ["XS", "S"],
                "Layout": ["Default", "Scroll"],
                "Style": ["Filled"],
                "hasPadding": ["false", "true"],
                "Padding": ["false", "true"],
            },
            "properties": {f"• Chip {n}": B for n in range(2, 21)},
            "nestedParts": [{
                "name": ".Assets/Chip", "key": "9a780a132f65364a837330587093f4228efd4940", "role": "чипс (Chip или ChipSelect)",
                "variantAxes": {
                    "Type": ["Chip", "ChipSelect"], "Size": ["XS", "S"], "isSelected": ["True", "False"],
                    "State": ["Default", "Hover", "Pressed"], "IconLeft": ["false", "true"], "hasLogo": ["false", "true"],
                },
                "properties": {"Label": T, "Count": T, "hasCount": B, "Change Left Icon -400": I},
            }],
        },
        "status": {"design": "done", "vue": "done", "ios": "done", "android": "done", "readiness": "Не готов", "tableName": "Chips"},
        "code": {
            "component": "ChipGroup",
            "implemented": True,
            "props": {
                "items": "массив чипсов из видимых «• Chip N»: {type: chip|select, label, count?, icon?, selected}",
                "size": "Size → xs|s (32/40)", "layout": "Layout → wrap|scroll",
                "padded": "hasPadding/Padding", "onChipClick": "тап при selection=none (быстрые ответы)", "selection": "multiple|single|none — по смыслу экрана, в Figma оси нет",
            },
        },
        "notes": ["Две похожие оси hasPadding и Padding — уточнить у ДС, какая рабочая."],
    },
    # ---- Формы (партия 1, 03.12.2026; мастера прочитаны через use_figma) ----
    {
        "id": "checkbox",
        "name": "Checkbox",
        "figma": {
            "componentSetKey": "a615502455869b3e3500b93ddff86c793e9f14e3",
            "setName": "Checkbox", "library": "Checkbox",
            "masterFile": "HoJZTHyJMVB0woMkoNMZ88", "masterUrl": fig("HoJZTHyJMVB0woMkoNMZ88", "1-9"),
            "publishedVariants": 4,
            "variantAxes": {"Active": ["True", "False"], "Disabled": ["False", "True"]},
            "properties": {},
        },
        "status": {"design": "done", "vue": "done", "ios": "done", "android": "done", "qa": "test", "readiness": "Не готов", "tableName": "CheckBox"},
        "code": {"component": "Checkbox", "implemented": True,
                 "props": {"checked": "Active=True", "disabled": "Disabled=True", "label": "текст рядом (в ДС — соседний текст/Cell, не часть компонента)"}},
    },
    {
        "id": "radiobutton",
        "name": "RadioButton",
        "figma": {
            "componentSetKey": "b99e81cdc3a9df8d34bf0d1b1e049ea7e253a7d9",
            "setName": "RadioButton", "library": "RadioButton",
            "masterFile": "8SN7DxZ2lV4gy0GIoWhpj9", "masterUrl": fig("8SN7DxZ2lV4gy0GIoWhpj9", "1-2"),
            "publishedVariants": 4,
            "variantAxes": {"Active": ["true", "false"], "Disabled": ["true", "false"]},
            "properties": {},
        },
        "status": {"design": "done", "vue": "done", "ios": "done", "android": "done", "readiness": "Не готов", "tableName": "RadioButton"},
        "code": {"component": "RadioButton", "implemented": True,
                 "props": {"checked": "Active=true", "disabled": "Disabled=true", "label": "текст рядом"},
                 "helpers": {"RadioGroup": "options + value + onChange — столбик радио с подписями"}},
    },
    {
        "id": "toggle",
        "name": "Toggle",
        "figma": {
            "componentSetKey": "ef91604375c9568202d974fa61d2c8761e69262f",
            "setName": "Toggle", "library": "Toggle",
            "masterFile": "Vl1nPcFSx8OJNCr7ZScvVL", "masterUrl": fig("Vl1nPcFSx8OJNCr7ZScvVL", "1-20"),
            "publishedVariants": 4,
            "variantAxes": {"Active": ["True", "False"], "Disabled": ["True", "False"]},
            "properties": {},
        },
        "status": {"design": "done", "vue": "done", "ios": "done", "android": "done", "qa": "test", "readiness": "Не готов", "tableName": "Toggle"},
        "code": {"component": "Toggle", "implemented": True, "props": {"checked": "Active=True", "disabled": "Disabled=True"}},
    },
    {
        "id": "select",
        "name": "Select",
        "figma": {
            "componentSetKey": "2fd7bb02887dc4209c81811ea60625ce4810d09f",
            "setName": "Select", "library": "Select",
            "masterFile": "ZbzKq8hTupV1XXFLYvWz5C", "masterUrl": fig("ZbzKq8hTupV1XXFLYvWz5C", "1-12"),
            "publishedVariants": 32,
            "variantAxes": {"Size": ["M", "S"], "State": ["Default", "Active", "Error", "Disabled"], "Filled": ["on", "off"], "Platform": ["App", "Web"]},
            "properties": {"hasLabel": B, "Hint": B, "Required": B, "Label": T, "Value": T},
            "related": [{"name": "SelectRow", "key": "2e65b810eda3bf40e991d47ac6f11b93c737beba", "note": "строка списка вариантов (обычно в BottomSheet) — в ките это меню Select"}],
            "nestedParts": [{"name": "Hint", "key": "4d2e761574e3b088277191f0cd0e86e77bfcb3b6", "role": "подсказка/ошибка под полем"}],
        },
        "status": {"design": "done", "vue": "backlog", "ios": "done", "android": "done", "qa": "backlog", "readiness": "Не готов", "tableName": "Select"},
        "code": {"component": "Select", "implemented": True,
                 "props": {"label": "Label", "value": "Value, если Filled=on (иначе не передавать)", "size": "Size → m|s (56/48)",
                           "required": "Required", "hint": "текст Hint (если Hint)", "error": "State=Error (строка — текст ошибки)",
                           "disabled": "State=Disabled", "forceActive": "State=Active как в макете", "options": "варианты для выпадающего меню (из флоу)"}},
        "notes": ["Platform App|Web различается только отступом контента и иконки — в ките не различаем."],
    },
    {
        "id": "searchbar",
        "name": "SearchBar",
        "figma": {
            "componentSetKey": "a9f093ee2ca21c9a8a66e7b26b210be935063266",
            "setName": "SearchBar", "library": "SearchBar",
            "masterFile": "3PtquCNIGCdjUfbN2bc3iR", "masterUrl": fig("3PtquCNIGCdjUfbN2bc3iR", "3-96"),
            "publishedVariants": 8,
            "variantAxes": {"Compact": ["False", "True"], "State": ["Default", "Active"], "Filled": ["False", "True"]},
            "properties": {},
            "related": [{"name": "InputSearch", "key": "58b6664f75f950ec81962abbe4f203c0c42e9898", "note": "само поле поиска без панели; в ките — InputSearch (те же оси + Cursor)"}],
        },
        "status": {"design": "done", "vue": "done", "ios": "done", "android": "done", "qa": "test", "readiness": "Не готов", "tableName": "SearchBar (поле — SearchInput: Готов для интеграции)"},
        "code": {"component": "SearchBar", "implemented": True,
                 "props": {"compact": "Compact=True (поле 40, панель 44)", "defaultValue": "Filled=True → текст из макета",
                           "forceActive": "State=Active как в макете (обводка + «Отмена»)", "placeholder": "текст плейсхолдера", "cancelLabel": "текст кнопки в Active", "onCancel": "нажатие «Отмена»"},
                 "helpers": {"InputSearch": "инстанс InputSearch (58b6664f…) → <InputSearch> с теми же пропсами, без панели и «Отмены»"}},
    },
    {
        "id": "link",
        "name": "Link",
        "figma": {
            "componentSetKey": "9376b87a30ecdffa12dc6aba7a3e2bb62e0d1fc3",
            "setName": "Link", "library": "Link",
            "masterFile": "kkFqwGwAPd8IStdWjzzgtG", "masterUrl": fig("kkFqwGwAPd8IStdWjzzgtG", "109-21"),
            "publishedVariants": 9,
            "variantAxes": {"Size": ["S – 12 pt", "M – 14 pt", "L – 16 pt"], "State": ["Default", "Hover", "Pressed"]},
            "properties": {"hasIconLeft": B, "hasIconRight": B, "Text": T, "iconLeft400": I, "iconLeft500": I, "iconRight400": I, "iconRight500": I},
        },
        "status": {"design": "done", "vue": "done", "ios": "done", "android": "test", "qa": "test", "readiness": "Не готов", "tableName": "Link"},
        "code": {"component": "Link", "implemented": True,
                 "props": {"text": "Text", "size": "Size → s|m|l", "iconLeft": "iconLeft400/500 (если hasIconLeft)", "iconRight": "iconRight400/500 (если hasIconRight)"}},
        "notes": ["State Hover/Pressed — поведение (:hover/:active), не проп."],
    },
]

components.append({
    "id": "productcard",
    "name": "ProductCard",
    "figma": {
        "componentSetKey": "5195cca64aef9d3ab32439c52a89bf51a028d146",
        "setName": "ProductCardKolesa",
        "library": "ProductCard",
        "masterFile": "081VRwdQR1IDM3Co9W7FWN",
        "masterUrl": fig("081VRwdQR1IDM3Co9W7FWN"),
        "publishedVariants": 30,
        "variantAxes": {"recipe": ["standard", "empty-image", "archive", "skeleton"], "size": ["S", "M", "L"], "color": ["default", "yellow", "blue"]},
        "properties": {"hasBadgeGroup": B, "hasButtonBar": B, "hasNote": B},
        "related": [
            {"name": "ProductCardKrisha", "key": "d7c8bf347a5bfbf7446981b733b596a5db2bf01b",
             "note": "тот же компонент кита с product='krisha'; оси recipe, size; свойство hasAddLable"},
        ],
        "nestedParts": [
            {"name": ".Kolesa/ProductCardTopContent", "key": "b1399c75be9fbca40dac1f3e40edb6ba955c34e2"},
            {"name": ".Krisha/ProductCardTopContent", "key": "30079878d8b70712f2b594ee7082b4dcdd95bc95"},
            {"name": ".ProductCardImage", "key": "57d2e1f5d7e907b3459db7256416126c13a8a384"},
            {"name": ".ProductCardLabelGroup", "key": "050567f606c59f0ac699875bbf2fc1cd6f43bc20"},
            {"name": ".ProductCardLabel", "key": "2326421ee4cea0fb1e5841571181a1b1d1de4cd1"},
            {"name": ".Kolesa/ProductCardBadge", "key": "47df42cc7a63de2b6bef2f02f62ee6f22b89e849"},
            {"name": ".Krisha/ProductCardBadge", "key": "a18e5559ea70eea8fe3fafccf7f99d07e067a3f5"},
            {"name": ".ProductCardNote", "key": "30dde501411e5cb90cfd430bfe72e4f6d639901f"},
            {"name": ".ProductCardFooter", "key": "45bf7fe7247b23072b126965b76b0b064984f726"},
            {"name": ".top-icons", "key": "5e383c8f40114258786e7a1461002bb2bbd4e269"},
        ],
    },
    "status": {"design": "done", "readiness": "вне пилота", "kb": "03_COMPONENTS/_figma/ProductCard.md"},
    "code": {
        "component": "ProductCard",
        "implemented": True,
        "props": {"product": "набор: ProductCardKolesa → kolesa, ProductCardKrisha → krisha", "recipe": "recipe", "size": "size → s|m|l (фото 158×120 рядом / 328×184 / 328×224)",
                  "color": "color → default|yellow|blue (только Kolesa)", "title": "Name (Kolesa) / строка описания (Krisha)", "price": "Price",
                  "priceChange": "PriceChange → down|up", "loan": "BadgeLoan → {amount, term}", "priceBadge": "зелёная плашка под ценой (Есть лизинг)",
                  "pricePerMeter/priceChangeText/rating/tags": "только Krisha", "image/photoCount": ".ProductCardImage", "lines": ".ProductCardLabelGroup (первая строка основная, остальные серые)",
                  "badges": "hasBadgeGroup → [{text, kind: new|neutral|gray|red|yellow|blue|green, icon}]", "buttons": "hasButtonBar → {secondary, primary}",
                  "note": "hasNote", "date/views/likes/liked/promo": "футер и кнопка лайка"},
    },
    "notes": ["Иконки в .top-icons в мастере — заглушки, в ките только лайк.", "Иконки платных услуг упрощены до кружков.", "У yellow/blue заметка (note) в мастере скрыта."],
})

manifest = {
    "$schema_version": 1,
    "generatedAt": "2026-12-03",
    "sources": {
        "figmaOverview": "https://www.figma.com/design/eRzXZ1iHr4Hl212itTITzb?node-id=4-16627",
        "statusSheet": "Google-таблица «DS-Компоненты», лист «Статус разработки» (главный источник статусов)",
        "knowledgeBase": "kolesa DS MCP: 03_COMPONENTS/_figma/<Name>.md",
    },
    "matching": {
        "rule": "Инстанс в макете → mainComponent → если родитель COMPONENT_SET, берём его key, иначе key самого компонента. Ищем его в figma.componentSetKey / figma.componentKey, затем в related[].key, затем в nestedParts[].key (дизайнеры вставляют части отдельно: например .Assets/Chip без ChipGroup → Chip из кита).",
        "library": "Этот манифест — только новая ДС Kolesa. Легаси-ДС Steppe описана отдельно в manifest/steppe.json. Ключ ищем сначала здесь, потом там. Steppe никогда не заменяем компонентами новой ДС и наоборот.",
        "valuesNote": "Значения вариантов в Figma пишутся по-разному (True/False, true/false, on/off). Сравнивать без учёта регистра и приводить on→true, off→false.",
        "deprecated": "Ключ есть в deprecated[] → устаревший компонент. В кит его не переносим и не воспроизводим (дизайнеры не должны им пользоваться). В прототипе рисуем актуальную замену из replacedBy, а в отчёте отдельным блоком предупреждаем дизайнера: какой инстанс, на каком экране, на что заменить. Нет замены → серая заглушка того же размера + предупреждение.",
        "unknown": "Не нашли ключ → ищем мастер от инстанса (см. скилл). Компонента нет в ките → сверстать локально по макету и отметить в отчёте.",
    },
    "kit": {
        "stack": "React 18 + Vite + TypeScript (допущение, пока нет доступа к коду ДС)",
        "path": "kit/src/components/<Component>/",
        "import": "import { Button, Cell, ... } from './components'",
        "showcase": "npm run dev → /#kit (src/showcase/Showcase.tsx)",
        "icons": "Icon — упрощённый набор (placeholder, chevron-*, close, search, home, heart, chat, user, filter, share, check, add-circle-fill, reset-fill). Настоящие иконки — Core Icons, в кит пока не перенесены.",
    },
    "components": components,
    "deprecated": [
        {"name": "_deprecated/ProductCard", "key": "9ad05a8b03bb95a655bd7d89841f691f8a3885b6", "replacedBy": "productcard",
         "where": fig("081VRwdQR1IDM3Co9W7FWN", "12-1241"), "note": "ось Product → product; Avtoelon в новой версии нет"},
        {"name": "_deprecated/ProductCardCompact", "key": "f0c901c6af33cab7c7e9269f12e002a231a8100b", "replacedBy": None,
         "where": fig("081VRwdQR1IDM3Co9W7FWN"), "note": "замена — ProductCardCompact (в ките ещё нет)"},
        {"name": "Button (старая версия, Variant=Accent…)", "key": "2862c6eb9c72698dbf58e010dc28f67a7c508a82", "replacedBy": "button",
         "note": "обёртка над .Button c8861642…; во флоу «ИИ-ассистент» — «Смотреть объявления» (M, Accent, Primary)"},
        {"name": ".Button (старая версия)", "key": "c8861642f1cb8abe5554d89dbc7d107b954d15a8", "replacedBy": "button"},
    ],
}

OUT.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print(f"wrote {OUT} ({len(components)} components)")
