// Точка входа прототипа. Скилл build-prototype заменяет содержимое App целиком:
// экраны кладёт в src/screens/, навигацию между ними описывает здесь.
// Пустой хеш открывает первый экран флоу. Каждый экран рисуется так:
//   <div className="app-stage"><div className="device"><Screen1 /></div></div>
// без рамки телефона, подложки и легенды (кадр описан в tokens/tokens.css).
// Витрины кита (#kit, #kit-steppe, #kit-templates) сюда не импортируй: они подключены
// в main.tsx и открываются в `npm run dev`, а в сборку прототипа не попадают.
// Хеш читай через useFlow() из ./motion: экраны сменяются плавно, как на iPhone
// (вперёд справа, назад обратно; модальные — снизу: useFlow({ '#screen-3': 'modal' })).
import { useFlow } from './motion'

export default function App() {
  const hash = useFlow()
  // Экранов ещё нет — подсказка, где смотреть кит.
  if (hash === '') {
    return (
      <div style={{ padding: 24, font: '16px/1.5 sans-serif' }}>
        Здесь будет прототип. Витрины кита (только в <code>npm run dev</code>):{' '}
        <a href="#kit">#kit</a> · <a href="#kit-steppe">#kit-steppe</a> · <a href="#kit-templates">#kit-templates</a> · <a href="#kit-templates-krisha">#kit-templates-krisha</a> · <a href="#kit-templates-avtoelon">#kit-templates-avtoelon</a>
      </div>
    )
  }
  return null
}
