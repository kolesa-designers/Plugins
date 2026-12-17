// Витрины кита — сверять компоненты с Figma. Открываются только в `npm run dev`
// и в сборке самого кита (`npm run build:kit`), в прототип не попадают (см. main.tsx).
//   /#kit            — новая ДС: компоненты, Core Icons, иллюстрации
//   /#kit-steppe     — легаси-ДС Steppe: компоненты, иконки Tanba, текстовые стили
//   /#kit-templates  — шаблоны экранов (Templates 2.0)
import { lazy } from 'react'
import './showcase.css'

const Showcase = lazy(() => import('./Showcase'))
// Steppe уйдёт → удалить эту строку, ветку #kit-steppe и папку steppe/
const SteppeShowcase = lazy(() => import('../steppe/Showcase'))
const TemplatesShowcase = lazy(() => import('../templates/Showcase'))

export default function KitShowcase({ hash }: { hash: string }) {
  if (hash === '#kit-steppe') return <SteppeShowcase />
  if (hash === '#kit-templates') return <TemplatesShowcase />
  return <Showcase />
}
