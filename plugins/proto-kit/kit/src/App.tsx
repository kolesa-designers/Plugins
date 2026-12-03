// Точка входа прототипа. Скилл build-prototype заменяет содержимое App:
// экраны кладёт в src/screens/, навигацию между ними описывает здесь.
// Витрину кита (/#kit) оставляй — по ней удобно сверять компоненты с Figma.
import { useEffect, useState } from 'react'
import Showcase from './showcase/Showcase'
import './showcase/showcase.css'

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
  return null
}
