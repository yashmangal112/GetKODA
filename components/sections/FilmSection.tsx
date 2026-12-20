'use client'

import { useEffect, useState } from 'react'
import { kodaContent } from '@/content/koda'
import { Section } from '@/components/ui/Section'
import { Container } from '@/components/ui/Container'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Reveal } from '@/components/ui/Reveal'
import { Modal } from '@/components/ui/Modal'

export default function FilmSection() {
  const [open, setOpen] = useState(false)
  const [videoReady, setVideoReady] = useState(false)

  useEffect(() => {
    const onOpen = () => {
      setVideoReady(false)
      setOpen(true)
    }
    window.addEventListener('koda:open-film', onOpen)
    return () => window.removeEventListener('koda:open-film', onOpen)
  }, [])

  const openModal = () => {
    setVideoReady(false)
    setOpen(true)
  }

  return (
    <Section id="film" tone="dark-elevated">
      <Container>
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-xl space-y-2.5">
                <Eyebrow>{kodaContent.film.eyebrow}</Eyebrow>
                <h2 className="font-display text-koda-h2 text-koda-text">
                  {kodaContent.film.title}
                </h2>
                <p className="text-sm text-koda-muted sm:text-base">{kodaContent.film.subtitle}</p>
              </div>
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-koda-border bg-koda-surface-2 px-3.5 py-1.5 text-xs font-medium text-koda-muted">
                <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                  movie
                </span>
                {kodaContent.film.durationLabel}
              </span>
            </div>
          </Reveal>

          <Reveal delayMs={100}>
            <div
              data-cursor="play"
              onClick={openModal}
              className="group relative mt-7 cursor-pointer overflow-hidden rounded-koda-lg border border-white/10 bg-[#0A0B0F] shadow-koda-lg"
            >
              <div className="relative aspect-video w-full overflow-hidden">
                {/* Cinematic studio lighting backdrop */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(58% 72% at 68% 48%, rgba(255, 92, 58, 0.24) 0%, rgba(27, 42, 74, 0.44) 44%, #090A0E 82%)',
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-25"
                  style={{
                    backgroundImage:
                      'linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)',
                    backgroundSize: '56px 56px',
                    maskImage: 'radial-gradient(circle at 60% 50%, black 25%, transparent 78%)',
                    WebkitMaskImage:
                      'radial-gradient(circle at 60% 50%, black 25%, transparent 78%)',
                  }}
                />

                {/* Viewfinder corner ticks */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-5 top-5 h-5 w-5 border-l-2 border-t-2 border-white/25 sm:left-7 sm:top-7"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-5 top-5 h-5 w-5 border-r-2 border-t-2 border-white/25 sm:right-7 sm:top-7"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-5 left-5 h-5 w-5 border-b-2 border-l-2 border-white/25 sm:bottom-7 sm:left-7"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-5 right-5 h-5 w-5 border-b-2 border-r-2 border-white/25 sm:bottom-7 sm:right-7"
                />

                {/* Acoustic rings + Real KODA Hardware on right */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-[6%] flex w-[48%] items-center justify-center sm:right-[8%] sm:w-[42%]"
                >
                  <span className="absolute h-[54%] aspect-square rounded-full border border-[#FF5C3A]/30 transition-transform duration-700 ease-koda group-hover:scale-110" />
                  <span className="absolute h-[78%] aspect-square rounded-full border border-[#FF5C3A]/15 transition-transform duration-700 ease-koda group-hover:scale-105" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/koda-device-live.png"
                    alt={kodaContent.film.posterAlt}
                    className="relative z-10 h-[66%] w-auto -rotate-6 object-contain drop-shadow-[0_28px_42px_rgba(0,0,0,0.78)] transition-transform duration-700 ease-koda group-hover:-rotate-3 group-hover:scale-[1.04]"
                  />
                </div>

                {/* Editorial left title lockup (visible cleanly alongside hardware) */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#090A0E]/92 via-[#090A0E]/55 to-transparent" />
                <div className="pointer-events-none relative z-10 flex h-full flex-col justify-between p-6 sm:p-10">
                  <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A7A3A0]">
                    <span className="h-1.5 w-1.5 rounded-full bg-koda-primary" aria-hidden="true" />
                    <span>Launch Film · 00:10</span>
                  </div>

                  <div className="max-w-md space-y-2 sm:space-y-3">
                    <div className="koda-wordmark text-sm font-bold text-white/80 sm:text-base">
                      KOD<span className="accent">A</span>
                    </div>
                    <p className="font-display text-2xl font-bold leading-[1.08] tracking-tight text-white sm:text-4xl lg:text-[42px]">
                      Your meetings,
                      <br />
                      finally useful.
                    </p>
                    <p className="text-xs font-medium text-[#B8C4DA] sm:text-sm">
                      Place it. Talk. Done.
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-4 text-xs text-white/70">
                    <span className="font-display font-semibold text-white">
                      {kodaContent.film.videoTitle}
                    </span>
                    <span className="hidden font-mono text-[11px] text-white/55 sm:inline">
                      75 × 52 × 5.5 MM · 12 MICS
                    </span>
                  </div>
                </div>

                {/* Centered tactile Play button */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    openModal()
                  }}
                  aria-label="Play Introducing KODA film"
                  className="absolute left-1/2 top-1/2 z-20 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-koda-primary text-koda-on-primary shadow-[0_0_36px_rgba(255,92,58,0.55)] transition-transform duration-300 ease-koda group-hover:scale-110 active:scale-95 sm:h-20 sm:w-20"
                >
                  <span
                    className="material-symbols-outlined text-[34px]"
                    style={{ fontVariationSettings: '"FILL" 1' }}
                    aria-hidden="true"
                  >
                    play_arrow
                  </span>
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>

      <Modal open={open} onClose={() => setOpen(false)} title={kodaContent.film.videoTitle}>
        {open ? (
          <div className="relative overflow-hidden rounded-koda-md border border-koda-border bg-[#090A0E]">
            {!videoReady && (
              <div
                aria-live="polite"
                className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 bg-[#090A0E]/95"
                style={{
                  background:
                    'radial-gradient(55% 65% at 50% 50%, rgba(255, 92, 58, 0.16) 0%, rgba(27, 42, 74, 0.28) 48%, #090A0E 85%)',
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/koda-device-live.png"
                  alt=""
                  className="h-28 w-auto object-contain opacity-90 drop-shadow-[0_20px_30px_rgba(0,0,0,0.75)] sm:h-36"
                />
                <div className="flex items-center gap-2.5 text-xs font-medium tracking-wide text-koda-muted">
                  <span
                    className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/20 border-t-koda-primary"
                    aria-hidden="true"
                  />
                  <span>Loading launch film…</span>
                </div>
              </div>
            )}

            <video
              src={kodaContent.film.videoSrc}
              controls
              autoPlay
              playsInline
              onLoadedData={() => setVideoReady(true)}
              onCanPlay={() => setVideoReady(true)}
              className="aspect-video w-full bg-[#090A0E] object-cover"
            />
          </div>
        ) : null}
      </Modal>
    </Section>
  )
}
