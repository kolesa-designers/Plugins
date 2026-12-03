# Компоненты кита

Одна папка на компонент: `src/components/<Component>/index.tsx` (+ стили рядом).

- Имя папки и API компонента = поле `code` в `manifest/components.json`.
- Когда компонент свёрстан и проверен по мастеру, поставь в манифесте `code.implemented: true` (через `scripts/build_manifest.py`).
- Пропсы называем по смыслу (как в спеках ДС), не копируем опечатки Figma (`Bage`, `Titile`, `Them`).
- Только токены из `src/tokens/`, без хексов.

Пилот: Cell, Button, NavBar, Input, ButtonBar, TabBar, Badge, ChipGroup — пока не свёрстаны.
