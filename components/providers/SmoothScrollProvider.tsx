'use client'

import { useEffect } from 'react'

/**
 * Lightweight smooth-anchor & reduced-motion guard.
 * Uses native smooth scrolling (`scroll-behavior: smooth` guarded by prefers-reduced-motion)
 * so sticky/pinned sections remain responsive with zero third-party bundle overhead.
 */
export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handleHashClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null
      const anchor = target?.closest<HTMLAnchorElement>('a[href^="#"]')
      if (!anchor) return
      const id = anchor.getAttribute('href')?.slice(1)
      if (!id) return
      const section = document.getElementById(id)
      if (!section) return
      event.preventDefault()
      section.scrollIntoView({
        behavior: mq.matches ? 'auto' : 'smooth',
        block: 'start',
      })
      if (history.replaceState) {
        history.replaceState(null, '', `#${id}`)
      }
    }

    document.addEventListener('click', handleHashClick)
    return () => document.removeEventListener('click', handleHashClick)
  }, [])

  return <>{children}</>
}
