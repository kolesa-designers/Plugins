// Steppe Status bar (Android) — набор «Status bar» (eb5366fb22464c658be59b02fd161789cd44bd23).
// Ось Figma: Mode Dark|Light. Light — тёмный контент для светлого экрана.
import './styles.css'

export interface SteppeStatusBarProps {
  mode?: 'light' | 'dark'
  time?: string
}

export function StatusBar({ mode = 'light', time = '12:30' }: SteppeStatusBarProps) {
  return (
    <div className={`st st-status st-status--${mode}`}>
      <svg width="18" height="16" viewBox="0 0 18 16" fill="currentColor" aria-hidden><path d="M9 14 0 4.5C2.4 2.3 5.6 1 9 1s6.6 1.3 9 3.5L9 14Z" /></svg>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden><path d="M15 1v14H1L15 1Z" /></svg>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden><path d="M6 1h4v1h2v13H4V2h2V1Z" /></svg>
      <span className="st-status__time">{time}</span>
    </div>
  )
}
