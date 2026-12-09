#!/usr/bin/env python3
"""Применяет передачу формата KDB-HANDOFF 1 (файлы целиком) к рабочей копии репо.

Передачу готовит рабочий Claude без git (скилл prepare-handoff, режим «файлы»),
применяет личный Claude (скилл pull-handoff). Формат описан в
.claude/skills/prepare-handoff/SKILL.md.

Запуск из корня репозитория:
  python3 -I maintainers/handoff/apply_handoff.py <файл> --meta      # только шапка, JSON
  python3 -I maintainers/handoff/apply_handoff.py <файл> --dry-run   # что будет изменено
  python3 -I maintainers/handoff/apply_handoff.py <файл>             # записать файлы

Код выхода 1 — формат сломан или путь небезопасен; тогда ничего не записано.
"""
import json
import pathlib
import sys

MAGIC = 'KDB-HANDOFF 1'
FILE = '=== FILE: '
END_FILE = '=== END FILE'
DELETE = '=== DELETE: '
END = '=== END HANDOFF'
HEADER_KEYS = {'base', 'title', 'kind', 'plugin', 'author', 'created'}


class HandoffError(Exception):
    pass


def safe_path(root: pathlib.Path, rel: str) -> pathlib.Path:
    rel = rel.strip()
    p = pathlib.PurePosixPath(rel)
    if not rel or p.is_absolute() or '..' in p.parts or '\\' in rel:
        raise HandoffError(f'небезопасный путь: {rel!r}')
    if p.parts[0] in {'.git', '.github'}:
        raise HandoffError(f'путь в служебной папке, так передавать нельзя: {rel}')
    full = (root / p).resolve()
    if root.resolve() not in full.parents:
        raise HandoffError(f'путь вне репозитория: {rel}')
    return full


def parse(text: str):
    text = text.replace('\r\n', '\n').lstrip('﻿')
    lines = text.split('\n')
    if not lines or lines[0].strip() != MAGIC:
        raise HandoffError(f'первая строка должна быть «{MAGIC}»')
    meta, i = {}, 1
    while i < len(lines) and lines[i].strip() != '---':
        line = lines[i]
        if line.strip():
            if ':' not in line:
                raise HandoffError(f'строка шапки без «ключ: значение»: {line!r}')
            k, v = line.split(':', 1)
            k = k.strip().lower()
            if k in HEADER_KEYS:
                meta[k] = v.strip()
        i += 1
    if i >= len(lines):
        raise HandoffError('нет строки «---» после шапки')
    i += 1
    desc = []
    while i < len(lines) and not lines[i].startswith(('=== ',)):
        desc.append(lines[i])
        i += 1
    meta['description'] = '\n'.join(desc).strip()
    if not meta.get('title'):
        raise HandoffError('в шапке нет title')

    ops, ended = [], False
    while i < len(lines):
        line = lines[i]
        if line.startswith(FILE):
            path = line[len(FILE):].strip()
            i += 1
            body = []
            while i < len(lines) and lines[i] != END_FILE:
                body.append(lines[i])
                i += 1
            if i >= len(lines):
                raise HandoffError(f'файл {path}: нет строки «{END_FILE}»')
            ops.append(('write', path, '\n'.join(body) + '\n'))
        elif line.startswith(DELETE):
            ops.append(('delete', line[len(DELETE):].strip(), None))
        elif line.strip() == END:
            ended = True
            break
        elif line.strip():
            raise HandoffError(f'непонятная строка между файлами: {line[:80]!r}')
        i += 1
    if not ended:
        raise HandoffError(f'нет строки «{END}» — файл обрезан при сохранении?')
    if not ops:
        raise HandoffError('в передаче нет ни одного файла')
    seen = set()
    for _, p, _ in ops:
        if p in seen:
            raise HandoffError(f'путь встречается дважды: {p}')
        seen.add(p)
    return meta, ops


def main(argv):
    args = [a for a in argv if not a.startswith('--')]
    flags = {a for a in argv if a.startswith('--')}
    if len(args) != 1:
        print(__doc__)
        return 2
    root = pathlib.Path.cwd()
    if not (root / '.claude-plugin' / 'marketplace.json').exists():
        print('запускай из корня репозитория kolesa-designers/Plugins')
        return 2
    try:
        meta, ops = parse(pathlib.Path(args[0]).read_text(encoding='utf-8'))
        resolved = [(kind, rel, safe_path(root, rel), body) for kind, rel, body in ops]
    except (HandoffError, UnicodeDecodeError) as e:
        print('ошибка:', e)
        return 1

    if '--meta' in flags:
        meta['files'] = [{'action': k, 'path': r} for k, r, _, _ in resolved]
        print(json.dumps(meta, ensure_ascii=False, indent=2))
        return 0

    for kind, rel, full, body in resolved:
        if kind == 'delete':
            state = 'удалить' if full.exists() else 'удалить (файла и так нет)'
        elif full.exists():
            same = full.read_text(encoding='utf-8', errors='replace') == body
            state = 'без изменений' if same else 'изменить'
        else:
            state = 'создать'
        print(f'{state:>14}  {rel}')
        if '--dry-run' in flags:
            continue
        if kind == 'delete':
            if full.exists():
                full.unlink()
        else:
            full.parent.mkdir(parents=True, exist_ok=True)
            full.write_text(body, encoding='utf-8')
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
