// Иллюстрации из Figma «• Core Illustrations Kolesa» (wR7ojW1XjbqdmvdRd40LNS), выгружены напрямую.
// Имя = имя ассета в Figma без префикса «plug/»: plug-<сценарий>-<размер>. 400 → 150×108, 500 → 186×144.
// illustration-place-* — заглушки картинок категорий (CategoryCard). PNG — растровые plug-status-* в 1.5x.
// Использование: <EmptyState illustration="plug-favorites-cars-empty-400" /> или src={illustrations['plug-news-400']}.
const files = import.meta.glob('./*.{svg,png}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>

export const illustrations: Record<string, string> = Object.fromEntries(
  Object.entries(files).map(([p, url]) => [p.replace(/^\.\//, '').replace(/\.(svg|png)$/, ''), url]),
)
export const illustrationNames = Object.keys(illustrations).sort()
/** Имя из библиотеки → URL; иначе вернёт строку как есть (это уже src). */
export const illustrationSrc = (nameOrSrc: string) => illustrations[nameOrSrc] ?? nameOrSrc
