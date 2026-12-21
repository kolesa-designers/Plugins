// Витрины кита — сверять компоненты с Figma. Открываются только в `npm run dev`
// и в сборке самого кита (`npm run build:kit`), в прототип не попадают (см. main.tsx).
//   /#kit            — новая ДС: компоненты, Core Icons, иллюстрации
//   /#kit-steppe     — легаси-ДС Steppe: компоненты, иконки Tanba, текстовые стили
//   /#kit-steppe-web — та же витрина Steppe в веб-теме (Open Sans, Hover/Focus)
//   /#kit-templates  — шаблоны экранов Kolesa (Templates 2.0)
//   /#kit-templates-krisha, /#kit-templates-avtoelon — шаблоны Krisha и Avtoelon
import { lazy } from 'react'
import './showcase.css'

const Showcase = lazy(() => import('./Showcase'))
// Steppe уйдёт → удалить эту строку, ветку #kit-steppe и папку steppe/
const SteppeShowcase = lazy(() => import('../steppe/Showcase'))
const TemplatesShowcase = lazy(() => import('../templates/Showcase'))
const KrishaShowcase = lazy(() => import('../templates/krisha/Showcase'))
const AvtoelonShowcase = lazy(() => import('../templates/avtoelon/Showcase'))

export default function KitShowcase({ hash }: { hash: string }) {
  if (hash === '#kit-steppe') return <SteppeShowcase />
  if (hash === '#kit-steppe-web') return <SteppeShowcase web />
  if (hash === '#kit-templates') return <TemplatesShowcase />
  if (hash === '#kit-templates-krisha') return <KrishaShowcase />
  if (hash === '#kit-templates-avtoelon') return <AvtoelonShowcase />
  return <Showcase />
}
