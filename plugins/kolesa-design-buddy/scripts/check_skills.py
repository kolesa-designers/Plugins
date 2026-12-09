#!/usr/bin/env python3
"""Проверка, что каждый скилл плагина виден в «что ты умеешь?».

Скилл what-can-you-do собирает список возможностей из шапок skills/*/SKILL.md.
Чтобы новый скилл туда попал и был понятен дизайнеру, у него должны быть:
  - name, совпадающий с именем папки;
  - description по-русски с фразой «Используй, когда», хотя бы двумя
    примерами запросов в ёлочках «…» и названием плагина «Kolesa Design Buddy»
    (чтобы Claude не путал скилл с похожими командами других плагинов;
    дизайнеру называть плагин в просьбе не нужно);
  - абзац «Цель:» в теле;
  - строка о нём в README.md плагина (раздел «Что внутри»).

Запуск: python3 scripts/check_skills.py   (код 1, если что-то не так)
Его же запускает GitHub Actions на каждый PR.
"""
import pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
errors = []
readme = (ROOT / 'README.md').read_text(encoding='utf-8')

for skill in sorted((ROOT / 'skills').glob('*/SKILL.md')):
    folder = skill.parent.name
    text = skill.read_text(encoding='utf-8')
    m = re.match(r'^---\n(.*?)\n---\n(.*)$', text, re.S)
    if not m:
        errors.append(f'{folder}: нет шапки --- name/description ---')
        continue
    head, body = m.groups()
    name = re.search(r'^name:\s*(.+)$', head, re.M)
    desc = re.search(r'^description:\s*(.+)$', head, re.M)
    if not name or name.group(1).strip() != folder:
        errors.append(f'{folder}: name в шапке должен быть «{folder}»')
    if not desc:
        errors.append(f'{folder}: нет description')
    else:
        d = desc.group(1)
        if 'Используй, когда' not in d:
            errors.append(f'{folder}: в description нет «Используй, когда …»')
        if not d.startswith(('"', "'")) and (': ' in d or d.rstrip().endswith(':') or ' #' in d):
            errors.append(f'{folder}: в description есть «: » или « #» — YAML не прочитает шапку, скилл загрузится без описания; замени на « — » или возьми description в кавычки')
        if 'Kolesa Design Buddy' not in d:
            errors.append(f'{folder}: в description нет «Kolesa Design Buddy» — без него Claude может спутать скилл с похожей командой другого плагина')
        if len(re.findall(r'«[^»]+»', d)) < 2:
            errors.append(f'{folder}: в description меньше двух примеров запросов в «ёлочках»')
    if 'Цель' not in body:
        errors.append(f'{folder}: нет абзаца «Цель:» — по нему «что ты умеешь?» объясняет скилл')
    if f'skills/{folder}/' not in readme:
        errors.append(f'{folder}: не упомянут в README.md (раздел «Что внутри»: skills/{folder}/…)')

if errors:
    print('Скиллы не готовы для «что ты умеешь?»:')
    for e in errors:
        print(' -', e)
    sys.exit(1)
print('ok: все скиллы описаны для «что ты умеешь?»')
