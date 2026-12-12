#!/usr/bin/env python3
"""Собирает WHATSNEW.md плагина из CHANGELOG.md в корне репозитория.

В установленный плагин попадает только папка plugins/kolesa-design-buddy, поэтому
записи о его версиях копируются сюда: их читают скиллы what-can-you-do («Что нового?»)
и update-plugin. Руками WHATSNEW.md не правь.

Запуск:  python3 plugins/kolesa-design-buddy/scripts/build_whatsnew.py
         python3 plugins/kolesa-design-buddy/scripts/build_whatsnew.py --check
         (код 1, если WHATSNEW.md не совпадает с CHANGELOG.md или версией плагина)
"""
import json, pathlib, re, sys

PLUGIN = pathlib.Path(__file__).resolve().parent.parent
REPO = PLUGIN.parent.parent
TITLE = 'Kolesa Design Buddy'

changelog = (REPO / 'CHANGELOG.md').read_text(encoding='utf-8')
sections = re.findall(rf'^## {re.escape(TITLE)} (\S+) — (\S+)\n(.*?)(?=^## |\Z)', changelog, re.M | re.S)

out = [
    '# Что нового в Kolesa Design Buddy',
    '',
    'Собирается из CHANGELOG.md скриптом scripts/build_whatsnew.py — руками не правь.',
    '',
]
for version, date, body in sections:
    # «(PR #n)» нужен мейнтейнеру, дизайнеру в «Что нового?» он ни к чему.
    body = re.sub(r' \(PR #\d+(?:, #\d+)*\)', '', body)
    out += [f'## {version} — {date}', body.strip(), '']
text = '\n'.join(out).rstrip() + '\n'

target = PLUGIN / 'WHATSNEW.md'
if '--check' in sys.argv:
    errors = []
    current = target.read_text(encoding='utf-8') if target.exists() else ''
    if current != text:
        errors.append('WHATSNEW.md не совпадает с CHANGELOG.md: запусти scripts/build_whatsnew.py')
    version = json.loads((PLUGIN / '.claude-plugin' / 'plugin.json').read_text(encoding='utf-8'))['version']
    if not sections or sections[0][0] != version:
        errors.append(f'в CHANGELOG.md нет записи «## {TITLE} {version} — <дата>» сверху для версии {version} из plugin.json')
    for e in errors:
        print(' -', e)
    if errors:
        sys.exit(1)
    print('ok: WHATSNEW.md совпадает с CHANGELOG.md')
else:
    target.write_text(text, encoding='utf-8')
    print(f'WHATSNEW.md: {len(sections)} версий')
