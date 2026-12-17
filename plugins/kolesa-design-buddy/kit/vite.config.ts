import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'
import iconSubset from './scripts/icon-subset.mjs'

// Сборки:
//   npm run dev          — прототип + витрины кита (/#kit, /#kit-steppe, /#kit-templates), все иконки;
//   npm run build:single — (mode "single") прототип в один файл share/index.html: все скрипты,
//                          стили и картинки внутри, открывается двойным кликом;
//   npm run build / deploy — обычная сборка прототипа в dist/;
//   npm run build:kit    — (mode "kit") сам кит с витринами и всеми иконками, в dist/.
// В сборках прототипа нет витрин кита, а иконок — только те, что прототип использует
// (scripts/icon-subset.mjs). Так прототип весит в разы меньше всего кита.
export default defineConfig(({ command, mode }) => {
  const kit = command === 'serve' || mode === 'kit'
  return {
    plugins: [react(), iconSubset({ enabled: !kit, inline: mode === 'single' }), ...(mode === 'single' ? [viteSingleFile()] : [])],
    define: { __KIT_SHOWCASE__: JSON.stringify(kit) },
    base: './',
    build: mode === 'single' ? { outDir: 'share', assetsInlineLimit: 100_000_000 } : {},
  }
})
