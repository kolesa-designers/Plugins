// Точка входа прототипа. Скилл build-prototype заменяет содержимое App:
// экраны кладёт в src/screens/, навигацию между ними описывает здесь.
// Пустой хеш открывает первый экран флоу. Каждый экран рисуется так:
//   <div className="app-stage"><div className="device"><Screen1 /></div></div>
// без рамки телефона, подложки и легенды (кадр описан в tokens/tokens.css).
// Витрину кита (/#kit) оставляй — по ней удобно сверять компоненты с Figma.
import { useEffect, useState } from 'react'
import Showcase from './showcase/Showcase'
import './showcase/showcase.css'
// Витрина легаси-ДС Steppe. Steppe уйдёт → удалить эту строку, ветку #kit-steppe и папку steppe/
import SteppeShowcase from './steppe/Showcase'
// Витрина шаблонов экранов (Templates 2.0): /#kit-templates
import TemplatesShowcase from './templates/Showcase'

function useHash() {
  const [hash, setHash] = useState(window.location.hash)
  useEffect(() => {
    const on = () => setHash(window.location.hash)
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return hash
}

export default function App() {
  const hash = useHash()
  if (hash === '#kit' || hash === '') return <Showcase />
  if (hash === '#kit-steppe') return <SteppeShowcase />
  if (hash === '#kit-templates') return <TemplatesShowcase />
  return null
}
