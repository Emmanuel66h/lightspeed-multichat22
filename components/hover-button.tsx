import type { ReactNode } from 'react'

type HoverButtonProps = {
  href: string
  children: ReactNode
  className?: string
  target?: string
  rel?: string
}

export function HoverButton({ href, children, className = '', target, rel }: HoverButtonProps) {
  return (
    <a className={`hover-button ${className}`.trim()} href={href} target={target} rel={rel}>
      <span className="hover-button-zones" aria-hidden="true">
        <span className="hover-button-zone zone-1" />
        <span className="hover-button-zone zone-2" />
        <span className="hover-button-zone zone-3" />
        <span className="hover-button-zone zone-4" />
        <span className="hover-button-zone zone-5" />
        <span className="hover-button-zone zone-6" />
      </span>
      <span className="hover-button-label">{children}</span>
    </a>
  )
}
