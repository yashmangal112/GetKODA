'use client'

import { useEffect } from 'react'
import Lenis from 'lenis'
import { MotionConfig } from 'framer-motion'

declare global {
  interface Window {
    __kodaScrollVelocity?: number
    __kodaScrollTo?: (
      target: number | HTMLElement,
      options?: { offset?: number; duration?: number },
    ) => void
  }
}

/**
 * Smooth inertia scrolling (Lenis, lerp: 0.09) + global Framer Motion reduced-motion policy.
 * - Keeps native touch scrolling on phones & tablets (syncTouch: false)
 * - Disables Lenis automatically when prefers-reduced-motion: reduce is active
 * - Prevents interference inside native <dialog> modals
 */
export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    let lenis: Lenis | null = null
    let rafId = 0

    const initLenis = () => {
      if (mq.matches) return
      lenis = new Lenis({
        lerp: 0.09,
        smoothWheel: true,
        syncTouch: false,
        wheelMultiplier: 0.95,
        prevent: (node) => Boolean(node.closest('dialog')),
      })

      lenis.on('scroll', (instance) => {
        window.__kodaScrollVelocity = instance.velocity
      })

      const raf = (time: number) => {
        lenis?.raf(time)
        rafId = requestAnimationFrame(raf)
      }
      rafId = requestAnimationFrame(raf)

      window.__kodaScrollTo = (target, options) => {
        if (lenis && !mq.matches) {
          lenis.scrollTo(target, {
            offset: options?.offset ?? 0,
            duration: options?.duration ?? 1.05,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          })
          return
        }
        const top =
          typeof target === 'number'
            ? target
            : target.getBoundingClientRect().top + window.scrollY + (options?.offset ?? 0)
        window.scrollTo({ top, behavior: mq.matches ? 'auto' : 'smooth' })
      }
    }

    initLenis()

    const handleHashClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null
      const anchor = target?.closest<HTMLAnchorElement>('a[href^="#"]')
      if (!anchor) return
      const id = anchor.getAttribute('href')?.slice(1)
      if (!id) return
      const section = document.getElementById(id)
      if (!section) return

      event.preventDefault()
      if (lenis && !mq.matches) {
        lenis.scrollTo(section, {
          offset: -88,
          duration: 1.05,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        })
      } else {
        section.scrollIntoView({
          behavior: 'auto',
          block: 'start',
        })
      }

      if (history.replaceState) {
        history.replaceState(null, '', `#${id}`)
      }
    }

    const handleMotionChange = () => {
      if (mq.matches) {
        cancelAnimationFrame(rafId)
        lenis?.destroy()
        lenis = null
        window.__kodaScrollVelocity = 0
      } else if (!lenis) {
        initLenis()
      }
    }

    document.addEventListener('click', handleHashClick)
    mq.addEventListener('change', handleMotionChange)

    return () => {
      cancelAnimationFrame(rafId)
      lenis?.destroy()
      window.__kodaScrollVelocity = 0
      window.__kodaScrollTo = undefined
      document.removeEventListener('click', handleHashClick)
      mq.removeEventListener('change', handleMotionChange)
    }
  }, [])

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}
