// Counter S (16px) — красный счётчик. Используется внутри Cell и TabBar.
// Отдельный компонент ДС (Counter), в пилот не входит — здесь минимальная версия.
import './styles.css'

export function Counter({ value, border = 'var(--colors-element-border-light)' }: { value: number | string; border?: string }) {
  return <span className="kds-counter" style={{ boxShadow: `0 0 0 1px ${border}` }}>{value}</span>
}
export default Counter
