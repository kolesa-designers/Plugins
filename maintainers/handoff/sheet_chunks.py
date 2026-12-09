#!/usr/bin/env python3
"""Кладёт передачу в ячейки Google-таблицы и собирает её обратно.

Рабочий аккаунт Google (kolesa.kz) не может отдать личному аккаунту файлы,
которые сам создал: их не видно снаружи. Поэтому передача едет текстом в
ячейках листа «Передачи» таблицы «Kolesa Design Buddy — обмен», которой владеет
личный аккаунт. В ячейку помещается до 50 000 символов, поэтому файл режется на
части. Порядок колонок и шаги — в .claude/skills/prepare-handoff/SKILL.md.

  # рабочий Claude: файл -> JSON {name, encoding, sha256, chunks}
  python3 -I maintainers/handoff/sheet_chunks.py encode <файл.patch>

  # рабочий Claude: готовая строка листа «Передачи» в CSV (без заголовка)
  python3 -I maintainers/handoff/sheet_chunks.py row <файл.patch> "<описание>" <KDB-…>

  # личный Claude: JSON с ячейками -> файл, с проверкой SHA-256
  python3 -I maintainers/handoff/sheet_chunks.py decode <cells.json> <куда.patch>

cells.json для decode: {"encoding": "base64"|"text", "sha256": "<hex или пусто>",
"chunks": ["<часть 1>", "<часть 2>", ...]} — значения колонок «Кодировка»,
«SHA-256» и частей из строки передачи.
"""
import base64
import hashlib
import json
import pathlib
import sys

CHUNK = 40000  # с запасом до лимита ячейки в 50 000 символов
PREFIX = 'b64:'  # чтобы Sheets не принял часть, начатую с + или =, за формулу


def encode(path: pathlib.Path) -> dict:
    data = path.read_bytes()
    b64 = base64.b64encode(data).decode('ascii')
    return {
        'name': path.name,
        'encoding': 'base64',
        'sha256': hashlib.sha256(data).hexdigest(),
        'chunks': [PREFIX + b64[i:i + CHUNK] for i in range(0, len(b64), CHUNK)],
    }


def decode(cells: dict) -> bytes:
    chunks = [c for c in cells.get('chunks', []) if c]
    if not chunks:
        raise SystemExit('нет частей: пустая строка передачи')
    enc = (cells.get('encoding') or 'base64').strip()
    if enc == 'base64':
        data = base64.b64decode(''.join(c.strip().removeprefix(PREFIX) for c in chunks), validate=True)
    elif enc == 'text':
        data = ''.join(chunks).encode('utf-8')
    else:
        raise SystemExit(f'неизвестная кодировка: {enc!r}')
    want = (cells.get('sha256') or '').strip().lower()
    got = hashlib.sha256(data).hexdigest()
    if want and want != got:
        raise SystemExit(f'SHA-256 не совпал: ждали {want}, получили {got}. Передача обрезана или испорчена.')
    return data


def main(argv):
    if len(argv) == 3 and argv[1] == 'encode':
        json.dump(encode(pathlib.Path(argv[2])), sys.stdout, ensure_ascii=False)
        sys.stdout.write('\n')
    elif len(argv) == 5 and argv[1] == 'row':
        import csv
        import datetime
        e = encode(pathlib.Path(argv[2]))
        now = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=5)))
        csv.writer(sys.stdout).writerow(
            [now.strftime('%Y-%m-%d %H:%M'), e['name'], 'новая', argv[3], argv[4], '',
             e['encoding'], e['sha256'], len(e['chunks'])] + e['chunks'])
    elif len(argv) == 4 and argv[1] == 'decode':
        cells = json.loads(pathlib.Path(argv[2]).read_text(encoding='utf-8'))
        data = decode(cells)
        pathlib.Path(argv[3]).write_bytes(data)
        print(f'ok: {argv[3]}, {len(data)} байт')
    else:
        raise SystemExit(__doc__)


if __name__ == '__main__':
    main(sys.argv)
