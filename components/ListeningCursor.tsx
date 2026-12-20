'use client'

import { useEffect, useRef, useState } from 'react'

type CursorVariant =
  | 'default'
  | 'link'
  | 'drag-3d'
  | 'hotspot'
  | 'power'
  | 'play'
  | 'select'
  | 'input'
  | 'disabled'

interface CursorMeta {
  variant: CursorVariant
  surface: 'dark' | 'light'
}

const VARIANT_LABELS: Partial<Record<CursorVariant, string>> = {
  'drag-3d': '‹ Drag ›',
  hotspot: 'Details',
  power: 'Power',
  play: 'Play',
  select: 'Inspect',
  disabled: '×',
}

/**
 * KODA "Listening" Custom Cursor
 * - Desktop fine-pointer (mouse) only; touch devices retain native touch behavior
 * - Keeps native text cursor intact inside forms/inputs
 * - Falls back to a simple zero-lag dot under prefers-reduced-motion: reduce
 * - Animates only compositor transform & opacity for smooth 60fps performance
 */
export default function ListeningCursor() {
  const [enabled, setEnabled] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [visible, setVisible] = useState(false)
  const [pressed, setPressed] = useState(false)
  const [meta, setMeta] = useState<CursorMeta>({ variant: 'default', surface: 'dark' })

  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const rippleRef = useRef<HTMLDivElement>(null)
  const idleRippleRef = useRef<HTMLDivElement>(null)

  const targetPos = useRef({ x: -100, y: -100 })
  const ringPos = useRef({ x: -100, y: -100 })
  const lastScrollY = useRef(0)
  const scrollStretch = useRef(0)
  const lastMoveAt = useRef(0)
  const idleTriggered = useRef(false)
  const visibleRef = useRef(false)

  useEffect(() => {
    const fineMq = window.matchMedia('(hover: hover) and (pointer: fine)')
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)')

    const syncCapabilities = () => {
      const canShow = fineMq.matches
      setEnabled(canShow)
      setReducedMotion(motionMq.matches)
      if (canShow) {
        document.documentElement.classList.add('koda-custom-cursor')
      } else {
        document.documentElement.classList.remove('koda-custom-cursor')
      }
    }

    syncCapabilities()
    fineMq.addEventListener('change', syncCapabilities)
    motionMq.addEventListener('change', syncCapabilities)

    return () => {
      document.documentElement.classList.remove('koda-custom-cursor')
      fineMq.removeEventListener('change', syncCapabilities)
      motionMq.removeEventListener('change', syncCapabilities)
    }
  }, [])

  useEffect(() => {
    if (!enabled) return

    const resolveTarget = (el: HTMLElement | null): CursorMeta => {
      if (!el) return { variant: 'default', surface: 'dark' }

      const surface: 'dark' | 'light' = el.closest('[data-cursor-surface="light"]')
        ? 'light'
        : 'dark'

      if (el.closest(':disabled, [aria-disabled="true"]')) {
        return { variant: 'disabled', surface }
      }

      if (el.closest('input, textarea, select, [contenteditable="true"]')) {
        return { variant: 'input', surface }
      }

      const explicitEl = el.closest<HTMLElement>('[data-cursor]')
      if (explicitEl) {
        const val = explicitEl.dataset.cursor as CursorVariant | undefined
        if (val) return { variant: val, surface }
      }

      if (el.closest('a[href], button, summary, [role="button"]')) {
        return { variant: 'link', surface }
      }

      return { variant: 'default', surface }
    }

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || document.querySelector('dialog[open]')) {
        if (visibleRef.current) {
          visibleRef.current = false
          setVisible(false)
        }
        return
      }

      targetPos.current.x = e.clientX
      targetPos.current.y = e.clientY
      lastMoveAt.current = performance.now()
      idleTriggered.current = false

      if (!visibleRef.current) {
        ringPos.current.x = e.clientX
        ringPos.current.y = e.clientY
        visibleRef.current = true
        setVisible(true)
      }

      const next = resolveTarget(e.target as HTMLElement | null)
      setMeta((prev) =>
        prev.variant === next.variant && prev.surface === next.surface ? prev : next,
      )
    }

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      setPressed(true)
    }

    const onPointerUp = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      setPressed(false)
      if (!reducedMotion && rippleRef.current) {
        const el = rippleRef.current
        el.style.transform = `translate3d(${targetPos.current.x}px, ${targetPos.current.y}px, 0) scale(0.6)`
        el.classList.remove('koda-cursor-ripple-active')
        void el.offsetWidth
        el.classList.add('koda-cursor-ripple-active')
      }
    }

    const onMouseLeave = () => {
      visibleRef.current = false
      setVisible(false)
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerdown', onPointerDown, { passive: true })
    window.addEventListener('pointerup', onPointerUp, { passive: true })
    document.addEventListener('mouseleave', onMouseLeave)

    let rafId = 0
    lastScrollY.current = window.scrollY
    lastMoveAt.current = performance.now()

    const tick = (now: number) => {
      const tx = targetPos.current.x
      const ty = targetPos.current.y

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${tx}px, ${ty}px, 0)`
      }

      if (reducedMotion) {
        if (ringRef.current) {
          ringRef.current.style.transform = `translate3d(${tx}px, ${ty}px, 0)`
        }
      } else {
        ringPos.current.x += (tx - ringPos.current.x) * 0.18
        ringPos.current.y += (ty - ringPos.current.y) * 0.18

        const dy = Math.abs(window.scrollY - lastScrollY.current)
        lastScrollY.current = window.scrollY
        const vel = Math.abs(window.__kodaScrollVelocity ?? dy)
        const targetStretch = Math.min(vel / 28, 0.34)
        scrollStretch.current += (targetStretch - scrollStretch.current) * 0.18

        const sx = 1 - scrollStretch.current * 0.42
        const sy = 1 + scrollStretch.current

        if (ringRef.current) {
          ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0) scale(${sx}, ${sy})`
        }

        // Faint sound ripple when pointer stays still for ~1.8s
        if (
          visibleRef.current &&
          !idleTriggered.current &&
          now - lastMoveAt.current > 1800 &&
          idleRippleRef.current
        ) {
          idleTriggered.current = true
          const idleEl = idleRippleRef.current
          idleEl.style.transform = `translate3d(${tx}px, ${ty}px, 0)`
          idleEl.classList.remove('koda-cursor-idle-active')
          void idleEl.offsetWidth
          idleEl.classList.add('koda-cursor-idle-active')
        }
      }

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointerup', onPointerUp)
      document.removeEventListener('mouseleave', onMouseLeave)
    }
  }, [enabled, reducedMotion])

  if (!enabled) return null

  const { variant, surface } = meta
  const isLight = surface === 'light'
  const label = VARIANT_LABELS[variant]
  const hasLabel = Boolean(label)

  const ringScale = pressed
    ? hasLabel
      ? 0.9
      : 0.44
    : hasLabel
      ? variant === 'drag-3d' || variant === 'play'
        ? 1.05
        : 0.94
      : variant === 'link'
        ? 0.82
        : variant === 'input'
          ? 0.24
          : 0.56

  const ringOpacity = !visible ? 0 : variant === 'input' ? 0.25 : variant === 'disabled' ? 0.5 : 1
  const dotOpacity = !visible ? 0 : hasLabel || variant === 'input' ? 0 : 1

  const ringColor =
    variant === 'power'
      ? '#8FC9FF'
      : isLight
        ? 'rgba(20, 22, 28, 0.78)'
        : 'rgba(255, 92, 58, 0.78)'

  const pillBg =
    variant === 'power'
      ? 'rgba(17, 25, 44, 0.92)'
      : variant === 'play'
        ? 'rgba(255, 92, 58, 0.94)'
        : isLight
          ? 'rgba(20, 22, 28, 0.92)'
          : 'rgba(19, 19, 22, 0.90)'

  const pillText = variant === 'play' ? '#1A0600' : '#F5F3F1'

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[10000] overflow-hidden"
    >
      {/* Inner core dot */}
      <div
        ref={dotRef}
        className="fixed left-0 top-0 -ml-[4px] -mt-[4px] h-[8px] w-[8px] rounded-full transition-opacity duration-150"
        style={{
          opacity: dotOpacity,
          backgroundColor: variant === 'power' ? '#8FC9FF' : '#FF5C3A',
          boxShadow:
            variant === 'power'
              ? '0 0 10px rgba(143, 201, 255, 0.85)'
              : '0 0 10px rgba(255, 92, 58, 0.55)',
          transform: 'translate3d(-100px, -100px, 0)',
        }}
      />

      {/* Trailing acoustic ring / contextual pill (hidden when reducedMotion uses dot only) */}
      {!reducedMotion && (
        <div
          ref={ringRef}
          className="fixed left-0 top-0 -ml-[32px] -mt-[32px] flex h-[64px] w-[64px] items-center justify-center transition-opacity duration-200"
          style={{
            opacity: ringOpacity,
            transform: 'translate3d(-100px, -100px, 0)',
          }}
        >
          <div
            className="flex h-full w-full items-center justify-center rounded-full border transition-[transform,background-color,border-color] duration-200 ease-koda"
            style={{
              transform: `scale(${ringScale})`,
              borderColor: ringColor,
              backgroundColor: hasLabel
                ? pillBg
                : variant === 'link'
                  ? 'rgba(255, 92, 58, 0.12)'
                  : 'transparent',
            }}
          >
            {label && (
              <span
                className="select-none whitespace-nowrap font-display text-[11px] font-bold uppercase tracking-[0.06em]"
                style={{ color: pillText }}
              >
                {label}
              </span>
            )}
          </div>
        </div>
      )}

      {/* Click ripple ring */}
      {!reducedMotion && (
        <div
          ref={rippleRef}
          className="koda-cursor-ripple fixed left-0 top-0 -ml-[18px] -mt-[18px] h-[36px] w-[36px] rounded-full border border-[#FF5C3A]/75 opacity-0"
        />
      )}

      {/* Idle "listening" acoustic pulse */}
      {!reducedMotion && (
        <div
          ref={idleRippleRef}
          className="koda-cursor-idle fixed left-0 top-0 -ml-[18px] -mt-[18px] h-[36px] w-[36px] rounded-full border border-[#FF5C3A]/45 opacity-0"
        />
      )}

      <style jsx global>{`
        .koda-cursor-ripple-active {
          animation: kodaCursorClick 0.48s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .koda-cursor-idle-active {
          animation: kodaCursorIdle 1.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        @keyframes kodaCursorClick {
          0% {
            opacity: 0.75;
            scale: 0.7;
          }
          100% {
            opacity: 0;
            scale: 2.3;
          }
        }

        @keyframes kodaCursorIdle {
          0% {
            opacity: 0.55;
            scale: 0.9;
          }
          100% {
            opacity: 0;
            scale: 2.8;
          }
        }
      `}</style>
    </div>
  )
}
