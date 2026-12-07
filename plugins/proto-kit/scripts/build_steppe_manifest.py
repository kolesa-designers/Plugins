#!/usr/bin/env python3
"""Генератор manifest/steppe.json — манифест легаси-ДС Steppe.

Отдельно от новой ДС (build_manifest.py → components.json), чтобы Steppe можно было
удалить целиком: этот скрипт, manifest/steppe.json и kit/src/steppe/.
Данные сняты 03.12.2026 из «Steppe UI – Android library» (IyKuX1yl4gMbB59t9RwZS8).
Правим здесь, затем: python3 scripts/build_steppe_manifest.py
"""
import json
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "plugins/proto-kit/manifest/steppe.json"
LIB = "IyKuX1yl4gMbB59t9RwZS8"


def fig(node=None, file_key=LIB):
    url = f"https://www.figma.com/design/{file_key}"
    return url + (f"?node-id={node.replace(':', '-')}" if node else "")


T, B, I = "TEXT", "BOOLEAN", "INSTANCE_SWAP"

components = [
    {
        "id": "steppe-button", "name": "Button",
        "figma": {
            "componentSetKey": "f54982c52e813e3763135b70b66f23daa65f16d7", "setName": "Button",
            "masterUrl": fig("26:36"), "publishedVariants": 352,
            "variantAxes": {
                "Size": ["XL", "L", "M", "S"], "State": ["Default", "Pressed", "Disabled", "Loading"],
                "Color": ["Blue", "Yellow", "Green", "Red Kaspi", "White"],
                "Priority": ["Primary", "Secondary", "Secondary-outline", "Tertiary"],
                "Content": ["Text", "Text 2 lines", "Text+icon", "Icon"],
            },
            "properties": {"Icon": I},
            "nestedParts": [
                {"name": ".Button text", "key": "c911228e17fda1cc03af05e2b83171b3f099d738"},
                {"name": ".State layer", "key": "3e3cc29c9019b6714f32bcc222be2894a48799fc"},
            ],
            "related": [
                {"name": "Round button", "key": "0df95751bb3d939ab3dc057141a2f1873b1ab36a", "note": "не свёрстан"},
                {"name": "Button container", "key": "836147099ecffe15fc4904fdfd85aa20e0070f2a", "note": "не свёрстан: обёртка 1–2 кнопок внизу экрана"},
            ],
        },
        "code": {
            "component": "Button", "implemented": True,
            "props": {
                "label": "текст кнопки", "subText": "Content=Text 2 lines (только XL)",
                "icon": "Content=Text+icon (с label) или Icon (без label); имя из steppe/Icon",
                "color": "Color → blue|yellow|green|red-kaspi|white", "priority": "Priority → primary|secondary|secondary-outline|tertiary",
                "size": "Size → xl|l|m|s (56/44/36/28)", "disabled": "State=Disabled", "loading": "State=Loading",
                "fill": "ширина по контейнеру (в макетах 328)",
            },
        },
        "notes": ["Pressed — реальное нажатие, не пропс.", "Yellow Primary в мастере залит accent/default (ошибка мастера?) — в ките alt-accent/default."],
    },
    {
        "id": "steppe-label", "name": "Label",
        "figma": {
            "componentSetKey": "675e0136ee8537fc655455d3a091200af478507a", "setName": "Label", "masterUrl": fig("3479:905"),
            "variantAxes": {"Size": ["2XS", "XS"], "Priority": ["Primary", "Secondary"],
                            "Type": ["Accent", "Success", "Error", "Warning", "Alt-accent", "Neutral", "Neutral-accent"]},
            "properties": {"Show icon": B, "Icon2": I},
        },
        "code": {"component": "Label", "implemented": True,
                 "props": {"label": "текст", "size": "Size → 2xs|xs", "priority": "Priority → primary|secondary",
                           "type": "Type → accent|success|error|warning|alt-accent|neutral|neutral-accent", "icon": "Show icon + Icon2 (только XS)"}},
    },
    {
        "id": "steppe-chips", "name": "Chips",
        "figma": {
            "componentSetKey": "d9e4e0420cb1773e6864fde8fd0ab35ed65abe6f", "setName": "Chips", "masterUrl": fig("3390:25569"),
            "variantAxes": {"State": ["Default", "Pressed"], "Selected": ["False", "True"],
                            "Show left icon": ["False", "True"], "Show right icon": ["False", "True"]},
            "properties": {"Label text": T, "Left icon": I},
        },
        "code": {"component": "Chip", "implemented": True,
                 "props": {"label": "Label text", "selected": "Selected", "leftIcon": "Show left icon + Left icon", "rightIcon": "Show right icon"},
                 "group": "Chips — ряд чипсов (items, value, multiple, scroll); в Figma группы нет"},
    },
    {
        "id": "steppe-search-field", "name": "Search field",
        "figma": {"componentSetKey": "27169c8bcf7685911faa6319fddf2631115f5c59", "setName": "Search field", "masterUrl": fig("5863:33383"),
                  "variantAxes": {"State": ["Default", "Focus"], "Filled": ["True", "False"]}},
        "code": {"component": "SearchField", "implemented": True,
                 "props": {"placeholder": "текст-подсказка (Поиск)", "defaultValue": "Filled=True → текст из макета", "noPadding": "без полей 16 px"}},
        "notes": ["Focus — реальный фокус поля."],
    },
    {
        "id": "steppe-table-cell", "name": "Table cell",
        "figma": {
            "componentSetKey": "74811ca81c5abf80d0c7a729001a8c4d4a8b83ad", "setName": "Table cell", "masterUrl": fig("3484:48332"), "publishedVariants": 195,
            "variantAxes": {"Size": ["S", "L"], "Left": ["None", "Icon", "Small image", "Big image"],
                            "Text": ["Only title", "Title + subtitle", "Title + top subtitle"],
                            "Right": ["None", "Arrow", "Text", "Action", "Primary action", "Check", "Check+text", "Reset", "Error",
                                      "Checkbox", "Radio button", "Toggle", "Badge+arrow"]},
            "properties": {"Top separator": B, "Bottom separator": B},
            "nestedParts": [
                {"name": ".Text", "key": "350915a24dbc736b7ab0d398fa00203e145260aa"},
                {"name": ".Image", "key": "f67b122db20352c326bca00cf2d96fc65f75cb1e"},
                {"name": ".Left", "key": "1615c174e7f57be559288f73cbf9ba5c137a24dd"},
                {"name": ".Right", "key": "f3c1cf4c4a819771111b65714de2bf3b5b6a5412"},
                {"name": "State layer", "key": "6fe9d276852a8fca59d61df5be4e945f703b0b3c"},
            ],
        },
        "code": {"component": "TableCell", "implemented": True,
                 "props": {"title": "Title", "subtitle": "Subtitle", "subtitleTop": "Text=Title + top subtitle", "size": "Size → s|l",
                           "icon": "Left=Icon (24)", "image/imageSize": "Left=Small image (32) | Big image (40)",
                           "right": "Right → none|arrow|text|action|primary-action|check|check-text|reset|error|checkbox|radio|toggle|badge-arrow",
                           "rightText": "текст справа (Content/Action/Error)", "checked": "состояние check/checkbox/radio/toggle",
                           "topSeparator": "Top separator", "bottomSeparator": "Bottom separator"}},
        "notes": ["Toggle/Checkbox/Radio — упрощённые, отдельными компонентами Steppe ещё не свёрстаны."],
    },
    {
        "id": "steppe-navigation-bar", "name": "Navigation bar",
        "figma": {
            "componentSetKey": "c7c580f364a041f2bab23cf07a2d3c0e6d3e4a93", "setName": "Navigation bar", "masterUrl": fig("3480:25294"),
            "variantAxes": {"Type": ["Logo", "Text"], "Subtitle": ["False", "True"],
                            "Right": ["None", "Filter", "Filter+sort", "Link", "Icons", "Settings (avtoelon)", "Search (avtoelon)"],
                            "Page navigation": ["None", "Back", "Close", "Close on right"]},
            "properties": {"Title value": T, "Subtitle value": T, "Separator": B, "Icon 1": B, "Icon 2": B, "icon 3": B,
                           "Verified": B, "Search": B, "Dropdown (avtoelon)": B},
            "nestedParts": [
                {"name": "Action Icon", "key": "094edabffb704f3da4950059284e2b6085af63bf"},
                {"name": "Product", "key": "12f56579f6d5e76c584e9b8cc9f4965111a263b7", "role": "логотип продукта"},
                {"name": "Link", "key": "8670242f47a7817dc33a9ee68c89b5aa55173c2b"},
                {"name": "Search Button", "key": "44d9437f6afdbe1897b2097173f31b1605951a4b"},
                {"name": "Settings Button", "key": "0e03fb3fe48d62cada971b551e3f143247b068a6"},
            ],
        },
        "code": {"component": "NavigationBar", "implemented": True,
                 "props": {"title": "Title value", "subtitle": "Subtitle value (Subtitle=True)", "logo": "Type=Logo → kolesa|krisha|avtoelon",
                           "navigation": "Page navigation → none|back|close|close-right", "right": "Right: [{icon}] до 3 | {link} | 'filter' | 'filter-sort'",
                           "verified": "Verified", "search": "Search (строка поиска под шапкой)", "separator": "Separator",
                           "statusBar": "Status bar внутри мастера (по умолчанию true)"}},
        "notes": ["Логотип — SVG из Project logo (ProjectLogo).", "Варианты avtoelon (Settings/Search/Dropdown) не сделаны."],
    },
    {
        "id": "steppe-bottom-app-bar", "name": "Bottom app bar",
        "figma": {
            "componentSetKey": "9b921581e2702694e55e194144a89006bda2ef2b", "setName": "Bottom app bar", "masterUrl": fig("199:1154"),
            "variantAxes": {"Product": ["Kolesa.kz", "Avtoelon", "Krisha.kz"], "Selected": ["Main page", "Favorites", "Messages", "Profile"]},
            "nestedParts": [
                {"name": "Tab base", "key": "d633a0e14b2bc31527bdfb602c8c1b5947dfe50d", "role": "вкладка; оси Product, Badge None|S|L"},
                {"name": ".add tab", "key": "5da37ad4cee68578b8c8d94cd4142b8795172c85", "role": "кнопка «Подать»"},
            ],
        },
        "code": {"component": "BottomAppBar", "implemented": True,
                 "props": {"product": "Product → kolesa|avtoelon|krisha", "selected": "Selected → main|favorites|messages|profile",
                           "badges": "Tab base Badge: S → 'dot', L → число"}},
    },
    {
        "id": "steppe-status-bar", "name": "Status bar",
        "figma": {"componentSetKey": "eb5366fb22464c658be59b02fd161789cd44bd23", "setName": "Status bar", "masterUrl": fig("101:7114"),
                  "variantAxes": {"Mode": ["Dark", "Light"]}},
        "code": {"component": "StatusBar", "implemented": True, "props": {"mode": "Mode → light (тёмный контент) | dark (светлый)"}},
    },
]

TPL = "y6jS12lk7TKj4gNIn0HyFx"  # 🏛 Templates 2.0 — продуктовые шаблоны Kolesa, собраны на Steppe

components.append({
    "id": "steppe-card", "name": "Card",
    "figma": {
        "componentSetKey": "03745f9f57b38163675c3e31934e043640bcfe6f", "setName": "Card",
        "library": "🏛 Templates 2.0 (страница «Карточки объявлений»)", "masterUrl": fig("13:15222", TPL),
        "variantAxes": {"Type": ["Base", "Gold", "Premium", "VIP", "Column card"],
                        "Subtype": ["Default", "Default invers", "With backing", "—"], "Skeleton": ["No", "Yes"]},
        "properties": {"Price change": B, "Monthly payment": B, "City": B, "Buttons": B, "Labels": B},
        "nestedParts": [
            {"name": "_Buttons", "key": "d83b579694d3e1fcca72b92858020ebe5f76009d"}, {"name": "_Top content", "key": "2316c0490287710d2d7a04a1630b31f050b85b4a"},
            {"name": "_Parameters", "key": "0f6363ed92630c91144fbe30f477a4db35cc476e"}, {"name": "_Icons", "key": "77a25f72bb7f2c44e171bddbf25f393f335bec6f"},
            {"name": "_Image", "key": "0ffb7af43d4e6e8493f23e5a4b1e812b45346c19"}, {"name": "_Like", "key": "9f6801256d5e27b636ae5a6c4534d59e885c9c6c"},
            {"name": "_Labels", "key": "23cd0ecd87f97fb4f6f4a22a7d20f663f2ba483b"}, {"name": "_Down payment", "key": "6c974b394f8dea9ea79745218defaf5aca8b5a9e"},
        ],
    },
    "code": {"component": "Card / ColumnCard", "implemented": True,
             "props": {"type": "Type → base|gold|premium|vip (Column card → ColumnCard)", "subtype": "ColumnCard: Subtype → default|inverse|backing",
                       "skeleton": "Skeleton=Yes", "title": "Name", "price": "Цена", "priceDown": "Price change",
                       "monthly": "Monthly payment → {amount, term}", "images": "фото: base 1, gold 200×136, premium/vip 320×224",
                       "photoCount": "счётчик фото (Base)", "params": "_Parameters", "city": "City", "labels": "Labels → [{text, kind: new|dealer|history}]",
                       "buttons": "Buttons (Написать / Позвонить)", "date/views/likes": "нижняя строка", "promo": "_Icons (услуги)"}},
    "notes": ["Иконки услуг (бриллиант, корона…) упрощены до цветных кружков.", "Цвет плашек «От дилера» в макете — хекс #8fa0b2 без токена."],
})

# ── v0.13.0: формы ──
components += [
    {
        "id": "steppe-checkbox", "name": "Checkbox",
        "figma": {
            "componentSetKey": "cc110f3eec33662e4d8648d1f3542ab39a676d12", "setName": ".Checkbox", "masterUrl": fig("3154:1029"),
            "variantAxes": {"State": ["Default", "Pressed", "Disabled"], "Type": ["Off", "On", "Indeterminate"]},
            "related": [{"name": "TextCheckbox", "key": "ec7efe5b9bd12444b521d11819f9a7c323f6ae5a", "variantAxes": {"Text size": ["M", "S"]}}],
            "nestedParts": [{"name": ".Checkbox base", "key": "90e8a90dd8d8b0a0ef7f4bbbb4e3962a5a8c97ad"}],
        },
        "code": {"component": "Checkbox", "implemented": True,
                 "props": {"checked": "Type → false (Off) | true (On) | 'indeterminate'", "disabled": "State=Disabled",
                           "label": "текст TextCheckbox", "textSize": "Text size → m (16/24) | s (14/24)", "onChange": "(checked) => void"}},
        "notes": ["Pressed — реальное нажатие, не пропс."],
    },
    {
        "id": "steppe-radio", "name": "Radio button",
        "figma": {
            "componentSetKey": "a1b94d0a805b1d26eae7adb39cfdecde4a2d6f68", "setName": "Radiobutton", "masterUrl": fig("3481:4672"),
            "variantAxes": {"Text": ["True", "False"]},
            "related": [{"name": "Radibutton-states", "key": "5d3a4741a335079aa6c662907e3e4762ed2ba376",
                         "variantAxes": {"Selected": ["False", "True"], "State": ["Default", "Pressed", "disabled"], "Checkmark": ["False", "True"]}}],
        },
        "code": {"component": "Radio", "implemented": True,
                 "props": {"selected": "Selected", "disabled": "State=disabled", "checkmark": "Checkmark=True (синий круг с галкой)", "label": "Text=True"},
                 "group": "RadioGroup { options, value, onChange, checkmark }"},
    },
    {
        "id": "steppe-toggle", "name": "Toggle",
        "figma": {
            "componentSetKey": "36b6c221224a1a5b1b8daa18be6448801e08aa77", "setName": "Toggle", "masterUrl": fig("3487:29700"),
            "variantAxes": {"State": ["Default", "Pressed", "Disabled", "Pressed/Animation/Frame 1", "Pressed/Animation/Frame 2"], "Selected": ["false", "True"]},
        },
        "code": {"component": "Toggle", "implemented": True, "props": {"selected": "Selected", "disabled": "State=Disabled", "onChange": "(v) => void"}},
        "notes": ["Pressed и кадры анимации — реальное нажатие/переход, не пропсы."],
    },
    {
        "id": "steppe-input", "name": "Input",
        "figma": {
            "componentSetKey": "10684ded3f0471b1b61a913d0e73c420a11641d8", "setName": "Input", "masterUrl": fig("3466:17329"), "publishedVariants": 34,
            "variantAxes": {"Type": ["One line  input", "Text area", "2 in 1"],
                            "State": ["Default", "Focused", "Disabled", "Error", "Focused left", "Focused right"],
                            "Filled": ["False", "True"], "Left icon": ["true", "False"]},
            "properties": {"Label text": T, "Required": B, "Placeholder text": T, "Input text": T, "Supporting text": B, "Supporting text value": T,
                           "Error text value": T, "Top counter": B, "Bottom counter": B, "Counter value": T, "Icon": I,
                           "Top content": B, "Bottom content": B},
        },
        "code": {"component": "Input", "implemented": True,
                 "props": {"type": "Type → line (One line) | textarea (Text area)", "label": "Label text (Top content)", "required": "Required (*)",
                           "placeholder": "Placeholder text", "value/defaultValue": "Input text (Filled=True)", "supportingText": "Supporting text value",
                           "error": "State=Error + Error text value", "disabled": "State=Disabled", "leftIcon": "Left icon=true + Icon",
                           "counter/counterPosition": "Counter value + Top/Bottom counter"},
                 "twoInOne": "Type=2 in 1 → InputRange { label, from: {value|defaultValue|placeholder}, to: {…}, error, disabled }"},
        "notes": ["Focused/Focused left/right и Filled — реальное состояние поля. При фокусе и непустом значении справа Reset button."],
    },
    {
        "id": "steppe-reset-button", "name": "Reset button",
        "figma": {"componentSetKey": "dda1d28b6590887be006adbd07675e55a8c08dc2", "setName": "Reset button", "masterUrl": fig("3467:38108"),
                  "variantAxes": {"State": ["Normal", "Pressed", "Disabled"]}},
        "code": {"component": "ResetButton", "implemented": True, "props": {"disabled": "State=Disabled", "onClick": "очистка"}},
    },
    {
        "id": "steppe-round-button", "name": "Round button",
        "figma": {"componentSetKey": "0df95751bb3d939ab3dc057141a2f1873b1ab36a", "setName": "Round button", "masterUrl": fig("4933:11155"),
                  "variantAxes": {"State": ["Default", "Pressed"], "Color": ["Black", "White"]}},
        "code": {"component": "RoundButton", "implemented": True, "props": {"color": "Color → black|white", "icon": "иконка Tanba (по умолчанию like-fill)"}},
    },
    {
        "id": "steppe-button-container", "name": "Button container",
        "figma": {"componentSetKey": "836147099ecffe15fc4904fdfd85aa20e0070f2a", "setName": "Button container", "masterUrl": fig("7445:5004"),
                  "variantAxes": {"Layout": ["Vertical", "Horizontal"], "Number of button": ["1", "2"]}},
        "code": {"component": "ButtonContainer", "implemented": True,
                 "props": {"layout": "Layout → vertical|horizontal", "primary": "текст 1-й кнопки (Blue Primary L)", "secondary": "текст 2-й (Blue Secondary L) → Number of button=2", "children": "свои кнопки"}},
    },
]

# ── v0.14.0: обратная связь ──
components += [
    {"id": "steppe-badge", "name": "Badge",
     "figma": {"componentSetKey": "c51923b780f06552d58cc7ce7b514866a3898313", "setName": "Badge", "masterUrl": fig("1190:3453"),
               "variantAxes": {"Color": ["White", "Red"], "Size": ["3xs", "2xs"], "Stroke": ["False", "True"]}, "properties": {"Text": T}},
     "code": {"component": "Badge", "implemented": True,
              "props": {"text": "Text (только 2xs)", "color": "Color → red|white", "size": "Size → 3xs (точка 8) | 2xs (16)", "stroke": "Stroke"}}},
    {"id": "steppe-banner", "name": "Banner",
     "figma": {"componentSetKey": "d4f2df4ae9cae363679517f7f33a9ccd6ddbcfcc", "setName": "Banner", "masterUrl": fig("8064:3787"),
               "variantAxes": {"Type": ["Info", "Success", "Error", "Warning", "Neutral"], "Content": ["Do it yourself", "Text"]},
               "properties": {"Icon": B, "Title": B, "Description": B, "Close button": B, "Buttons": B, "Custom content": I},
               "nestedParts": [{"name": ".buttons", "key": "21ce1bf40d4c40e79a6dd0094b6d0d33d77862be", "variantAxes": {"Type": ["Link", "Two", "One"]}}]},
     "code": {"component": "Banner", "implemented": True,
              "props": {"type": "Type → info|success|error|warning|neutral", "title": "Title", "description": "Description",
                        "icon": "Icon (false — скрыть; строка — своя иконка)", "onClose": "Close button",
                        "link": ".buttons Type=Link", "primary/secondary": ".buttons Type=One|Two (Button M Primary + Tertiary)",
                        "children": "Content=Do it yourself"}}},
    {"id": "steppe-toast", "name": "Toast",
     "figma": {"componentSetKey": "8980bda0a123c38139d51a10a14f092555d695d5", "setName": "Toast", "masterUrl": fig("4300:722"),
               "variantAxes": {"Type": ["Default", "Error", "Success", "Timer"], "Text": ["One line"]},
               "properties": {"Action": B, "Icon": B, "Subtitle": B}},
     "code": {"component": "Toast", "implemented": True,
              "props": {"type": "Type → default|error|success|timer", "text": "Headline", "subtitle": "Subtitle", "icon": "иконка Default (false — без)",
                        "seconds": "число в .Timer", "action": "Action"}}},
    {"id": "steppe-tooltip", "name": "Tooltip",
     "figma": {"componentSetKey": "e24d977ec0572dc784db6721b7d75a8f63b5c6dd", "setName": "Tooltip", "masterUrl": fig("3492:33285"),
               "variantAxes": {"Type": ["Only text", "Text+header"],
                               "Tooltip position": ["Top left", "Top center", "Top right", "Center left", "Center right", "Bottom left", "Bottom center", "Bottom right"],
                               "Color": ["Blue", "Black", "White"]}, "properties": {"Close": B}},
     "code": {"component": "Tooltip", "implemented": True,
              "props": {"text": "описание", "title": "Type=Text+header", "color": "Color → blue|black|white",
                        "position": "Tooltip position → top-left … bottom-right (где хвостик)", "onClose": "Close"}}},
    {"id": "steppe-dialog", "name": "Dialog",
     "figma": {"componentKey": "bb4f5c75833be31e83e2892f6bf99fb763cb21ba", "setName": "Dialog", "masterUrl": fig("777:70"),
               "variantAxes": {"Buttons": ["2 Side by side", "2 Stacked", "1"]}, "properties": {"Show headline": B, "Headline": T, "Description": T}},
     "code": {"component": "Dialog", "implemented": True,
              "props": {"headline": "Headline (Show headline)", "description": "Description", "buttons": "тексты кнопок (1 или 2)",
                        "stacked": "Buttons=2 Stacked", "backdrop": "с затемнением (Backdrop)"}},
     "notes": ["Backdrop (206:4940) — компонент Backdrop / проп backdrop."]},
    {"id": "steppe-loading", "name": "Loading",
     "figma": {"componentSetKey": "56defc91a8d134b22b84f6de21d9aa93e07002e2", "setName": "Loading", "masterUrl": fig("3377:24187"),
               "variantAxes": {"Size": ["2XS", "XS", "S", "M"]}},
     "code": {"component": "Loading", "implemented": True, "props": {"size": "Size → 2xs 16 | xs 24 | s 32 | m 44", "color": "по умолчанию accent"}}},
    {"id": "steppe-skeleton", "name": "Skeleton",
     "figma": {"componentKey": "02a1bfd7745fb841e3ea5793edee8dc9e50d5332", "setName": "Skeleton", "masterUrl": fig("3377:24196")},
     "code": {"component": "Skeleton", "implemented": True, "props": {"width/height/radius": "размер плашки"}}},
]

# ── v0.15.0: навигация и контейнеры ──
components += [
    {"id": "steppe-tab", "name": "Tab",
     "figma": {"componentSetKey": "10eb9b0afe58b17a1a523c5e3eb4823707788aab", "setName": "Tab", "masterUrl": fig("4308:1074"),
               "variantAxes": {"Selected": ["True", "False"], "State": ["Default", "Hover", "Pressed"]}, "properties": {"Icon": B, "Counter": B}},
     "code": {"component": "Tab", "implemented": True,
              "props": {"label": "текст", "selected": "Selected", "icon": "Icon (16)", "counter": "Counter (Badge 2xs)"},
              "group": "TabGroup { tabs, value, onChange } — ряд табов со скроллом"},
     "notes": ["Не путать с вкладками Bottom app bar. State — реальное состояние."]},
    {"id": "steppe-segmented-control", "name": "Segmented control",
     "figma": {"componentSetKey": "0a897dae450f305c8e14bc511241704bacf9d042", "setName": "Radio segmented control", "masterUrl": fig("3482:38825"),
               "variantAxes": {"Segments": ["2", "3", "4", "5"], "Counter": ["True", "False"], "Type": ["Depricated", "Actual"],
                               "Selected segment": ["Default", "1", "2", "3", "4", "5"]}},
     "code": {"component": "SegmentedControl", "implemented": True,
              "props": {"segments": "подписи (или {label, counter})", "value": "Selected segment", "onChange": "(label) => void"}},
     "notes": ["Type=Depricated не воспроизводим — рисуем Actual и предупреждаем в отчёте."]},
    {"id": "steppe-horizontal-steps", "name": "Horisontal steps",
     "figma": {"componentSetKey": "98e92abb473e787bbbb52dcb77897af95ae6f363", "setName": "Horisontal steps", "masterUrl": fig("3482:46120"),
               "variantAxes": {"Number of steps": [str(i) for i in range(3, 13)]}},
     "code": {"component": "HorizontalSteps", "implemented": True, "props": {"total": "Number of steps", "current": "сколько .Step On=True"}}},
    {"id": "steppe-vertical-step", "name": "Vertical step",
     "figma": {"componentSetKey": "466692c428c526c8d3316ece7eb21cc81d96be45", "setName": "Vertical step", "masterUrl": fig("3482:46224"),
               "variantAxes": {"Type": ["Processing", "Active", "Error", "Disabled", "Done"], "Last step": ["False", "True"]},
               "properties": {"Action": B, "Subtitle": B},
               "related": [{"name": "Vertical step group", "key": "6cc1025b713f0ea6162eb0f73d6777bf8d79c4e5"}]},
     "code": {"component": "VerticalStep", "implemented": True,
              "props": {"type": "Type → processing|active|error|disabled|done", "title": "Headline", "subtitle": "Subtitle",
                        "action": "Action (Button S)", "last": "Last step"},
              "group": "VerticalSteps { steps[] } — Vertical step group"}},
    {"id": "steppe-bottom-sheet", "name": "Bottom sheet",
     "figma": {"componentSetKey": "b1fc5e6f61d2cdae1aff0e5c155f13c71b984eeb", "setName": "Bottom sheet", "masterUrl": fig("3374:21048"),
               "variantAxes": {"Type": ["Text", "Table cell", "Textarea", "Do it yourself"], "Show button": ["False", "True"]},
               "properties": {"Drag handle": B, "Hide scroll": B},
               "nestedParts": [{"name": "Header", "key": "26be72d49311c4f61659d4a2457db84ec9ad4da9",
                                "variantAxes": {"Headline": ["Two lines", "One line"], "Right": ["None", "Reset", "Close"], "Left": ["Icon", "Back", "None"]}},
                               {"name": "Table cell group", "key": "b8e143f3ac1779086cdb9c4dcadfa52e4a256c1a"},
                               {"name": ".Button set", "key": "459799efa45aeda97222ce6efe893c96f4493ac3"}],
               "related": [{"name": "Bottomsheet-wrapper", "key": "97a1e19f28ee07ea127a41cbfc1fd7cdbc6d66df"}]},
     "code": {"component": "BottomSheet", "implemented": True,
              "props": {"title/left/right/twoLines": "Header (left: {icon} | 'back'; right: 'reset' | 'close')", "text": "Type=Text",
                        "children": "Table cell / Textarea / Do it yourself", "primary/secondary/secondaryPriority": ".Button set",
                        "dragHandle": "Drag handle", "overlay": "Bottomsheet-wrapper (Backdrop + прижать к низу)"},
              "parts": "BottomSheetHeader — отдельно, если нужен только Header"}},
    {"id": "steppe-image", "name": "Image",
     "figma": {"componentSetKey": "3c7419b79a324c58fd6099bb215a44af28bd92b0", "setName": "Image", "masterUrl": fig("113:2723"),
               "variantAxes": {"Size": ["32px", "40px"], "Shape": ["Rounded", "Square", "Rounded square"]}},
     "code": {"component": "Image", "implemented": True, "props": {"src": "картинка", "size": "32|40", "shape": "rounded|square|rounded-square"}}},
    {"id": "steppe-project-logo", "name": "Project logo",
     "figma": {"componentSetKey": "9b5900ff921c758bc38079b8bab4f8f7283b1d54", "setName": "Project logo", "masterUrl": fig("244:210"),
               "variantAxes": {"Project": ["Kolesa.kz", "Krisha.kz", "Avtoelon.uz", "Kolesa Group"], "Size": ["Default >24pt", "Small <24 pt"],
                               "Background": ["Light", "Blue", "Dark", "Yellow"]}},
     "code": {"component": "ProjectLogo", "implemented": True,
              "props": {"project": "kolesa|krisha|avtoelon|kolesa-group", "size": "default (24) | small (16)", "background": "light|blue|dark|yellow"}},
     "notes": ["SVG логотипов выгружены из Figma (ProjectLogo/logos.ts). NavigationBar logo=… использует их же."]},
    {"id": "steppe-backdrop", "name": "Backdrop",
     "figma": {"componentKey": "0753061e057933040d9850ed3ba4ddfc9845e52e", "setName": "Backdrop", "masterUrl": fig("206:4940")},
     "code": {"component": "Backdrop", "implemented": True, "props": {"children": "содержимое по центру (Dialog)"}}},
]

not_in_kit = [
    {"name": "Keyboard", "key": "37bd9a987d4993ec99716816b46bb3fda29a8809", "note": "системная клавиатура — в прототипе не рисуем"},
]

manifest = {
    "$schema_version": 1,
    "library": "steppe",
    "generatedAt": "2026-12-03",
    "status": "легаси-ДС: прод ещё на ней. Когда уйдёт — удалить этот файл, scripts/build_steppe_manifest.py и kit/src/steppe/",
    "sources": {
        "components": fig("6927:865"),
        "tokens": "https://www.figma.com/design/4TeNgRmixJmZKTBQastRPv",
        "icons": "https://www.figma.com/design/RawutDWynVbkVbGtGWNOhc (Tanba icons)",
        "templates": "https://www.figma.com/design/y6jS12lk7TKj4gNIn0HyFx (🏛 Templates 2.0 — продуктовые шаблоны на Steppe)",
    },
    "matching": {
        "rule": "То же правило, что в components.json: key набора (или компонента) → componentSetKey/componentKey → related[].key → nestedParts[].key.",
        "deprecated": "Ключ в deprecated[] (или имя с deprecated/depricated, страница _deprecated, иконки «(Deprecated)…» в Tanba) → не воспроизводим. Рисуем replacedBy и предупреждаем дизайнера в отчёте.",
        "asIs": "Нашёлся здесь → рисуем Steppe-компонентом из kit/src/steppe как есть. НЕ заменяем новой ДС: прод ещё на Steppe, прототип должен выглядеть как прод.",
    },
    "kit": {
        "path": "kit/src/steppe/<Component>/",
        "import": "import * as Steppe from './steppe'  →  <Steppe.Button … />  (пространство имён, чтобы не путать с новой ДС)",
        "tokens": "kit/src/steppe/tokens.css (префикс --st-, шрифт Roboto): цвета; 24 текстовых стиля --st-type-<стиль>-<semibold|regular> и классы .st-text-<стиль>-<semibold|regular> (стили: h1, h2, h3, subtitle, headline, body-1, body-1-lh22, body-2, body-2-lh22, caption, caption-lh18, caption-2); 32 тени --st-shadow-<black|blue|yellow|red|orange|green>-<blur>-<прозрачность%> (effect style «Blue/10px - 30%» → --st-shadow-blue-10-30)",
        "icons": "Steppe.Icon — все 528 актуальных иконок Tanba (kit/src/steppe/tanbaIcons.ts, выгружены SVG из Figma). Имя = имя иконки без группы, в нижнем регистре, '=' → '-', кириллическая «с» → латинская (Action/like-fill → like-fill, Transport/moto=fill → moto-fill). Многоцветные (tanbaMulti) хранят свои цвета. Deprecated-иконки не включены",
        "showcase": "npm run dev → /#kit-steppe",
    },
    "components": components,
    "knownNotInKit": not_in_kit,
    "deprecated": [
        {"name": "(depricated)Chips", "key": "dd3839f6e73cff92bec598be9e20c552612f6a3a", "replacedBy": "steppe-chips",
         "where": fig("4293:477"), "note": "в кит не переносим; в прототипе — актуальный Chips + предупреждение в отчёте"},
    ],
}

OUT.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print(f"wrote {OUT} ({len(components)} components)")
