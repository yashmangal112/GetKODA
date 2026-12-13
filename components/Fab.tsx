'use client'

import { useEffect, useState } from 'react'

/**
 * Optional quick-jump floating button (hidden until user scrolls past the Hero).
 */
export default function Fab() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 720)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!visible) return null

  return (
    <div className="fixed bottom-5 right-5 z-40">
      <a
        href="#reserve"
        aria-label="Jump to Reserve KODA"
        className="inline-flex h-12 items-center gap-2 rounded-full bg-koda-primary px-4 text-xs font-semibold text-koda-on-primary shadow-koda-glow transition-transform duration-200 hover:bg-koda-primary-hover active:scale-95"
      >
        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
          graphic_eq
        </span>
        <span>Reserve</span>
      </a>
    </div>
  )
}
