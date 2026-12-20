'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { kodaContent } from '@/content/koda'
import { Container } from '@/components/ui/Container'
import { Eyebrow } from '@/components/ui/Eyebrow'
import AllMeetingsVisual from '@/components/AllMeetingsVisual'
import LiveTranscriptVisual from '@/components/LiveTranscriptVisual'
import ActionItemsVisual from '@/components/ActionItemsVisual'
import AskKodaVisual from '@/components/AskKodaVisual'

const EASE = [0.16, 1, 0.3, 1] as const

export default function Walkthrough() {
  const sectionRef = useRef<HTMLElement>(null)
  const runwayRef = useRef<HTMLDivElement>(null)
  const [stepState, setStepState] = useState<{ index: number; dir: 1 | -1 }>({
    index: 0,
    dir: 1,
  })
  const [inView, setInView] = useState(false)

  const inViewRef = useRef(false)
  const activeIndexRef = useRef(0)

  useEffect(() => {
    activeIndexRef.current = stepState.index
  }, [stepState.index])

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = Boolean(entries[0]?.isIntersecting)
        inViewRef.current = visible
        setInView(visible)
      },
      { threshold: 0.12 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end end'],
  })

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const nextIndex = Math.min(3, Math.max(0, Math.floor(latest * 4)))
    setStepState((prev) =>
      prev.index === nextIndex
        ? prev
        : { index: nextIndex, dir: nextIndex > prev.index ? 1 : -1 },
    )
  })

  const steps = kodaContent.walkthrough.steps
  const activeStep = steps[stepState.index] ?? steps[0]

  const scrollToOffset = useCallback((target: number | HTMLElement, duration = 0.95) => {
    if (window.__kodaScrollTo) {
      window.__kodaScrollTo(target, { duration })
      return
    }
    const top =
      typeof target === 'number'
        ? target
        : target.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top, behavior: 'smooth' })
  }, [])

  const handleStepSelect = useCallback(
    (idx: number) => {
      if (window.innerWidth < 1024 || !runwayRef.current) {
        setStepState((prev) => ({
          index: idx,
          dir: idx >= prev.index ? 1 : -1,
        }))
        return
      }
      const runway = runwayRef.current
      const top = runway.getBoundingClientRect().top + window.scrollY
      const travel = Math.max(runway.offsetHeight - window.innerHeight, 1)
      const targetProgress = (idx + 0.35) / steps.length
      scrollToOffset(top + travel * targetProgress, 0.95)
    },
    [scrollToOffset, steps.length],
  )

  const handleCycleComplete = useCallback(
    (completedIdx: number) => {
      if (!inViewRef.current || activeIndexRef.current !== completedIdx) return

      if (completedIdx < steps.length - 1) {
        handleStepSelect(completedIdx + 1)
        return
      }

      // Finished last screen (Ask KODA): gently scroll onward toward Integrations
      const nextSection = document.getElementById('integrations')
      if (nextSection) {
        scrollToOffset(nextSection, 1.05)
      } else if (runwayRef.current) {
        const endTop =
          runwayRef.current.getBoundingClientRect().top +
          window.scrollY +
          runwayRef.current.offsetHeight
        scrollToOffset(endTop, 1.05)
      }
    },
    [handleStepSelect, scrollToOffset, steps.length],
  )

  return (
    <section
      id="walkthrough"
      ref={sectionRef}
      className="relative border-t border-white/[0.06] bg-koda-bg text-koda-text"
    >
      <div ref={runwayRef} className="relative lg:h-[380vh]">
        <div className="py-12 sm:py-16 lg:sticky lg:top-0 lg:flex lg:h-screen lg:items-center lg:py-3">
          <Container className="w-full">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Left side: Headline + single middle-centered step with animated counter */}
              <div className="flex flex-col justify-center lg:col-span-5">
                <div className="space-y-2.5">
                  <Eyebrow>{kodaContent.walkthrough.eyebrow}</Eyebrow>
                  <h2 className="font-display text-koda-h2 text-koda-text">
                    {kodaContent.walkthrough.title}
                  </h2>
                  <p className="text-sm text-koda-muted sm:text-base">
                    {kodaContent.walkthrough.subtitle}
                  </p>
                </div>

                <div className="mt-10 border-t border-white/[0.08] pt-8 sm:mt-12 sm:pt-10">
                  {/* Counter + clickable segment track */}
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-baseline gap-1.5 tabular-nums">
                      <div className="relative h-[56px] overflow-hidden">
                        <AnimatePresence mode="wait" initial={false}>
                          <motion.span
                            key={stepState.index}
                            initial={{ y: stepState.dir * 28, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: stepState.dir * -28, opacity: 0 }}
                            transition={{ duration: 0.28, ease: EASE }}
                            className="inline-block font-display text-5xl font-bold leading-none text-koda-primary"
                          >
                            {stepState.index + 1}.
                          </motion.span>
                        </AnimatePresence>
                      </div>
                      <span className="font-mono text-sm text-koda-muted">/ 4</span>
                    </div>

                    <div className="flex items-center gap-2" role="tablist" aria-label="Walkthrough steps">
                      {steps.map((s, idx) => {
                        const isActive = idx === stepState.index
                        return (
                          <button
                            key={s.id}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            aria-label={`Step ${idx + 1}: ${s.title}`}
                            onClick={() => handleStepSelect(idx)}
                            className="group py-2 focus-visible:outline-none"
                          >
                            <span
                              className={`block h-[3px] rounded-full transition-all duration-300 ${
                                isActive
                                  ? 'w-9 bg-koda-primary'
                                  : 'w-5 bg-white/20 group-hover:bg-white/45'
                              }`}
                            />
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {/* Single active step copy (swaps cleanly 1->4 & 4->1) */}
                  <div className="relative mt-6 min-h-[140px]">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={activeStep.id}
                        initial={{ y: stepState.dir * 22, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: stepState.dir * -22, opacity: 0 }}
                        transition={{ duration: 0.32, ease: EASE }}
                        className="space-y-2.5"
                      >
                        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-koda-primary-text">
                          {activeStep.subtitle}
                        </p>
                        <h3 className="font-display text-2xl font-bold tracking-tight text-koda-text sm:text-3xl">
                          {activeStep.title}
                        </h3>
                        <p className="max-w-md text-sm leading-relaxed text-koda-muted sm:text-base">
                          {activeStep.description}
                        </p>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>

              {/* Right side: All 4 screens kept mounted & paused when inactive so switching never resets progress */}
              <div className="lg:col-span-7">
                <div className="relative mx-auto h-[70vh] w-full sm:h-[78vh] lg:h-[calc(100vh-24px)]">
                  {[
                    <AllMeetingsVisual
                      key="meetings"
                      className="h-full w-full"
                      active={inView && stepState.index === 0}
                      onCycleComplete={() => handleCycleComplete(0)}
                    />,
                    <LiveTranscriptVisual
                      key="transcript"
                      className="h-full w-full"
                      active={inView && stepState.index === 1}
                      onCycleComplete={() => handleCycleComplete(1)}
                    />,
                    <ActionItemsVisual
                      key="actions"
                      className="h-full w-full"
                      active={inView && stepState.index === 2}
                      onCycleComplete={() => handleCycleComplete(2)}
                    />,
                    <AskKodaVisual
                      key="ask"
                      className="h-full w-full"
                      active={inView && stepState.index === 3}
                      onCycleComplete={() => handleCycleComplete(3)}
                    />,
                  ].map((node, idx) => {
                    const isActive = stepState.index === idx
                    const relDir = idx < stepState.index ? -1 : idx > stepState.index ? 1 : 0
                    return (
                      <div
                        key={steps[idx]?.id ?? idx}
                        aria-hidden={!isActive}
                        className="absolute inset-0 h-full w-full transition-[opacity,transform] duration-500 ease-koda"
                        style={{
                          opacity: isActive ? 1 : 0,
                          transform: `translate3d(0, ${relDir * 18}px, 0) scale(${isActive ? 1 : 0.98})`,
                          pointerEvents: isActive ? 'auto' : 'none',
                          zIndex: isActive ? 2 : 1,
                        }}
                      >
                        {node}
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </Container>
        </div>
      </div>
    </section>
  )
}
