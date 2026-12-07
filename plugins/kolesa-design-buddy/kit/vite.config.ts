import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// `npm run build:single` (mode "single") собирает прототип в один файл
// share/index.html: все скрипты, стили и картинки внутри, открывается двойным кликом.
export default defineConfig(({ mode }) => ({
  plugins: mode === 'single' ? [react(), viteSingleFile()] : [react()],
  base: './',
  build: mode === 'single' ? { outDir: 'share', assetsInlineLimit: 100_000_000 } : {},
}))
