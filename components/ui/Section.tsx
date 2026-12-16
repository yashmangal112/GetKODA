import type { ReactNode } from 'react'

interface SectionProps {
  id?: string
  children: ReactNode
  className?: string
  tone?: 'dark' | 'dark-elevated' | 'navy'
}

const TONE_CLASSES: Record<NonNullable<SectionProps['tone']>, string> = {
  dark: 'bg-koda-bg text-koda-text',
  'dark-elevated': 'bg-koda-bg-elevated text-koda-text',
  navy: 'bg-koda-device-navy text-koda-on-navy',
}

export function Section({ id, children, className = '', tone = 'dark' }: SectionProps) {
  return (
    <section
      id={id}
      className={`koda-section relative overflow-x-clip border-t border-white/[0.06] ${TONE_CLASSES[tone]} ${className}`}
    >
      {children}
    </section>
  )
}
