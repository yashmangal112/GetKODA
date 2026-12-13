'use client'

import { useEffect, useState } from 'react'
import { kodaContent } from '@/content/koda'
import { Section } from '@/components/ui/Section'
import { Container } from '@/components/ui/Container'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Reveal } from '@/components/ui/Reveal'
import { Modal } from '@/components/ui/Modal'
import { PlaceholderBadge } from '@/components/ui/PlaceholderBadge'

export default function FilmSection() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onOpen = () => setOpen(true)
    window.addEventListener('koda:open-film', onOpen)
    return () => window.removeEventListener('koda:open-film', onOpen)
  }, [])

  return (
    <Section id="film" tone="dark-elevated">
      <Container>
        <Reveal>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <Eyebrow>{kodaContent.film.eyebrow}</Eyebrow>
                <PlaceholderBadge show={kodaContent.film.isPlaceholder} label="placeholder film" />
              </div>
              <h2 className="font-display text-koda-h2 text-koda-text">{kodaContent.film.title}</h2>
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
          <div className="group relative mt-7 overflow-hidden rounded-koda-lg border border-koda-border bg-koda-device-navy shadow-koda-lg">
            <div className="relative aspect-video w-full overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={kodaContent.film.posterSrc}
                alt={kodaContent.film.posterAlt}
                className="h-full w-full object-cover transition-transform duration-700 ease-koda group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent"
              />

              <button
                type="button"
                onClick={() => setOpen(true)}
                aria-label="Play Introducing KODA film"
                className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-koda-primary text-koda-on-primary shadow-koda-glow transition-transform duration-300 ease-koda hover:scale-110 active:scale-95 sm:h-20 sm:w-20"
              >
                <span
                  className="material-symbols-outlined text-[34px]"
                  style={{ fontVariationSettings: '"FILL" 1' }}
                  aria-hidden="true"
                >
                  play_arrow
                </span>
              </button>

              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 p-5 text-white sm:p-6">
                <div>
                  <p className="font-display text-base font-semibold sm:text-lg">
                    {kodaContent.film.videoTitle}
                  </p>
                  <p className="text-xs text-white/75">Watch the hardware preview</p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>

      <Modal open={open} onClose={() => setOpen(false)} title={kodaContent.film.videoTitle}>
        <div className="relative flex aspect-video w-full flex-col items-center justify-center overflow-hidden rounded-koda-md border border-koda-border bg-koda-device-navy p-6 text-center text-koda-on-navy">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              background:
                'radial-gradient(circle at 50% 50%, rgba(255,92,58,0.35), transparent 65%)',
            }}
          />
          <span
            className="material-symbols-outlined relative z-10 text-[48px] text-koda-primary"
            aria-hidden="true"
          >
            smart_display
          </span>
          <p className="relative z-10 mt-3 font-display text-lg font-semibold">Video Player Slot</p>
          <p className="relative z-10 mt-2 max-w-md text-xs text-koda-on-navy-muted sm:text-sm">
            {kodaContent.film.videoPlaceholderNotice}
          </p>
        </div>
      </Modal>
    </Section>
  )
}
