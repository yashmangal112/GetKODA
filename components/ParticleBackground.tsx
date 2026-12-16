'use client'

import { useEffect, useRef } from 'react'

interface Dot {
  x: number
  y: number
  vx: number
  vy: number
  r: number
  alpha: number
  isOrange: boolean
}

/**
 * Lightweight 2D Canvas ambient particle field.
 * Uses zero WebGL contexts (preserving WebGL for KodaViewer)
 * and pauses automatically on prefers-reduced-motion or hidden tabs.
 */
export default function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const dots: Dot[] = []
    const count = 26

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const w = window.innerWidth
      const h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const initDots = () => {
      dots.length = 0
      const w = window.innerWidth
      const h = window.innerHeight
      for (let i = 0; i < count; i++) {
        dots.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.22,
          vy: (Math.random() - 0.5) * 0.22,
          r: 1 + Math.random() * 1.4,
          alpha: 0.16 + Math.random() * 0.3,
          isOrange: i % 3 !== 0,
        })
      }
    }

    resize()
    initDots()

    const drawFrame = (animate: boolean) => {
      const w = window.innerWidth
      const h = window.innerHeight
      ctx.clearRect(0, 0, w, h)

      for (const d of dots) {
        if (animate) {
          d.x += d.vx
          d.y += d.vy
          if (d.x < -10) d.x = w + 10
          if (d.x > w + 10) d.x = -10
          if (d.y < -10) d.y = h + 10
          if (d.y > h + 10) d.y = -10
        }

        ctx.fillStyle = d.isOrange
          ? `rgba(255, 92, 58, ${d.alpha})`
          : `rgba(245, 243, 241, ${d.alpha * 0.4})`

        ctx.beginPath()
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    let raf = 0
    const tick = () => {
      if (!document.hidden && !reducedMotion.matches) {
        drawFrame(true)
        raf = requestAnimationFrame(tick)
      }
    }

    if (reducedMotion.matches) {
      drawFrame(false)
    } else {
      raf = requestAnimationFrame(tick)
    }

    const onVisibility = () => {
      cancelAnimationFrame(raf)
      if (!document.hidden && !reducedMotion.matches) {
        raf = requestAnimationFrame(tick)
      }
    }

    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-40"
    />
  )
}
