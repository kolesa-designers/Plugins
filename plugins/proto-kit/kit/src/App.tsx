// Точка входа прототипа. Скилл build-prototype заменяет этот файл:
// экраны кладёт в src/screens/, навигацию между ними описывает здесь.
export default function App() {
  return (
    <div className="device">
      <p style={{ padding: 16, font: 'var(--body-500)' }}>
        Прото-кит готов. Попроси Claude: «собери прототип по ссылке на Figma».
      </p>
    </div>
  )
}
