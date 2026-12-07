// Steppe Project logo — набор «Project logo» (9b5900ff921c758bc38079b8bab4f8f7283b1d54), страница «System».
// Оси: Project Kolesa.kz|Krisha.kz|Avtoelon.uz|Kolesa Group, Size Default >24pt (24) | Small <24pt (16),
// Background Light|Blue|Dark|Yellow (Yellow — только Krisha). Логотип одноцветный: Light/Yellow — fg/default, Blue/Dark — белый.
import { projectLogos } from './logos'

export type SteppeProject = 'kolesa' | 'krisha' | 'avtoelon' | 'kolesa-group'

export interface SteppeProjectLogoProps {
  project?: SteppeProject
  size?: 'default' | 'small'
  background?: 'light' | 'blue' | 'dark' | 'yellow'
  /** Высота в px вместо size */
  height?: number
}

export function ProjectLogo({ project = 'kolesa', size = 'default', background = 'light', height }: SteppeProjectLogoProps) {
  const logo = projectLogos[project]
  const [, , w, h] = logo.viewBox.split(' ').map(Number)
  const ht = height ?? (size === 'small' ? 16 : 24)
  const color = background === 'blue' || background === 'dark' ? 'var(--st-fg-inverse-default)' : 'var(--st-fg-default)'
  return (
    <svg className="st-logo" width={(ht * w) / h} height={ht} viewBox={logo.viewBox} fill="none" role="img"
      aria-label={project} style={{ color, flex: 'none', display: 'block' }} dangerouslySetInnerHTML={{ __html: logo.svg }} />
  )
}
