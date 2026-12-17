'use client'

import { useEffect, useRef, useState } from 'react'
import { kodaContent, type ComparisonMiniKind, type DeviceComparisonCard } from '@/content/koda'
import { Section } from '@/components/ui/Section'
import { Container } from '@/components/ui/Container'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Reveal } from '@/components/ui/Reveal'

const CYCLE_ORDER = [0, 3, 1, 4, 2, 5] as const

const SPEAKER_DOTS = [
  { letter: 'A', bg: '#f0733a', delay: '0s' },
  { letter: 'B', bg: '#4f83f5', delay: '.6s' },
  { letter: 'C', bg: '#3fbf8a', delay: '1.2s' },
  { letter: 'D', bg: '#b07af0', delay: '1.8s' },
] as const

const ACTION_CHIPS = [
  { label: 'Follow up', delay: '0s' },
  { label: 'Update docs', delay: '.5s' },
  { label: 'Lock dates', delay: '1s' },
] as const

function CardMiniVisual({ kind }: { kind: ComparisonMiniKind }) {
  switch (kind) {
    case 'speakers':
      return (
        <div className="koda-cmp-mini" aria-hidden="true">
          {SPEAKER_DOTS.map((dot) => (
            <span
              key={dot.letter}
              className="koda-cmp-v"
              style={{ background: dot.bg, animationDelay: dot.delay }}
            >
              {dot.letter}
            </span>
          ))}
        </div>
      )
    case 'transcript':
      return (
        <div className="koda-cmp-mini" aria-hidden="true">
          <span className="koda-cmp-type">Let&apos;s lock the Q4 roadmap.</span>
        </div>
      )
    case 'actions':
      return (
        <div className="koda-cmp-mini" aria-hidden="true">
          {ACTION_CHIPS.map((chip) => (
            <span
              key={chip.label}
              className="koda-cmp-chip koda-cmp-ai"
              style={{ animationDelay: chip.delay }}
            >
              {chip.label}
            </span>
          ))}
        </div>
      )
    case 'privacy':
      return (
        <div className="koda-cmp-mini" aria-hidden="true">
          <div className="koda-cmp-cx">
            <span className="koda-cmp-c1">🔒 9f3a·7c02·d41e·b8</span>
            <span className="koda-cmp-c2">🔒 Board review</span>
          </div>
        </div>
      )
    case 'button':
      return (
        <div className="koda-cmp-mini" aria-hidden="true">
          <span className="koda-cmp-btn" />
          <div className="koda-cmp-pl">
            <span className="koda-cmp-p1">Ready</span>
            <span className="koda-cmp-p2">● Recording</span>
          </div>
        </div>
      )
    case 'devices':
      return (
        <div className="koda-cmp-mini" aria-hidden="true">
          <span className="koda-cmp-chip koda-cmp-st">Laptop</span>
          <span className="koda-cmp-chip koda-cmp-st">Tablet</span>
          <span className="koda-cmp-chip koda-cmp-st">Phone</span>
          <span className="koda-cmp-chip koda-cmp-kd">Koda</span>
        </div>
      )
  }
}

interface ComparisonCardProps {
  card: DeviceComparisonCard
  isActive: boolean
  onActivate: () => void
  onRelease: () => void
}

function ComparisonCard({ card, isActive, onActivate, onRelease }: ComparisonCardProps) {
  return (
    <article
      data-cursor="select"
      data-cursor-surface="light"
      className={`koda-cmp-card ${isActive ? 'on' : ''}`}
      tabIndex={0}
      onMouseEnter={onActivate}
      onMouseLeave={onRelease}
      onFocus={onActivate}
      onBlur={onRelease}
      onClick={onActivate}
    >
      <h3>{card.title}</h3>
      <p>
        <span className="koda-cmp-x">{card.otherLabel}</span>
        <span className="koda-cmp-y">{card.kodaLabel}</span>
      </p>
      <CardMiniVisual kind={card.miniKind} />
    </article>
  )
}

export default function DeviceComparison() {
  const { eyebrow, title, subtitle, deviceImage, deviceAlt, statusLabel, cards, bubbles } =
    kodaContent.deviceComparison

  const [activeId, setActiveId] = useState<number>(0)
  const [bubbleIndex, setBubbleIndex] = useState<number>(0)
  const [isPaused, setIsPaused] = useState<boolean>(false)
  const stepRef = useRef<number>(1)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const bubbleTimer = window.setInterval(() => {
      setBubbleIndex((prev) => (prev + 1) % bubbles.length)
    }, 3200)

    return () => window.clearInterval(bubbleTimer)
  }, [bubbles.length])

  useEffect(() => {
    if (isPaused) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const cycleTimer = window.setInterval(() => {
      const nextId = CYCLE_ORDER[stepRef.current % CYCLE_ORDER.length]
      stepRef.current += 1
      setActiveId(nextId)
    }, 3800)

    return () => window.clearInterval(cycleTimer)
  }, [isPaused])

  const leftCards = cards.filter((card) => card.column === 'left')
  const rightCards = cards.filter((card) => card.column === 'right')
  const activeBubble = bubbles[bubbleIndex] ?? bubbles[0]

  const handleActivate = (id: number) => {
    setIsPaused(true)
    setActiveId(id)
    const orderPos = CYCLE_ORDER.indexOf(id as (typeof CYCLE_ORDER)[number])
    if (orderPos >= 0) {
      stepRef.current = orderPos + 1
    }
  }

  const handleRelease = () => {
    setIsPaused(false)
  }

  return (
    <Section id="how-it-works" tone="dark">
      <Container>
        <Reveal>
          <div className="mx-auto max-w-2xl space-y-3 text-center">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2 className="font-display text-koda-h2 text-koda-text">{title}</h2>
            <p className="mx-auto max-w-[540px] text-sm leading-relaxed text-koda-muted sm:text-base">
              {subtitle}
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={80}>
          <div className="koda-cmp-panel mt-10">
            <div className="koda-cmp-col koda-cmp-col-l">
              {leftCards.map((card) => (
                <ComparisonCard
                  key={card.id}
                  card={card}
                  isActive={activeId === card.id}
                  onActivate={() => handleActivate(card.id)}
                  onRelease={handleRelease}
                />
              ))}
            </div>

            <div className="koda-cmp-mid">
              <div key={bubbleIndex} className="koda-cmp-bubble koda-cmp-sw">
                <b style={{ color: activeBubble.color }}>{activeBubble.speaker}</b>
                <span>{activeBubble.line}</span>
              </div>

              <div className="koda-cmp-stand">
                <span className="koda-cmp-rg" aria-hidden="true" />
                <span className="koda-cmp-rg" aria-hidden="true" />
                <span className="koda-cmp-rg" aria-hidden="true" />
                <img src={deviceImage} alt={deviceAlt} loading="lazy" />
              </div>

              <div className="koda-cmp-status">
                <i aria-hidden="true" />
                <span>{statusLabel}</span>
              </div>
            </div>

            <div className="koda-cmp-col koda-cmp-col-r">
              {rightCards.map((card) => (
                <ComparisonCard
                  key={card.id}
                  card={card}
                  isActive={activeId === card.id}
                  onActivate={() => handleActivate(card.id)}
                  onRelease={handleRelease}
                />
              ))}
            </div>
          </div>
        </Reveal>
      </Container>

      <style jsx global>{`
        .koda-cmp-panel {
          position: relative;
          overflow: hidden;
          border-radius: 30px;
          background: #131316;
          border: 1px solid rgba(255, 255, 255, 0.08);
          padding: 48px 36px;
          display: grid;
          grid-template-columns: 1fr 330px 1fr;
          gap: 28px;
          align-items: center;
          color: #14161c;
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.42);
        }

        .koda-cmp-col {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .koda-cmp-card {
          position: relative;
          background: #ffffff;
          border: 1px solid #e0ded6;
          border-radius: 18px;
          padding: 16px 18px 14px;
          transition:
            border-color 0.3s ease,
            box-shadow 0.3s ease,
            transform 0.3s ease;
          cursor: default;
          outline: none;
        }

        .koda-cmp-card:focus-visible {
          box-shadow:
            0 0 0 2px #ff5c3a,
            0 12px 30px rgba(44, 70, 118, 0.14);
        }

        .koda-cmp-card h3 {
          font-family: var(--font-space-grotesk);
          font-size: 17px;
          font-weight: 700;
          letter-spacing: -0.2px;
          color: #14161c;
          margin: 0;
        }

        .koda-cmp-card p {
          margin: 4px 0 0;
          font-size: 13.5px;
          line-height: 1.45;
          color: #6d6c68;
        }

        .koda-cmp-card p span {
          display: block;
        }

        .koda-cmp-card p .koda-cmp-x {
          color: #8b8a85;
          font-size: 12.5px;
        }

        .koda-cmp-card p .koda-cmp-x::before {
          content: '✕  ';
          color: #c8503f;
          font-weight: 700;
        }

        .koda-cmp-card p .koda-cmp-y {
          color: #14161c;
          font-weight: 500;
          margin-top: 3px;
        }

        .koda-cmp-card p .koda-cmp-y::before {
          content: '✓  ';
          color: #2f8a4e;
          font-weight: 700;
        }

        .koda-cmp-mini {
          display: flex;
          align-items: center;
          gap: 6px;
          height: 28px;
          margin-top: 12px;
        }

        .koda-cmp-card.on {
          border-color: #2c4676;
          box-shadow: 0 12px 30px rgba(44, 70, 118, 0.14);
          transform: translateY(-2px);
        }

        .koda-cmp-card::after {
          content: '';
          position: absolute;
          top: 50%;
          width: 84px;
          height: 1.5px;
          background: #cfccc2;
          transition: background 0.3s ease;
          pointer-events: none;
        }

        .koda-cmp-card::before {
          content: '';
          position: absolute;
          top: 50%;
          width: 7px;
          height: 7px;
          margin-top: -3px;
          border-radius: 50%;
          background: #bdb9ad;
          transition:
            background 0.3s ease,
            transform 0.3s ease;
          z-index: 1;
          pointer-events: none;
        }

        .koda-cmp-col-l .koda-cmp-card::after {
          right: -84px;
        }
        .koda-cmp-col-l .koda-cmp-card::before {
          right: -90px;
        }
        .koda-cmp-col-r .koda-cmp-card::after {
          left: -84px;
        }
        .koda-cmp-col-r .koda-cmp-card::before {
          left: -90px;
        }

        .koda-cmp-card.on::after {
          background: #2c4676;
        }
        .koda-cmp-card.on::before {
          background: #2c4676;
          transform: scale(1.5);
        }

        .koda-cmp-mid {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 22px;
          min-height: 470px;
          justify-content: center;
        }

        .koda-cmp-bubble {
          position: relative;
          z-index: 3;
          width: 290px;
          min-height: 62px;
          background: #ffffff;
          border: 1px solid #e0ded6;
          border-radius: 16px;
          padding: 11px 14px;
          box-shadow: 0 10px 26px rgba(0, 0, 0, 0.07);
          font-size: 14px;
          line-height: 1.4;
          color: #14161c;
        }

        .koda-cmp-bubble b {
          display: block;
          font-size: 11px;
          letter-spacing: 0.03em;
          margin-bottom: 3px;
        }

        .koda-cmp-bubble.koda-cmp-sw {
          animation: kodaCmpSw 0.5s ease;
        }

        @keyframes kodaCmpSw {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: none;
          }
        }

        .koda-cmp-stand {
          position: relative;
          width: 210px;
          display: flex;
          justify-content: center;
        }

        .koda-cmp-stand img {
          position: relative;
          z-index: 2;
          width: 190px;
          height: auto;
          filter: drop-shadow(0 26px 24px rgba(20, 30, 60, 0.3));
          animation: kodaCmpFloat 6s ease-in-out infinite;
        }

        @keyframes kodaCmpFloat {
          50% {
            transform: translateY(-6px);
          }
        }

        .koda-cmp-rg {
          position: absolute;
          left: 50%;
          top: 50%;
          width: 190px;
          height: 190px;
          margin: -95px 0 0 -95px;
          border-radius: 50%;
          border: 1.5px solid rgba(44, 70, 118, 0.3);
          opacity: 0;
          animation: kodaCmpRing 4.2s ease-out infinite;
          z-index: 1;
          pointer-events: none;
        }

        .koda-cmp-rg:nth-child(2) {
          animation-delay: 1.4s;
        }
        .koda-cmp-rg:nth-child(3) {
          animation-delay: 2.8s;
        }

        @keyframes kodaCmpRing {
          0% {
            transform: scale(0.7);
            opacity: 0.7;
          }
          100% {
            transform: scale(2.1);
            opacity: 0;
          }
        }

        .koda-cmp-status {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 12.5px;
          font-weight: 600;
          padding: 7px 14px;
          border-radius: 16px;
          background: #ffffff;
          border: 1px solid #e0ded6;
          color: #14161c;
        }

        .koda-cmp-status i {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #ff4b3e;
          animation: kodaCmpBlink 1.2s ease-in-out infinite;
          display: block;
        }

        @keyframes kodaCmpBlink {
          50% {
            opacity: 0.25;
          }
        }

        .koda-cmp-v {
          width: 26px;
          height: 26px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          font-size: 11px;
          font-weight: 600;
          color: #ffffff;
          opacity: 0.35;
        }

        .koda-cmp-card.on .koda-cmp-v {
          animation: kodaCmpLit 2.4s ease-in-out infinite;
        }

        @keyframes kodaCmpLit {
          0%,
          40%,
          100% {
            opacity: 0.35;
            transform: scale(1);
          }
          15% {
            opacity: 1;
            transform: scale(1.15);
          }
        }

        .koda-cmp-type {
          font-family: 'SF Mono', Menlo, Consolas, monospace;
          font-size: 12.5px;
          width: 0;
          overflow: hidden;
          white-space: nowrap;
          border-right: 2px solid #2c4676;
          padding-right: 2px;
          color: #14161c;
        }

        .koda-cmp-card.on .koda-cmp-type {
          animation: kodaCmpType 3.6s steps(26) infinite;
        }

        @keyframes kodaCmpType {
          0% {
            width: 0;
          }
          60%,
          92% {
            width: 27ch;
          }
          100% {
            width: 0;
          }
        }

        .koda-cmp-chip {
          font-size: 11.5px;
          font-weight: 500;
          padding: 5px 10px;
          border-radius: 13px;
          border: 1px solid #e0ded6;
          color: #6d6c68;
          background: #faf9f5;
          white-space: nowrap;
        }

        .koda-cmp-card.on .koda-cmp-ai {
          animation: kodaCmpChipOk 3.6s ease-in-out infinite;
        }

        @keyframes kodaCmpChipOk {
          0%,
          10% {
            background: #faf9f5;
            color: #6d6c68;
            border-color: #e0ded6;
          }
          30%,
          90% {
            background: #e3f1e4;
            color: #25623a;
            border-color: #b8dcbd;
          }
          100% {
            background: #faf9f5;
          }
        }

        .koda-cmp-cx {
          position: relative;
          height: 28px;
          width: 200px;
          display: flex;
          align-items: center;
          font-size: 12.5px;
        }

        .koda-cmp-cx span {
          position: absolute;
          left: 0;
          white-space: nowrap;
        }

        .koda-cmp-cx .koda-cmp-c1 {
          font-family: 'SF Mono', Menlo, Consolas, monospace;
          color: #2c4676;
        }

        .koda-cmp-cx .koda-cmp-c2 {
          opacity: 0;
          font-weight: 500;
          color: #14161c;
        }

        .koda-cmp-card.on .koda-cmp-c1 {
          animation: kodaCmpFadeOut 3.4s ease-in-out infinite;
        }

        .koda-cmp-card.on .koda-cmp-c2 {
          animation: kodaCmpFadeIn 3.4s ease-in-out infinite;
        }

        @keyframes kodaCmpFadeOut {
          0%,
          40% {
            opacity: 1;
          }
          50%,
          90% {
            opacity: 0;
          }
          100% {
            opacity: 1;
          }
        }

        @keyframes kodaCmpFadeIn {
          0%,
          40% {
            opacity: 0;
          }
          50%,
          90% {
            opacity: 1;
          }
          100% {
            opacity: 0;
          }
        }

        .koda-cmp-btn {
          width: 26px;
          height: 26px;
          border-radius: 50%;
          background: #2c4676;
          box-shadow: 0 3px 0 #1d3052;
          display: inline-block;
        }

        .koda-cmp-card.on .koda-cmp-btn {
          animation: kodaCmpPress 3.4s ease-in-out infinite;
        }

        @keyframes kodaCmpPress {
          0%,
          100% {
            transform: none;
            box-shadow: 0 3px 0 #1d3052;
          }
          18%,
          30% {
            transform: translateY(3px);
            box-shadow: 0 0 0 #1d3052;
          }
        }

        .koda-cmp-pl {
          position: relative;
          height: 20px;
          width: 120px;
          font-size: 12.5px;
          font-weight: 600;
          color: #14161c;
        }

        .koda-cmp-pl span {
          position: absolute;
          left: 0;
          top: 1px;
          white-space: nowrap;
        }

        .koda-cmp-pl .koda-cmp-p2 {
          opacity: 0;
          color: #d33a2c;
        }

        .koda-cmp-card.on .koda-cmp-p1 {
          animation: kodaCmpFadeOut 3.4s infinite;
        }

        .koda-cmp-card.on .koda-cmp-p2 {
          animation: kodaCmpFadeIn 3.4s infinite;
        }

        .koda-cmp-st,
        .koda-cmp-kd {
          transition: all 0.4s ease;
        }

        .koda-cmp-card.on .koda-cmp-st {
          text-decoration: line-through;
          opacity: 0.55;
        }

        .koda-cmp-card.on .koda-cmp-kd {
          background: #2c4676;
          color: #ffffff;
          border-color: #2c4676;
        }

        @media (max-width: 980px) {
          .koda-cmp-panel {
            grid-template-columns: 1fr;
            padding: 32px 18px;
          }
          .koda-cmp-mid {
            order: -1;
            min-height: 0;
          }
          .koda-cmp-card::after,
          .koda-cmp-card::before {
            display: none;
          }
          .koda-cmp-col {
            gap: 12px;
          }
          .koda-cmp-stand {
            margin: 10px 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .koda-cmp-panel *,
          .koda-cmp-panel *::before,
          .koda-cmp-panel *::after {
            animation: none !important;
          }
          .koda-cmp-type {
            width: 27ch;
          }
        }
      `}</style>
    </Section>
  )
}
