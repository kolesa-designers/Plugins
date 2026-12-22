#!/usr/bin/env node
// Проверка обновлений Kolesa Design Buddy для скилла update-plugin.
// Печатает JSON: какая версия работает сейчас и откуда она (приложение Claude,
// Claude Code в терминале или локальная копия репо), какая версия свежая на GitHub,
// что стоит у Claude Code в терминале и что нового между версиями.
// Запуск: node check-update.mjs   (ничего не меняет, только читает)
import { readFileSync, existsSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { homedir } from 'node:os'
import { fileURLToPath } from 'node:url'

const RAW = 'https://raw.githubusercontent.com/kolesa-designers/Plugins/main/plugins/kolesa-design-buddy'
const ID = 'kolesa-design-buddy@kolesa-designers'

const readJson = p => { try { return JSON.parse(readFileSync(p, 'utf8')) } catch { return null } }
const cmp = (a, b) => {
  const x = String(a).split('.').map(Number), y = String(b).split('.').map(Number)
  for (let i = 0; i < 3; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) - (y[i] || 0)
  return 0
}
const get = async url => {
  const r = await fetch(url, { signal: AbortSignal.timeout(10000) })
  if (!r.ok) throw new Error(`${r.status} ${url}`)
  return r.text()
}

const root = process.env.CLAUDE_PLUGIN_ROOT || join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const out = {
  current: readJson(join(root, '.claude-plugin', 'plugin.json'))?.version || null,
  source: root.includes('local-agent-mode-sessions') || root.includes(join('.claude', 'plugins', 'synced')) ? 'app'
    : root.includes(join('.claude', 'plugins', 'cache')) ? 'cli' : 'local',
  latest: null,
  cli: null,
  news: [],
  error: null,
}

// Копия Claude Code в терминале (маркетплейс из «Manage marketplaces»)
const installed = readJson(join(homedir(), '.claude', 'plugins', 'installed_plugins.json'))
const entry = (installed?.plugins || installed || {})[ID]
if (entry) {
  const known = readJson(join(homedir(), '.claude', 'plugins', 'known_marketplaces.json'))?.['kolesa-designers']
  out.cli = {
    installed: entry[0]?.version || null,
    marketplace: known ? readJson(join(known.installLocation, 'plugins', 'kolesa-design-buddy', '.claude-plugin', 'plugin.json'))?.version || null : null,
    autoUpdate: known?.autoUpdate ?? null,
  }
}

try {
  out.latest = JSON.parse(await get(`${RAW}/.claude-plugin/plugin.json`)).version
  const oldest = [out.current, out.cli?.installed].filter(Boolean).sort(cmp)[0]
  if (oldest && cmp(out.latest, oldest) > 0) {
    const md = await get(`${RAW}/WHATSNEW.md`)
    out.news = [...md.matchAll(/^## (\d+\.\d+\.\d+)[^\n]*\n([\s\S]*?)(?=^## |(?![\s\S]))/gm)]
      .map(m => ({ version: m[1], text: m[2].trim() }))
      .filter(e => cmp(e.version, oldest) > 0)
  }
} catch (e) {
  out.error = `Не получилось открыть GitHub: ${e.message}`
}

console.log(JSON.stringify(out, null, 2))
