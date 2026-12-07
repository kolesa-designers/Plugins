// Steppe Skeleton — компонент «Skeleton» (02a1bfd7745fb841e3ea5793edee8dc9e50d5332), страница «Progress».
// Прямоугольник r8 с градиентом #f0f2f5 → #f8fafb → #f0f2f5 (бегущий шиммер). Размер задаётся пропсами.
import './styles.css'

export interface SteppeSkeletonProps { width?: number | string; height?: number | string; radius?: number }

export function Skeleton({ width = '100%', height = 16, radius = 8 }: SteppeSkeletonProps) {
  return <span className="st-skeleton" style={{ width, height, borderRadius: radius }} aria-hidden />
}
