import { StrictMode, Suspense, lazy, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './tokens/tokens.css'
import App from './App'

// Витрины кита (/#kit, /#kit-steppe, /#kit-templates) живут только в `npm run dev`
// и в сборке самого кита (`npm run build:kit`). В сборку прототипа (`build`, `build:single`,
// `deploy`) они не попадают: так прототип не тащит за собой весь кит.
const KitShowcase = __KIT_SHOWCASE__ ? lazy(() => import('./showcase/KitShowcase')) : null

function useHash() {
  const [hash, setHash] = useState(window.location.hash)
  useEffect(() => {
    const on = () => setHash(window.location.hash)
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return hash
}

function Root() {
  const hash = useHash()
  if (KitShowcase && (hash === '#kit' || hash.startsWith('#kit-'))) {
    return <Suspense fallback={null}><KitShowcase hash={hash} /></Suspense>
  }
  return <App />
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Root />
  </StrictMode>,
)
