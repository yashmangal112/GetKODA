'use client'

import { useEffect, useRef, useState } from 'react'
import { kodaContent, type WalkthroughStep } from '@/content/koda'
import { Section } from '@/components/ui/Section'
import { Container } from '@/components/ui/Container'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Reveal } from '@/components/ui/Reveal'
import { PhoneMockup } from '@/components/ui/PhoneMockup'
import LiveTranscriptVisual from '@/components/LiveTranscriptVisual'

export default function Walkthrough() {
  const [activeId, setActiveId] = useState<WalkthroughStep['id']>('place')
  const [viewMode, setViewMode] = useState<'live' | 'app'>('live')
  const stepRefs = useRef<Record<string, HTMLButtonElement | null>>({})

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('data-step-id') as WalkthroughStep['id'] | null
            if (id) setActiveId(id)
          }
        }
      },
      { rootMargin: '-38% 0px -45% 0px', threshold: 0.1 },
    )

    for (const el of Object.values(stepRefs.current)) {
      if (el) observer.observe(el)
    }

    return () => observer.disconnect()
  }, [])

  const currentStep =
    kodaContent.walkthrough.steps.find((s) => s.id === activeId) ?? kodaContent.walkthrough.steps[0]

  const handleStepClick = (id: WalkthroughStep['id']) => {
    setActiveId(id)
    setViewMode(id === 'place' || id === 'transcript' ? 'live' : 'app')
  }

  return (
    <Section id="walkthrough" tone="dark">
      <Container>
        <Reveal>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-3">
              <Eyebrow>{kodaContent.walkthrough.eyebrow}</Eyebrow>
              <h2 className="font-display text-koda-h2 text-koda-text">
                {kodaContent.walkthrough.title}
              </h2>
              <p className="text-sm text-koda-muted sm:text-base">
                {kodaContent.walkthrough.subtitle}
              </p>
            </div>

            <div className="inline-flex w-fit rounded-full border border-koda-border bg-koda-surface p-1">
              <button
                type="button"
                onClick={() => setViewMode('live')}
                aria-pressed={viewMode === 'live'}
                className={`min-h-[36px] rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                  viewMode === 'live'
                    ? 'bg-koda-primary text-koda-on-primary'
                    : 'text-koda-muted hover:text-koda-text'
                }`}
              >
                Live transcript
              </button>
              <button
                type="button"
                onClick={() => {
                  setViewMode('app')
                  if (activeId === 'place') setActiveId('summary')
                }}
                aria-pressed={viewMode === 'app'}
                className={`min-h-[36px] rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                  viewMode === 'app'
                    ? 'bg-koda-primary text-koda-on-primary'
                    : 'text-koda-muted hover:text-koda-text'
                }`}
              >
                App workflow
              </button>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Model-agnostic & workflow steps */}
          <div className="space-y-3.5 lg:col-span-5">
            {kodaContent.walkthrough.steps.map((step) => {
              const active = step.id === activeId
              return (
                <button
                  key={step.id}
                  ref={(el) => {
                    stepRefs.current[step.id] = el
                  }}
                  type="button"
                  data-step-id={step.id}
                  onClick={() => handleStepClick(step.id)}
                  aria-pressed={active}
                  className={`block w-full rounded-koda-md border p-5 text-left transition-all duration-300 ease-koda ${
                    active
                      ? 'border-koda-primary/50 bg-koda-surface shadow-koda-md'
                      : 'border-koda-border bg-koda-surface/50 opacity-75 hover:bg-koda-surface hover:opacity-100'
                  }`}
                >
                  <span className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs font-semibold text-koda-primary-text">
                      {step.stepNumber} · {step.subtitle}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full transition-colors ${
                        active ? 'bg-koda-primary' : 'bg-koda-border-strong'
                      }`}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="mt-1.5 block font-display text-lg font-bold text-koda-text sm:text-xl">
                    {step.title}
                  </span>
                  <span className="mt-1.5 block text-sm leading-relaxed text-koda-muted">
                    {step.description}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Right: Live Hardware + Transcript Stage or Companion App Mockup */}
          <div className="lg:sticky lg:top-24 lg:col-span-7">
            {viewMode === 'live' ? (
              <LiveTranscriptVisual />
            ) : (
              <PhoneMockup
                activeStep={activeId}
                title={currentStep.mockTitle}
                badge={currentStep.mockBadge}
                onSelectStep={(id) => setActiveId(id)}
              />
            )}
          </div>
        </div>
      </Container>
    </Section>
  )
}
