// Единое имя прототипа: человеческое название + латинский слаг.
// Используют scripts/name.mjs (задать имя) и scripts/deploy.mjs (выложить на Vercel).

const TRANSLIT = { а:'a',б:'b',в:'v',г:'g',д:'d',е:'e',ё:'e',ж:'zh',з:'z',и:'i',й:'y',к:'k',л:'l',м:'m',н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'h',ц:'ts',ч:'ch',ш:'sh',щ:'sch',ъ:'',ы:'y',ь:'',э:'e',ю:'yu',я:'ya',ә:'a',ғ:'g',қ:'k',ң:'n',ө:'o',ұ:'u',ү:'u',һ:'h',і:'i' }

// Слова, которые ничего не говорят о прототипе: из имени выкидываем.
const NOISE = new Set(['prototype', 'proto', 'prototip', 'demo', 'flow', 'flou', 'test', 'new', 'final',
  'copy', 'kopiya', 'draft', 'chernovik', 'ekran', 'ekrany', 'screen', 'screens', 'maket', 'v1', 'v2', 'v3'])

// Продукты Kolesa Group: как писать в названии и в ссылке.
export const PRODUCTS = {
  kolesa: 'Kolesa', krisha: 'Krisha', market: 'Market',
}

export function translit(s) {
  return String(s).toLowerCase().split('').map(c => TRANSLIT[c] ?? c).join('')
}

export function slugify(s, max = 40) {
  const words = translit(s).replace(/[^a-z0-9]+/g, ' ').trim().split(/\s+/).filter(w => w && !NOISE.has(w))
  let out = ''
  for (const w of words) {
    const next = out ? `${out}-${w}` : w
    if (next.length > max) break
    out = next
  }
  return out || 'prototype'
}

export function productSlug(product) {
  const p = slugify(product || '', 16)
  return p === 'prototype' ? '' : p
}

// «Kolesa» + «Оплата покупки» → { title: 'Kolesa · Оплата покупки', slug: 'kolesa-oplata-pokupki' }
export function makeName(product, flow) {
  const p = productSlug(product)
  const f = slugify(flow)
  const slug = p && !f.startsWith(p + '-') && f !== p ? `${p}-${f}` : f
  const productTitle = PRODUCTS[p] || String(product || '').trim()
  let flowTitle = String(flow).trim().replace(/\s+/g, ' ')
  if (productTitle && flowTitle.toLowerCase().startsWith(productTitle.toLowerCase() + ' '))
    flowTitle = flowTitle.slice(productTitle.length).trim()
  const cap = flowTitle.charAt(0).toUpperCase() + flowTitle.slice(1)
  return { title: productTitle ? `${productTitle} · ${cap}` : cap, slug, product: p }
}

// Имя проекта Vercel: proto-<слаг>, не длиннее 52 символов (на суффикс -2, -3… место остаётся).
export function vercelProjectName(slug) {
  return 'proto-' + slugify(slug, 46)
}
