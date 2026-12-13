import type { ReactNode } from 'react'

interface EyebrowProps {
  children: ReactNode
  className?: string
  tone?: 'orange' | 'muted' | 'navy'
}

export function Eyebrow({ children, className = '', tone = 'orange' }: EyebrowProps) {
  const toneClass =
    tone === 'orange'
      ? 'text-koda-primary-text bg-koda-primary-soft border-koda-primary/25'
      : tone === 'navy'
        ? 'text-koda-on-navy bg-white/10 border-white/15'
        : 'text-koda-muted bg-koda-surface-2 border-koda-border'

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-koda-eyebrow uppercase ${toneClass} ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-koda-primary" aria-hidden="true" />
      {children}
    </span>
  )
}
