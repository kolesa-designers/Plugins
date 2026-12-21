// Веб-тема Steppe («Steppe UI – Web – desktop library»): Open Sans, Hover/Focus, Button 2xl, Chips S.
// Весь прототип веб — <html data-ds="steppe-web"> в index.html; часть экрана — <Steppe.Web>.
import type { HTMLAttributes } from 'react'

export function Web({ className = '', ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={`st-web ${className}`.trim()} {...rest} />
}
