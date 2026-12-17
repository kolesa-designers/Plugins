// Плагин Vite: в сборку прототипа попадают только те иконки и иллюстрации, которые он использует.
//
// Наборы иконок кита — Core Icons (src/components/Icon/coreIcons.ts, 551 шт.) и Tanba
// (src/steppe/tanbaIcons.ts, 528 шт.) — это словари «имя → SVG», и компонент Icon ищет
// иконку по имени, поэтому сборщик сам не может выкинуть лишние: целиком весили ~700 КБ.
//
// Как работает: на время сборки словарь иконок заменяется меткой. Когда весь код прототипа
// собран, плагин ищет в нём строки, совпадающие с именами иконок (name="chevron-right",
// icon: 'like', …), и подставляет вместо метки только эти иконки. К каждой найденной
// добавляется её пара «-fill» (BottomAppBar Steppe рисует выбранную вкладку `${icon}-fill`),
// а к Core Icons — плейсхолдер icon-place и старые имена-алиасы.
// Если в сборке остался полный список групп (coreIconGroups / tanbaGroups — им пользуются
// витрины), в сборку идёт весь набор.
//
// Работает только при `vite build` и не в режиме кита (`--mode kit`). В `npm run dev` иконки все.
// Нужны все иконки и в сборке прототипа (например, имя иконки собирается из кусочков) —
// запусти сборку с KIT_ALL_ICONS=1.
import { createHash } from 'node:crypto'
import { readFileSync, readdirSync } from 'node:fs'
import { basename, dirname, join, posix } from 'node:path'
import { transformWithEsbuild } from 'vite'

const SETS = [
  { id: 'core', file: '/src/components/Icon/coreIcons.ts', map: 'coreIcons', groups: 'coreIconGroups', always: ['icon-place'] },
  { id: 'tanba', file: '/src/steppe/tanbaIcons.ts', map: 'tanbaIcons', groups: 'tanbaGroups', always: [] },
]
// Старые имена Core Icons (см. iconAliases в src/components/Icon/index.tsx).
const CORE_ALIASES = {
  placeholder: 'icon-place', heart: 'like', chat: 'message', filter: 'filter-horizontal',
  share: 'share-ios', warning: 'attention', check: 'checkmark', add: 'add-plus',
}

// Иллюстрации Core Illustrations (src/assets/illustrations, 39 файлов, ~350 КБ): тот же приём —
// в сборку идут только те, чьё имя встречается в коде (illustration="plug-news-400" и т. п.):
// в однофайловой сборке — картинкой внутри кода, в обычной — файлами в assets/.
// Остался список illustrationNames (галерея витрины) — идут все.
const ILLU = { id: 'illu', file: '/src/assets/illustrations/index.ts' }
const MIME = { svg: 'image/svg+xml', png: 'image/png' }

const mark = (set, what) => `__KDB_ICONS_${set.id}_${what}__`
const markRe = (set, what) => new RegExp(`(["'\`])${mark(set, what)}\\1`, 'g')
const norm = (p) => p.split('?')[0].replace(/\\/g, '/')

function serialize(value) {
  if (value instanceof Set) return `new Set(${JSON.stringify([...value])})`
  return JSON.stringify(value)
}

export default function iconSubset({ enabled = true, inline = false } = {}) {
  const loaded = new Map() // id набора → { icons, groups } или { files } для иллюстраций
  let stats = []
  return {
    name: 'kdb-icon-subset',
    apply: 'build',
    buildStart() {
      stats = []
    },
    async transform(code, id) {
      if (!enabled) return null
      const file = norm(id)
      if (file.endsWith(ILLU.file)) {
        const dir = dirname(file)
        const files = {}
        for (const f of readdirSync(dir)) {
          const m = f.match(/^(.+)\.(svg|png)$/)
          if (m) files[m[1]] = join(dir, f)
        }
        loaded.set(ILLU.id, { files })
        return {
          code: [
            `export const illustrations = /*#__PURE__*/JSON.parse(${JSON.stringify(mark(ILLU, 'map'))})`,
            `export const illustrationNames = /*#__PURE__*/JSON.parse(${JSON.stringify(mark(ILLU, 'names'))})`,
            'export const illustrationSrc = (nameOrSrc) => illustrations[nameOrSrc] ?? nameOrSrc',
          ].join('\n') + '\n',
          map: null,
        }
      }
      const set = SETS.find((s) => file.endsWith(s.file))
      if (!set) return null
      // Берём значения словарей из исходника (в файле нет импортов, только данные).
      const src = readFileSync(file, 'utf8')
      const js = await transformWithEsbuild(src, file, { loader: 'ts', format: 'esm' })
      const mod = await import('data:text/javascript;base64,' + Buffer.from(js.code).toString('base64'))
      loaded.set(set.id, { icons: mod[set.map], groups: mod[set.groups] })
      const lines = Object.entries(mod).map(([name, value]) => {
        if (name === set.map) return `export const ${name} = /*#__PURE__*/JSON.parse(${JSON.stringify(mark(set, 'map'))})`
        if (name === set.groups) return `export const ${name} = /*#__PURE__*/JSON.parse(${JSON.stringify(mark(set, 'groups'))})`
        return `export const ${name} = ${serialize(value)}`
      })
      return { code: lines.join('\n') + '\n', map: null }
    },
    // Имя файла сборки (хеш) должно меняться, когда меняются сами иконки в ките.
    augmentChunkHash(chunk) {
      if (!enabled) return
      const ids = chunk.moduleIds.map(norm)
      const parts = []
      for (const set of SETS) if (ids.some((i) => i.endsWith(set.file))) parts.push(readFileSync(ids.find((i) => i.endsWith(set.file))))
      const illu = loaded.get(ILLU.id)
      if (illu && ids.some((i) => i.endsWith(ILLU.file))) for (const f of Object.values(illu.files)) parts.push(readFileSync(f))
      if (!parts.length) return
      const h = createHash('sha256')
      parts.forEach((p) => h.update(p))
      return h.digest('hex').slice(0, 16)
    },
    generateBundle(_opts, bundle) {
      if (!enabled || loaded.size === 0) return
      const chunks = Object.values(bundle).filter((f) => f.type === 'chunk')
      const all = chunks.map((c) => c.code).join('\n')
      // Все строковые литералы вида "chevron-right" / 'like' / `moto-fill`.
      const strings = new Set()
      for (const m of all.matchAll(/["'`]([a-z0-9][a-z0-9-]*)["'`]/g)) strings.add(m[1])
      for (const set of SETS) {
        const entry = loaded.get(set.id)
        if (!entry) continue
        const { icons, groups } = entry
        const groupsUsed = all.includes(mark(set, 'groups'))
        const pick = new Set(set.always)
        if (groupsUsed || process.env.KIT_ALL_ICONS === '1') Object.keys(icons).forEach((k) => pick.add(k))
        for (const s of strings) {
          const name = set.id === 'core' ? CORE_ALIASES[s] ?? s : s
          if (icons[name]) pick.add(name)
        }
        for (const name of [...pick]) if (icons[`${name}-fill`]) pick.add(`${name}-fill`)
        const subset = Object.fromEntries(Object.keys(icons).filter((k) => pick.has(k)).map((k) => [k, icons[k]]))
        for (const c of chunks) {
          c.code = c.code
            .replace(markRe(set, 'map'), () => JSON.stringify(JSON.stringify(subset)))
            .replace(markRe(set, 'groups'), () => JSON.stringify(JSON.stringify(groups)))
        }
        stats.push(`${set.map}: ${Object.keys(subset).length} из ${Object.keys(icons).length}`)
      }
      const illu = loaded.get(ILLU.id)
      if (illu) {
        const names = Object.keys(illu.files).sort()
        const all_ = all.includes(mark(ILLU, 'names')) || process.env.KIT_ALL_ICONS === '1'
        const used = names.filter((n) => all_ || strings.has(n))
        const dataUri = (n) => {
          const path = illu.files[n]
          return `data:${MIME[path.split('.').pop()]};base64,${readFileSync(path).toString('base64')}`
        }
        // Однофайловая сборка — картинки внутри кода; обычная — отдельными файлами в assets/,
        // как раньше (браузер грузит их, только когда иллюстрация на экране).
        const emitted = inline ? null : Object.fromEntries(used.map((n) => {
          const ref = this.emitFile({ type: 'asset', name: basename(illu.files[n]), source: readFileSync(illu.files[n]) })
          return [n, this.getFileName(ref)]
        }))
        const mapRe = new RegExp(`JSON\\.parse\\(\\s*(["'\`])${mark(ILLU, 'map')}\\1\\s*\\)`, 'g')
        for (const c of chunks) {
          if (emitted) {
            const dir = posix.dirname(c.fileName)
            const urls = used.map((n) => `${JSON.stringify(n)}:new URL(${JSON.stringify(posix.relative(dir, emitted[n]))},import.meta.url).href`)
            c.code = c.code.replace(mapRe, () => `{${urls.join(',')}}`)
          }
          c.code = c.code
            .replace(markRe(ILLU, 'map'), () => JSON.stringify(JSON.stringify(Object.fromEntries(used.map((n) => [n, dataUri(n)])))))
            .replace(markRe(ILLU, 'names'), () => JSON.stringify(JSON.stringify(names)))
        }
        stats.push(`иллюстрации: ${used.length} из ${names.length}`)
      }
    },
    closeBundle() {
      if (stats.length) this.info?.(`в сборке — ${stats.join(', ')}`)
    },
  }
}
