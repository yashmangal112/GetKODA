'use client'

import { useRef, useState, type ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  tilt?: boolean
  spotlight?: boolean
  surface?: 'default' | 'elevated' | 'glass' | 'navy'
}

const SURFACE_CLASSES: Record<NonNullable<CardProps['surface']>, string> = {
  default: 'bg-koda-surface border border-koda-border shadow-koda-sm',
  elevated: 'bg-koda-surface border border-koda-border-strong shadow-koda-md',
  glass: 'koda-glass shadow-koda-sm',
  navy: 'bg-koda-device-navy text-koda-on-navy border border-white/10 shadow-koda-lg',
}

export function Card({
  children,
  className = '',
  tilt = false,
  spotlight = false,
  surface = 'default',
}: CardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [tiltStyle, setTiltStyle] = useState({ rx: 0, ry: 0, mx: 50, my: 50, active: false })

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!tilt && !spotlight) return
    if (e.pointerType === 'touch') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = cardRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    setTiltStyle({
      rx: tilt ? (0.5 - py) * 7 : 0,
      ry: tilt ? (px - 0.5) * 9 : 0,
      mx: px * 100,
      my: py * 100,
      active: true,
    })
  }

  const handleLeave = () => {
    if (!tilt && !spotlight) return
    setTiltStyle((prev) => ({ ...prev, rx: 0, ry: 0, active: false }))
  }

  return (
    <div
      ref={cardRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`relative rounded-koda-md transition-[transform,box-shadow,border-color] duration-300 ease-koda ${SURFACE_CLASSES[surface]} ${className}`}
      style={
        tilt
          ? {
              transform: `perspective(900px) rotateX(${tiltStyle.rx}deg) rotateY(${tiltStyle.ry}deg)`,
            }
          : undefined
      }
    >
      {spotlight && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
          style={{
            opacity: tiltStyle.active ? 1 : 0,
            background: `radial-gradient(320px circle at ${tiltStyle.mx}% ${tiltStyle.my}%, rgba(255, 92, 58, 0.12), transparent 65%)`,
          }}
        />
      )}
      {children}
    </div>
  )
}
