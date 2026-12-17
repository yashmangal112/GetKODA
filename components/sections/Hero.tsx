'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { kodaContent } from '@/content/koda'
import { Container } from '@/components/ui/Container'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Button } from '@/components/ui/Button'
import KodaViewerClient from '@/components/three/KodaViewerClient'

const HERO_EASE = [0.16, 1, 0.3, 1] as const

function MaskedWord({
  children,
  delay,
  ready,
}: {
  children: React.ReactNode
  delay: number
  ready: boolean
}) {
  return (
    <span className="inline-block overflow-hidden align-bottom">
      <motion.span
        className="inline-block"
        initial={{ y: '108%', opacity: 0 }}
        animate={ready ? { y: '0%', opacity: 1 } : { y: '108%', opacity: 0 }}
        transition={{ duration: 0.72, delay, ease: HERO_EASE }}
      >
        {children}
      </motion.span>
    </span>
  )
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const manualPowerRef = useRef(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 })
  const [listening, setListening] = useState(false)
  const [introReady, setIntroReady] = useState(false)

  useEffect(() => {
    const loaderEl = document.getElementById('koda-loader')
    if (!loaderEl || window.__kodaIntroDone) {
      setIntroReady(true)
      return
    }

    const onReady = () => setIntroReady(true)
    window.addEventListener('koda:intro-ready', onReady, { once: true })
    const safetyTimer = window.setTimeout(() => setIntroReady(true), 5400)

    return () => {
      window.removeEventListener('koda:intro-ready', onReady)
      window.clearTimeout(safetyTimer)
    }
  }, [])

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    let raf = 0

    const updateScroll = () => {
      raf = 0
      const el = sectionRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const total = Math.max(rect.height, 1)
      const p = Math.min(Math.max(-rect.top / total, 0), 1)
      if (!mq.matches) {
        setScrollProgress(p)
      }

      // Signature scroll trigger: power on KODA as user scrolls into the device stage
      if (!manualPowerRef.current) {
        if (p >= 0.16) setListening(true)
        else if (p < 0.08) setListening(false)
      }
    }

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(updateScroll)
    }

    updateScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const r = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - r.left) / r.width - 0.5) * 14
    const y = ((e.clientY - r.top) / r.height - 0.5) * 10
    setPointerOffset({ x, y })
  }

  const handleManualListening = (next: boolean) => {
    manualPowerRef.current = true
    setListening(next)
  }

  const openFilmModal = () => {
    window.dispatchEvent(new CustomEvent('koda:open-film'))
  }

  const line1Words = kodaContent.hero.headlineLine1.split(' ')
  const suffixWords = kodaContent.hero.headlineSuffix.split(' ')

  return (
    <section
      id="overview"
      ref={sectionRef}
      className="koda-hero-mesh relative overflow-x-clip bg-koda-bg pb-16 pt-28 text-koda-text sm:pb-20 sm:pt-36"
    >
      <Container className="relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={introReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.6, ease: HERO_EASE }}
          >
            <Eyebrow>{kodaContent.hero.eyebrow}</Eyebrow>
          </motion.div>

          <h1 className="mt-4 font-display text-koda-display text-koda-text">
            {line1Words.map((word, idx) => (
              <span key={`l1-${idx}`}>
                <MaskedWord ready={introReady} delay={0.05 + idx * 0.08}>
                  {word}
                </MaskedWord>{' '}
              </span>
            ))}
            <MaskedWord ready={introReady} delay={0.05 + line1Words.length * 0.08}>
              <span className="koda-wordmark">
                KOD
                <motion.span
                  className="accent inline-block"
                  initial={{ opacity: 0.45 }}
                  animate={introReady ? { opacity: 1 } : { opacity: 0.45 }}
                  transition={{ duration: 0.6, delay: 0.46, ease: HERO_EASE }}
                >
                  A
                </motion.span>
              </span>
            </MaskedWord>{' '}
            {suffixWords.map((word, idx) => (
              <span key={`sf-${idx}`}>
                <MaskedWord
                  ready={introReady}
                  delay={0.05 + (line1Words.length + 1 + idx) * 0.08}
                >
                  <span className={idx === suffixWords.length - 1 ? 'text-white' : undefined}>
                    {word}
                  </span>
                </MaskedWord>
                {idx < suffixWords.length - 1 ? ' ' : ''}
              </span>
            ))}
          </h1>

          <motion.p
            className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-koda-muted sm:text-base"
            initial={{ opacity: 0, y: 16 }}
            animate={introReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.7, delay: 0.34, ease: HERO_EASE }}
          >
            {kodaContent.hero.subhead}
          </motion.p>

          <motion.div
            className="mt-7 flex flex-wrap items-center justify-center gap-3"
            initial={{ opacity: 0, y: 16 }}
            animate={introReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.7, delay: 0.42, ease: HERO_EASE }}
          >
            <Button href="#reserve" size="md" magnetic>
              <span>{kodaContent.hero.primaryCta}</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_forward
              </span>
            </Button>
            <Button variant="secondary" size="md" onClick={openFilmModal} data-cursor="play">
              <span className="material-symbols-outlined text-[18px] text-koda-primary-text" aria-hidden="true">
                play_circle
              </span>
              <span>{kodaContent.hero.secondaryCta}</span>
            </Button>
          </motion.div>

          <motion.ul
            className="mt-6 flex flex-wrap items-center justify-center gap-2"
            initial={{ opacity: 0, y: 14 }}
            animate={introReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.7, delay: 0.5, ease: HERO_EASE }}
          >
            {kodaContent.hero.trustChips.map((chip) => (
              <li
                key={chip.id}
                className="inline-flex items-center gap-1.5 rounded-full border border-koda-border bg-koda-surface/85 px-3 py-1 text-xs font-medium text-koda-text"
              >
                <span
                  className="material-symbols-outlined text-[14px] text-koda-primary-text"
                  aria-hidden="true"
                >
                  {chip.icon}
                </span>
                <span>{chip.label}</span>
              </li>
            ))}
          </motion.ul>
        </div>

        {/* 3D Device Hero Stage */}
        <motion.div
          onPointerMove={handlePointerMove}
          onPointerLeave={() => setPointerOffset({ x: 0, y: 0 })}
          className="relative mx-auto mt-10 max-w-5xl sm:mt-12"
          initial={{ opacity: 0, y: 28, scale: 0.985 }}
          animate={
            introReady
              ? { opacity: 1, y: 0, scale: 1 }
              : { opacity: 0, y: 28, scale: 0.985 }
          }
          transition={{ duration: 0.85, delay: 0.45, ease: HERO_EASE }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl transition-opacity duration-500"
            style={{
              background: listening
                ? 'radial-gradient(circle, rgba(143, 201, 255, 0.30) 0%, rgba(255, 92, 58, 0.24) 45%, transparent 72%)'
                : 'radial-gradient(circle, rgba(255, 92, 58, 0.22) 0%, rgba(27, 42, 74, 0.14) 50%, transparent 74%)',
            }}
          />

          <div className="koda-glass relative overflow-hidden rounded-koda-lg p-3 shadow-koda-lg sm:p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-koda-border px-2 pb-2.5 sm:px-3">
              <div className="flex items-center gap-2 text-xs font-medium text-koda-muted">
                <span
                  className={`h-2 w-2 rounded-full transition-colors duration-300 ${
                    listening ? 'bg-koda-glow shadow-[0_0_8px_#8FC9FF]' : 'bg-koda-primary'
                  }`}
                  aria-hidden="true"
                />
                <span>
                  {listening
                    ? 'Listening active — 12 mics & "A" groove illuminated'
                    : 'Drag to orbit · Press the power edge to test listening'}
                </span>
              </div>

              <button
                type="button"
                data-cursor="power"
                onClick={() => handleManualListening(!listening)}
                aria-pressed={listening}
                className="inline-flex min-h-[32px] items-center gap-1.5 rounded-full border border-koda-border-strong bg-koda-surface px-3 py-1 text-xs font-semibold text-koda-text transition-colors hover:bg-koda-surface-2"
              >
                <span className="material-symbols-outlined text-[15px] text-koda-primary-text" aria-hidden="true">
                  power_settings_new
                </span>
                <span>{listening ? 'Stop demo' : 'Test listening'}</span>
              </button>
            </div>

            <div
              data-cursor="drag-3d"
              className="relative aspect-[4/3] w-full transition-transform duration-300 ease-koda sm:aspect-[16/9]"
              style={{
                transform: `translate3d(${pointerOffset.x * 0.4}px, ${pointerOffset.y * 0.4}px, 0)`,
              }}
            >
              <KodaViewerClient
                scrollProgress={scrollProgress}
                listening={listening}
                onListeningChange={handleManualListening}
              />
            </div>

            <div className="mt-1 grid grid-cols-1 divide-y divide-koda-border border-t border-koda-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {kodaContent.hero.orbitChips.map((chip) => (
                <div
                  key={chip.id}
                  className="flex items-center justify-between px-4 py-2.5 text-xs"
                >
                  <span className="font-display font-semibold text-koda-text">{chip.label}</span>
                  <span className="text-koda-muted">{chip.detail}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
