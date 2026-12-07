#!/usr/bin/env node
// Задаёт прототипу понятное имя — одно на заголовок вкладки, артефакт и ссылку Vercel.
//
//   npm run name -- --product kolesa --flow "Оплата покупки"
//   node <кит>/scripts/name.mjs --product kolesa --flow "…" --dry   # только напечатать, ничего не писать
//   … --figma "https://www.figma.com/design/<файл>/…?node-id=1-3955"     # откуда флоу (рекомендуется)
//
// Пишет:
//   package.json  name = kolesa-oplata-pokupki, protoKit.title = «Kolesa · Оплата покупки»
//   index.html    <title>Kolesa · Оплата покупки</title>
// Печатает PROTO_TITLE=… и PROTO_SLUG=… (заголовок артефакта и имя папки prototype-<слаг>).
// Каждый прототип получает свой protoKit.id: deploy.mjs ставит его меткой на публикацию и
// не публикует прототип в проект Vercel, где лежит прототип с другой меткой.
// Привязку к проекту Vercel (protoKit.vercelProject) переименование не трогает: ссылка уже
// опубликованного прототипа не меняется. Но если в папке был прототип другого флоу Figma
// (другой --figma), это уже другой прототип: новый id, привязка к Vercel сбрасывается,
// печатается PROTO_NEW_PROTOTYPE=1.

import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { randomUUID } from 'node:crypto'
import { makeName } from './naming.mjs'

const arg = n => { const i = process.argv.indexOf(`--${n}`); return i > -1 ? process.argv[i + 1] : undefined }
const product = arg('product')
const flow = arg('flow')
if (!flow) {
  console.error('Нужно --flow "<фича и флоу по-русски>" и --product <kolesa|krisha|market|…>')
  process.exit(1)
}

const { title, slug, product: p } = makeName(product, flow)
if (process.argv.includes('--dry')) {
  console.log(`PROTO_TITLE=${title}`)
  console.log(`PROTO_SLUG=${slug}`)
  process.exit(0)
}
const cwd = process.cwd()
const pkgPath = join(cwd, 'package.json')
const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'))
// «файл:узел» из ссылки Figma — чтобы отличать флоу.
function figmaSource(url) {
  if (!url) return undefined
  const file = url.match(/figma\.com\/(?:design|file|proto)\/([A-Za-z0-9]+)/)?.[1]
  const node = url.match(/node-id=([0-9]+[-:][0-9]+)/)?.[1]?.replace('-', ':')
  return file ? (node ? `${file}:${node}` : file) : undefined
}
const figma = figmaSource(arg('figma'))
const prev = pkg.protoKit || {}
const otherFlow = Boolean(figma && prev.figma && prev.figma !== figma)
const kit = { ...prev, title, product: p || undefined }
if (figma) kit.figma = figma
if (!kit.id || otherFlow) kit.id = randomUUID()
if (otherFlow) delete kit.vercelProject
pkg.name = slug
pkg.protoKit = kit
writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n')

const htmlPath = join(cwd, 'index.html')
if (existsSync(htmlPath)) {
  const esc = title.replace(/&/g, '&amp;').replace(/</g, '&lt;')
  const html = readFileSync(htmlPath, 'utf8').replace(/<title>[\s\S]*?<\/title>/, `<title>${esc}</title>`)
  writeFileSync(htmlPath, html)
}

console.log(`PROTO_TITLE=${title}`)
console.log(`PROTO_SLUG=${slug}`)
if (otherFlow) console.log('PROTO_NEW_PROTOTYPE=1')
