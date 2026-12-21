#!/usr/bin/env python3
"""Генератор manifest/steppe-web.json — манифест веб-библиотеки легаси-ДС Steppe.

Источник: «Steppe UI – Web – desktop library» (8ANm3pItKSJznoj71tYHOD), снято 21.12.2026.
Веб-библиотека — та же Steppe, что Android (те же компоненты, токены, иконки Tanba), но:
шрифт Open Sans, состояния Hover/Focus, Button Size=2xl, Chips Size M/S и несколько
компонентов, которых в Android нет (Select, Dropdown, Search).
Ключи у веба свои, поэтому отдельный манифест; кит общий — kit/src/steppe/ + веб-тема web.css.
Steppe уйдёт — удалить этот файл вместе с build_steppe_manifest.py, manifest/steppe*.json и kit/src/steppe/.
Правим здесь, затем: python3 scripts/build_steppe_web_manifest.py
"""
import json
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "manifest/steppe-web.json"
LIB = "8ANm3pItKSJznoj71tYHOD"


def fig(node=None):
    url = f"https://www.figma.com/design/{LIB}"
    return url + (f"?node-id={node.replace(':', '-')}" if node else "")


T, B, I = "TEXT", "BOOLEAN", "INSTANCE_SWAP"
HOVER = "Hover и Focus — реальное наведение и фокус (веб-тема, kit/src/steppe/web.css), не пропсы."
SAME = "Пропсы — как у Android-компонента в steppe.json (тот же компонент кита)."


def comp(cid, name, key, node, axes=None, props=None, *, single=False, set_name=None, code=None,
         nested=None, related=None, notes=None, variants=None, android=None):
    figma = {("componentKey" if single else "componentSetKey"): key, "setName": set_name or name,
             "masterUrl": fig(node)}
    if variants:
        figma["publishedVariants"] = variants
    if axes:
        figma["variantAxes"] = axes
    if props:
        figma["properties"] = props
    if nested:
        figma["nestedParts"] = nested
    if related:
        figma["related"] = related
    out = {"id": f"steppe-web-{cid}", "name": name, "figma": figma, "code": code}
    if android:
        out["android"] = android
    if notes:
        out["notes"] = notes
    return out


def kit(component, props=None, **extra):
    c = {"component": component, "implemented": True}
    if props:
        c["props"] = props
    c.update(extra)
    return c


def not_kit(note):
    return {"component": None, "implemented": False, "howTo": note}


BY_MASTER = ("В ките нет: сверстай по мастеру (masterUrl) в стиле Steppe — токены --st-*, веб-тема, иконки Tanba; "
             "положи в src/steppe/ прототипа и отметь в отчёте как кандидат в кит.")

components = [
    comp("button", "Button", "fe77f0d27d01f31f98d035ee62a818a5fc55ed83", "26:36", variants=583,
         axes={"Size": ["2xl", "L", "M", "S"], "State": ["Default", "Pressed", "Disabled", "Loading", "Hover", "Focus"],
               "Color": ["Blue", "Yellow", "Green", "Red Kaspi", "White"],
               "Priority": ["Primary", "Secondary", "Tertiary", "Secondary-outline"],
               "Content": ["Text", "Text 2 lines", "Text+icon", "Icon"]},
         props={"Icon Left": I},
         code=kit("Button", {"size": "Size → 2xl|l|m|s (56/44/36/28); 2xl = xl Android", "icon": "Icon Left",
                             "остальное": "как steppe-button"}),
         related=[{"name": "Button container", "key": "dd25889b2306df0ea552de89ea2800a74b2c4fbe",
                   "variantAxes": {"Layout": ["Vertical", "Horizontal"], "Number of button": ["2", "1"]}, "kitComponent": "ButtonContainer"},
                  {"name": "Round button", "key": "a22b921e8dd7d6cdfcf131b26d47f5ef07f22dee",
                   "variantAxes": {"State": ["Default", "Pressed", "Hover"], "Color": ["Black", "White"]}, "kitComponent": "RoundButton"}],
         android="steppe-button",
         notes=[HOVER, "Focus в мастере — цвета Hover + Focus layer (кольцо accent/container-default); в ките box-shadow 2 px белым + 2 px кольцом.",
                "Этот ключ в Templates 2.0 встречался на пейволах как «неизвестная библиотека» — это веб-Steppe."]),
    comp("badge", "Badge", "10b2207df6b43db21439ddbb2e03ecd6dc8c24db", "100:7043",
         axes={"Color": ["Red", "White"], "Size": ["3xs", "2xs"], "Stroke": ["True", "False"]}, props={"Text": T},
         code=kit("Badge", note=SAME), android="steppe-badge"),
    comp("banner", "Banner", "273ec250524e6f6278fd595962883184dc29a2e3", "7902:10163",
         axes={"Type": ["Info", "Success", "Error", "Warning", "Neutral"], "Content": ["Do it yourself", "Text"]},
         props={"Icon": B, "Title": B, "Close button": B, "Buttons": B, "Custom content": I, "Description": B},
         nested=[{"name": ".buttons", "key": "a3a176f69d9ea84e7a93c5022c110387619cfff8", "variantAxes": {"Type": ["Link", "Two", "One"]}}],
         code=kit("Banner", note=SAME + " Type=Neutral и Content=Do it yourself сверяй с макетом: в Android их не было."),
         android="steppe-banner"),
    comp("bottom-app-bar", "Bottom app bar", "8db92858e7eeff7000e8de7f8742aaa556351597", "199:1154",
         axes={"Product": ["Kolesa.kz", "Avtoelon", "Krisha.kz"], "Selected": ["Main page", "Favorites", "Messages", "Profile"]},
         nested=[{"name": "Tab base", "key": "f490a29b5f87d256be8248e2211bfab161024c25"},
                 {"name": ".add tab", "key": "ed1eec525104609195c7972223f294c1ee904abd"}],
         code=kit("BottomAppBar", note=SAME), android="steppe-bottom-app-bar",
         notes=["Мобильный веб: нижнее меню как в приложении."]),
    comp("bottom-sheet", "Bottom sheet", "61b50e4a6151c11fa00f92510d6cfc79a108d64f", "182:2851",
         axes={"Type": ["Text", "Table cell", "Textarea", "Do it yourself"], "Show button": ["True", "False"]},
         props={"Hide scroll": B, "Drag handle": B},
         nested=[{"name": "Header", "key": "bd6418ef8d5905abb9d58d5005e8f2ecbc200780", "kitComponent": "BottomSheetHeader",
                  "variantAxes": {"Headline": ["Two lines", "One line"], "Right": ["None", "Reset", "Close"], "Left": ["Icon", "Back", "None"]}},
                 {"name": ".Button set", "key": "7700fa2ede2a5e740cbd1d88c6deafff9c760c24"},
                 {"name": "Table cell group", "key": "b999722c19339686d79d8c584ce2f3043d3ac5be"}],
         related=[{"name": "Bottomsheet-wrapper", "key": "2505c200a39887b5ac614828bfb8b885668e76c3", "note": "проп overlay"}],
         code=kit("BottomSheet", note=SAME), android="steppe-bottom-sheet"),
    comp("checkbox", "Checkbox", "cc373ab7a59e8a6bc88965b16d1f87a17fe3f7f2", "51:1422", set_name=".Checkbox",
         axes={"State": ["Default", "Disabled", "Hover", "Focus"], "Type": ["Indeterminate", "Off", "On"]},
         related=[{"name": "TextCheckbox", "key": "ab38d20e7ac864e2406e29893fbf7ec9c3b6a313",
                   "variantAxes": {"State": ["Default", "Disabled", "Hover", "Focus"], "Type": ["On", "Off", "Indeterminate"], "Text size": ["M", "S"]},
                   "note": "Checkbox с label"}],
         nested=[{"name": ".Checkbox base", "key": "386cf21d3e252d1ce4eb1626c99bdb8272eee125"}],
         code=kit("Checkbox", note=SAME), android="steppe-checkbox", notes=[HOVER]),
    comp("chips", "Chips", "efca78986fa6fc7f1cdc4f25c3ece4c580469f55", "1414:12651", variants=72,
         axes={"State": ["Default", "Hover", "Focus", "Pressed", "Disabled"], "Selected": ["False", "True"],
               "Show left icon": ["False", "True"], "Show right icon": ["False", "True"], "Size": ["M", "S"]},
         props={"Left icon": I, "Label text": T},
         code=kit("Chip", {"size": "Size → m (36) | s (32)", "disabled": "State=Disabled", "остальное": "как steppe-chips"},
                  group="Chips — ряд чипсов"),
         android="steppe-chips", notes=[HOVER]),
    comp("dialog", "Dialog", "65abf72953463c26359f8818af9566911e52763a", "1584:11719",
         axes={"Type": ["Default", "Do it yoursef"], "Platform": ["Desktop", "Mobile"]},
         props={"Action 2": B, "Show headline": B, "Headline": T, "Description": T},
         code=kit("Dialog", note=SAME + " Platform=Desktop — ширину и отступы бери из макета."), android="steppe-dialog"),
    comp("image", "Image", "26e496a90fcf55e960dc579686fb09c335223cfd", "113:2723",
         axes={"Size": ["32px", "40px"], "Shape": ["Rounded", "Square", "Rounded square"]},
         code=kit("Image", note=SAME), android="steppe-image"),
    comp("input", "Input", "9fdd91ec6e1a501c6ccf7c22a5bebb4f35323a1b", "155:2838",
         axes={"Type": ["One line  input", "Text area", "2 in 1"],
               "State": ["Default", "Hover", "Focused", "Disabled", "Error", "Focused left", "Focused right"],
               "Filled": ["False", "True"], "Left icon": ["true", "False"]},
         props={"Top counter": B, "Bottom counter": B, "Supporting text": B, "Counter value": T, "Supporting text value": T,
                "Icon": I, "Error text value": T, "Label text": T, "Placeholder text": T, "Input text": T,
                "Required": B, "Top content": B, "Bottom content": B},
         nested=[{"name": "Input/Cursor/Input", "key": "4ec57af3d7a0facbeb390e3b89c887f7c2495768"}],
         code=kit("Input", note=SAME + " Type=2 in 1 → InputRange, Left icon → leftIcon."),
         android="steppe-input", notes=[HOVER]),
    comp("search", "Search", "4a0322a1e53ffc4d237525a15cfddde9b479d4c8", "8743:1835",
         axes={"State": ["Default", "Hover", "Focus"], "Filled": ["True", "False"]}, props={"Dropdown": B},
         code=kit("SearchField", {"placeholder": "текст-подсказка", "defaultValue": "Filled=True",
                                  "recent": "string[] — Recent search (иконка clock)", "recommend": "string[] — Recommend search (иконка search)",
                                  "onSelect": "(value) => void — выбрали подсказку", "buttonText": "кнопка справа (Button L Primary)",
                                  "onSearch": "(value) => void — Enter или кнопка", "defaultOpen": "подсказки открыты сразу (статичный экран)"},
                  note="Строка поиска — SearchField; в веб-теме фон bg/surface/3 и наведение. Dropdown=True — пропсы recent / recommend: "
                       "подсказки появляются под полем при фокусе."),
         related=[{"name": "Search result", "key": "a2c053492bf9108fcd61fef69b903523742ac0a8", "note": "SearchField recent + recommend"},
                  {"name": "Recent search", "key": "14133cad14f41ed98ea7b3f26549a88fe0fadeb9", "note": "SearchField recent"},
                  {"name": "Recommend search", "key": "273e7e26a33a013551ba5471ce36ba566dbe6a0c", "note": "SearchField recommend"},
                  {"name": "Search/Recent search item", "key": "21f0abb1f62f5ae8a10d9250ccf354030b8784e1", "note": "строка recent"},
                  {"name": "Recommend search item", "key": "8148d32e19fa32c8372049b1c433bbacd1fc1d77", "note": "строка recommend"}],
         android="steppe-search-field", notes=["Страница в Figma помечена ✍️ — компонент ещё в работе."]),
    comp("select", "Select", "c2ab0daf67b038b8a3bbb185fee95c36a9bcfc25", "7131:12058", variants=60,
         axes={"Type": ["Single select", "Multiselect"], "State": ["Default", "Hover", "Focus", "Disabled", "Error", "Typing"],
               "Filled": ["False", "True"], "Searchable": ["True", "False"], "Dropdown position": ["Bottom", "Top"], "Compact": ["True", "False"]},
         props={"Required": B, "Label": B, "Supporting text": B},
         related=[{"name": "Dropdown", "key": "969649451e261e0624e8d215930854373f7674c5",
                   "variantAxes": {"Number of items": [str(i) for i in range(2, 11)], "Subtitle": ["False", "True"],
                                   "Multiselect": ["True", "False"], "State": ["Default", "Loading", "Empty"]}},
                  {"name": "Chips group", "key": "370823701b06b1d6e3a9b1437801afb31f9606a5", "note": "выбранные значения в мультиселекте"}],
         code=kit("Select", {"options": "string[] | {value, label, subtitle?}[]", "value / defaultValue": "string (Single) | string[] (Multiselect)",
                             "onChange": "(value) => void", "multiple": "Type=Multiselect", "searchable": "Searchable=True",
                             "compact": "Compact (мультиселект): true — через запятую, false — Chips group", "label": "Label",
                             "required": "Required", "placeholder": "текст-подсказка", "supportingText": "Supporting text",
                             "error": "текст ошибки → State=Error", "disabled": "State=Disabled", "position": "'bottom' | 'top' — Dropdown position",
                             "loading": "Dropdown State=Loading", "emptyText": "Dropdown State=Empty", "defaultOpen": "открыт сразу (статичный экран)"},
                  note="Hover, Focus, Typing и Filled — реальное состояние поля. Отдельный список без поля — Steppe.Dropdown "
                       "(options, selected, multiple, loading, emptyText, onSelect)."),
         notes=["Только в веб-библиотеке, в Android Steppe его нет."]),
    comp("label", "Label", "9aa05930fccf76c6aa68b638786720d405b096d6", "2762:1423",
         axes={"Size": ["2XS", "XS"], "Priority": ["Primary", "Secondary"],
               "Type": ["Neutral-accent", "Accent", "Success", "Error", "Warning", "Alt-accent", "Neutral"]},
         props={"Show icon": B, "Icon2": I}, code=kit("Label", note=SAME), android="steppe-label"),
    comp("loading", "Loading", "7c9600428ba2e98077accc499de141072369686f", "176:2536",
         axes={"Size": ["2XS", "XS", "S", "M"]}, code=kit("Loading", note=SAME), android="steppe-loading"),
    comp("skeleton", "Skeleton", "5ae7e6605385d7bc608b454494c698bd5c33457c", "176:2580", single=True,
         code=kit("Skeleton", note=SAME), android="steppe-skeleton"),
    comp("navigation-bar", "Navigation bar", "c7085d6b68f8d0a5ad631f1f0b24da2b8724cd25", "101:10381", variants=58,
         axes={"Type": ["Logo", "Text"], "Subtitle": ["False", "True"],
               "Right": ["None", "Filter", "Filter+sort", "Link", "Icons", "Settings (avtoelon)", "Search (avtoelon)"],
               "Page navigation": ["None", "Back", "Close", "Close on right"]},
         props={"Separator": B, "Title value": T, "Subtitle value": T, "Icon 1": B, "Icon 2": B, "icon 3": B,
                "Dropdown (avtoelon)": B, "Verified": B},
         nested=[{"name": "Product", "key": "2f2e190e00f3603eb8ee6fad5e5a560d840bbb82", "role": "логотип продукта"},
                 {"name": "Action Icon", "key": "bddc0f93a7f37537a34f4715fc08e74d8673937f"},
                 {"name": "Link", "key": "6479e3064d9afa12b4ee883e18a826f488d4333f"},
                 {"name": "Settings Button", "key": "88dc3ab3f77cea04e90e49992b415c1237630fb2"},
                 {"name": "Search Button", "key": "7e8fe4ebf20efb2b0c53c46192befcada12b4a4e"}],
         code=kit("NavigationBar", note=SAME + " Мобильная шапка: statusBar — по макету (в вебе статус-бара обычно нет)."),
         android="steppe-navigation-bar", notes=["Варианты avtoelon (Settings/Search/Dropdown) не сделаны, как и в Android."]),
    comp("radio", "Radio button", "3cac7c1034f84a75dc8c1cead891f3935ba15134", "1975:19474", set_name="Radiobutton",
         axes={"Text": ["True", "False"]},
         nested=[{"name": "Radiobutton-variants", "key": "12e28c0ea6a0671f7695f29a7301af9eb492ad95",
                  "variantAxes": {"Selected": ["False", "True"], "State": ["Default", "Hover", "Focus", "Pressed", "disabled"], "Checkmark": ["False", "True"]},
                  "note": "в мастере у набора ошибки свойств (Figma не отдаёт оси) — оси сняты по именам вариантов"}],
         code=kit("Radio", note=SAME + " RadioGroup — группа."), android="steppe-radio", notes=[HOVER]),
    comp("reset-button", "Reset button", "d873f31a26511612a65ee826e088f7a28b577535", "113:3128",
         axes={"State": ["Normal", "Disabled", "Pressed"]}, code=kit("ResetButton", note=SAME), android="steppe-reset-button"),
    comp("segmented-control", "Segmented control", "8b63a328900133d071b6b9cfdd2912b026f07d2b", "91:2189", set_name="Radio segmented control",
         axes={"Segments": ["5", "2", "3", "4"], "Counter": ["True", "False"], "Type": ["Depricated", "Actual"],
               "Selected segment": ["Default", "1", "2", "3", "4", "5"]},
         nested=[{"name": ".Radio segment", "key": "b1f1c18dd44a9878dd5d08520068a724c4a1d5bb"},
                 {"name": ".page segment", "key": "26e82fe7dab7ab7dc53972a312c86851f0d6c129"}],
         code=kit("SegmentedControl", note=SAME), android="steppe-segmented-control",
         notes=["Type=Depricated не воспроизводим — рисуем Actual и предупреждаем в отчёте."]),
    comp("horizontal-steps", "Horisontal steps", "1a3cbb5c31c21fc70bdee4c8bc54f1a91119f348", "260:5160",
         axes={"Number of steps": [str(i) for i in range(3, 13)]},
         nested=[{"name": ".Step", "key": "72919eda06a930bd7e01555d77832fcbcb086253"}],
         code=kit("HorizontalSteps", note=SAME), android="steppe-horizontal-steps"),
    comp("vertical-step", "Vertical step", "7fa46195e82f72ab8041bf978a779bf51a2c0c59", "2479:2796",
         axes={"Type": ["Processing", "Active", "Error", "Disabled", "Done"], "Last step": ["False", "True"]},
         props={"Action": B, "Subtitle": B},
         nested=[{"name": ".status", "key": "e9df939244f8463863054b61ad3c72abfa358075"},
                 {"name": ".Action", "key": "b52a5ddb9f1832af01dbb7169983e74df972d674"},
                 {"name": "Connector", "key": "2c43e8b8883012a39335545735d1c4140bfeba31"}],
         related=[{"name": "Vertical step group", "key": "089ed3fb26118b128f86e7ac80de42e499229509", "kitComponent": "VerticalSteps"}],
         code=kit("VerticalStep", note=SAME), android="steppe-vertical-step"),
    comp("status-bar", "Status bar", "2f199bba813e1093d9973d5a6ec8105b39062bae", "101:7114",
         axes={"Mode": ["Dark", "Light"]}, code=kit("StatusBar", note=SAME), android="steppe-status-bar"),
    comp("project-logo", "Project logo", "1d2083c1469f18b855292fb849693adbbb854d67", "244:210",
         axes={"Project": ["Kolesa.kz", "Krisha.kz", "Avtoelon.uz", "Kolesa Group"], "Size": ["Default >24pt", "Small <24 pt"],
               "Background": ["Light", "Blue", "Dark", "Yellow"]},
         code=kit("ProjectLogo", note=SAME), android="steppe-project-logo"),
    comp("backdrop", "Backdrop", "9c48fdeb2d0ce5063e78a3c35c0bb93bc7859dc9", "206:4940", single=True,
         code=kit("Backdrop", note=SAME), android="steppe-backdrop"),
    comp("tab", "Tab", "0e5999a10de4b2789c4e70be5472b372a962bf8c", "3871:3720",
         axes={"Selected": ["True", "False"], "State": ["Default", "Hover", "Focus", "Pressed"]}, props={"Icon": B, "Counter": B},
         related=[{"name": "Tabs group", "key": "6e7ae2df3fdee3bd88128edd4a1577663eb0bde8", "kitComponent": "TabGroup"}],
         code=kit("Tab", note=SAME, group="TabGroup — Tabs group"), android="steppe-tab", notes=[HOVER]),
    comp("table-cell", "Table cell", "1c3e1d0b7bff4128823a5e7dab95bfd615fd65d4", "1014:9147", variants=195,
         axes={"Size": ["S", "L"], "Left": ["None", "Icon", "Small image", "Big image"],
               "Text": ["Only title", "Title + subtitle", "Title + top subtitle"],
               "Right": ["None", "Arrow", "Text", "Action", "Primary action", "Check", "Check+text", "Reset", "Error",
                         "Checkbox", "Radio button", "Toggle", "Badge+arrow"]},
         props={"Top separator": B, "Bottom separator": B},
         nested=[{"name": ".Text", "key": "148402d7dbf624777ac046892ce81ff9ac41d387"},
                 {"name": ".Image", "key": "e01846c3ded1aa18af5f7492b248107836c85230"},
                 {"name": ".Left", "key": "ab4ae47c0e6a1c87d2036ea58837b4521f07d603"},
                 {"name": ".Right", "key": "f3722e5fd280f754111220b80ca0511596cac4cc"},
                 {"name": "State layer", "key": "b5fe537832f2cfbecfb00c8df19075fd8bf0875b",
                  "variantAxes": {"State": ["Default", "Hover", "Pressed", "Checked"]}}],
         code=kit("TableCell", note=SAME), android="steppe-table-cell",
         notes=["State layer Hover в ките не сделан — при наведении ячейка не подсвечивается."]),
    comp("toggle", "Toggle", "d0d81449ab996ae2d848910bda96be2b65bcea57", "62:1671",
         axes={"State": ["Default", "Hover", "Focus", "Pressed", "Pressed/Animation/Frame 1", "Pressed/Animation/Frame 2", "Disabled"],
               "Selected": ["True", "false"]},
         code=kit("Toggle", note=SAME), android="steppe-toggle", notes=[HOVER]),
    comp("toast", "Toast", "36e4758285bd67e35b10f9a2d4730deb53b91349", "3864:1116",
         axes={"Type": ["Default", "Error", "Success", "Timer"]}, props={"Action": B, "Close": B, "Icon": B, "Subtitle": B},
         nested=[{"name": ".Timer", "key": "9f57bdd2f1902f491b07916ace73361e9f86aeda"}],
         code=kit("Toast", note=SAME), android="steppe-toast"),
    comp("tooltip", "Tooltip", "c31adfe8e5426f7d7f363e1201202f29bb1dc9ec", "733:433", variants=96,
         axes={"Type": ["Only text", "Text+header"],
               "Tooltip position": ["Top left", "Top center", "Top right", "Center left", "Center right", "Bottom left", "Bottom center", "Bottom right"],
               "Color": ["Blue", "Black", "White"], "Size": ["L", "XL"]},
         props={"Close": B},
         code=kit("Tooltip", note=SAME + " Size L/XL и Color сверяй с макетом: в Android этих осей могло не быть."), android="steppe-tooltip"),
]

not_in_kit = [
    {"name": "Keyboard", "key": "68d6f1bcc0cd531f6ea20bfc011bd04b403613b3", "note": "системная клавиатура — в прототипе не рисуем"},
    {"name": "Focus layer", "key": "6f96b3cdb7ae2fe91ee5536db8fe3a2d04c8c65d", "note": "служебный слой фокуса — в ките это кольцо :focus-visible"},
    {"name": ".Swap frame", "key": "f21d08e2470e6fb71c03f9b7f6a7cd50f746b805", "note": "служебный слот — содержимое по макету"},
    {"name": "Select (старый)", "key": "06123c7d8d698660d1a42137200651555cf0225a", "note": "старая версия Select на той же странице — бери Steppe.Select (новый Select)"},
    {"name": "Dropdown (старый)", "key": "a2de9715b8ecc3787a95f412bd4483ff54d1c57f", "note": "к старому Select"},
    {"name": "Dropdown items", "key": "a97ae7dba424a790179f74a439ef4ed877aaafaf", "note": "к старому Select"},
    {"name": "Chips group (старый)", "key": "c1e1373a0efb68ba31ceaab0c40cf9eaffd94bcd", "note": "к старому Select"},
]

deprecated = [
    {"name": "(depricated) Chips", "key": "f21c4fa1bf96620420428d11bd652787f18d7a0f", "replacedBy": "steppe-web-chips",
     "where": fig("3839:8691"), "note": "в прототипе — актуальный Chip + предупреждение в отчёте"},
    {"name": "Toast (depricated)", "key": "61b8b3eb46268520324ac9a77318c72962b3de4d", "replacedBy": "steppe-web-toast",
     "where": fig("98:3428"), "note": "в прототипе — актуальный Toast + предупреждение в отчёте"},
]

manifest = {
    "$schema_version": 1,
    "library": "steppe-web",
    "generatedAt": "2026-12-21",
    "status": ("легаси-ДС Steppe, веб-библиотека. Удаляется вместе со Steppe: этот файл, scripts/build_steppe_web_manifest.py, "
               "manifest/steppe.json, scripts/build_steppe_manifest.py и kit/src/steppe/."),
    "sources": {
        "components": fig("6963:5879"),
        "android": "manifest/steppe.json (Steppe UI – Android library): те же компоненты, другие ключи",
        "tokens": "https://www.figma.com/design/4TeNgRmixJmZKTBQastRPv (Steppe tokens — те же, что у Android)",
        "icons": "https://www.figma.com/design/RawutDWynVbkVbGtGWNOhc (Tanba icons)",
    },
    "matching": {
        "rule": "Как в steppe.json: key набора (или компонента) → componentSetKey/componentKey → related[].key → nestedParts[].key. Ключи веба свои, с Android не совпадают.",
        "deprecated": "Ключ в deprecated[] (или имя с deprecated/depricated) → не воспроизводим, рисуем replacedBy и предупреждаем в отчёте.",
        "asIs": "Нашёлся здесь → рисуем Steppe-компонентом из kit/src/steppe как есть, в веб-теме. Не заменяем новой ДС и не путаем с Android-вариантом: прототип должен выглядеть как веб-прод.",
        "notImplemented": "code.implemented = false → в ките нет, верстаем по мастеру (code.howTo).",
    },
    "web": {
        "differences": [
            "Шрифт Open Sans вместо Roboto; Semibold = Open Sans SemiBold (600), Regular = 400. Размеры и межстрочные те же 24 стиля.",
            "Состояния Hover и Focus у Button, Chips, Checkbox, Radio, Toggle, Tab, Input, Select, Search.",
            "Button: Size 2xl (56) вместо XL; свойство иконки — «Icon Left».",
            "Chips: Size M (36) и S (32), State Disabled.",
            "Только в вебе: Select (+ Dropdown, Chips group), Search (+ подсказки), Dialog Platform=Desktop.",
            "Те же 32 тени и цвета Steppe tokens; плюс hover-токены (accent/hover #106ac9, accent/container-hover #bbd8f9, "
            "alt-accent/hover #f9ce24, success/hover #17a623, brand-kaspi/hover #e43928, neutral/container-hover #eaecf1).",
        ],
        "theme": ("Весь прототип веб → <html lang=\"ru\" data-ds=\"steppe-web\"> в index.html (шрифт, hover-токены и фон страницы). "
                  "Только часть экрана → <Steppe.Web>…</Steppe.Web>. Без темы Steppe-компоненты рисуются как Android (Roboto)."),
        "showcase": "npm run dev → /#kit-steppe-web",
    },
    "kit": {
        "path": "kit/src/steppe/<Component>/ (общий с Android) + kit/src/steppe/web.css (веб-тема)",
        "import": "import * as Steppe from './steppe'  →  <Steppe.Button size=\"2xl\" … />",
        "icons": "Steppe.Icon — иконки Tanba, как в steppe.json",
    },
    "components": components,
    "knownNotInKit": not_in_kit,
    "deprecated": deprecated,
}

OUT.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print(f"wrote {OUT} ({len(components)} components)")
