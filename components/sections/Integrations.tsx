'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { kodaContent } from '@/content/koda'
import { Section } from '@/components/ui/Section'
import { Container } from '@/components/ui/Container'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Card } from '@/components/ui/Card'
import { Reveal } from '@/components/ui/Reveal'

export default function Integrations() {
  const [selectedId, setSelectedId] = useState(kodaContent.integrations.nodes[0].id)
  const selected =
    kodaContent.integrations.nodes.find((n) => n.id === selectedId) ??
    kodaContent.integrations.nodes[0]

  return (
    <Section id="integrations" tone="dark-elevated">
      <Container>
        <Reveal>
          <div className="mx-auto max-w-2xl space-y-3 text-center">
            <Eyebrow>{kodaContent.integrations.eyebrow}</Eyebrow>
            <h2 className="font-display text-koda-h2 text-koda-text">
              {kodaContent.integrations.title}
            </h2>
            <p className="text-sm text-koda-muted sm:text-base">
              {kodaContent.integrations.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="mt-10">
          <Card className="relative overflow-hidden p-6 sm:p-8" surface="glass">
            <style>{`
              @keyframes kodaPulseFlow {
                0% { stroke-dashoffset: 180; }
                100% { stroke-dashoffset: 0; }
              }
              @media (prefers-reduced-motion: no-preference) {
                .koda-flow-pulse {
                  animation: kodaPulseFlow 2.8s linear infinite;
                }
              }
            `}</style>

            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              {/* Source: Actual KODA Hardware Device */}
              <div className="relative flex flex-col items-center justify-center py-2 lg:col-span-4">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(255, 92, 58, 0.25) 0%, rgba(27, 42, 74, 0.18) 55%, transparent 75%)',
                  }}
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={kodaContent.integrations.deviceImage}
                  alt={kodaContent.integrations.deviceAlt}
                  className="relative z-10 h-auto w-44 drop-shadow-[0_24px_38px_rgba(0,0,0,0.65)] sm:w-52"
                />
              </div>

              {/* SVG Convergence Lines — drawn smoothly on scroll */}
              <div className="hidden lg:col-span-3 lg:block" aria-hidden="true">
                <svg viewBox="0 0 240 280" className="h-64 w-full overflow-visible">
                  {[28, 74, 120, 166, 212, 256].map((y, idx) => {
                    const path = `M 0 140 C 110 140, 130 ${y}, 240 ${y}`
                    const isSelected = kodaContent.integrations.nodes[idx]?.id === selectedId
                    return (
                      <g key={y}>
                        <motion.path
                          d={path}
                          fill="none"
                          stroke={isSelected ? 'rgba(255, 92, 58, 0.45)' : 'var(--koda-border-strong)'}
                          strokeWidth={isSelected ? '2' : '1.5'}
                          initial={{ pathLength: 0, opacity: 0.25 }}
                          whileInView={{ pathLength: 1, opacity: 1 }}
                          viewport={{ once: true, amount: 0.35 }}
                          transition={{
                            duration: 0.9,
                            delay: idx * 0.08,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                        />
                        <path
                          d={path}
                          fill="none"
                          stroke="#FF5C3A"
                          strokeWidth={isSelected ? '3' : '2'}
                          strokeDasharray="16 164"
                          strokeLinecap="round"
                          className="koda-flow-pulse"
                          style={{ animationDelay: `${idx * 0.35}s` }}
                        />
                      </g>
                    )
                  })}
                </svg>
              </div>

              {/* Destination Stack + Extended Ecosystem Strip */}
              <div className="space-y-3 lg:col-span-5">
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2">
                  {kodaContent.integrations.nodes.map((node) => {
                    const active = node.id === selectedId
                    return (
                      <button
                        key={node.id}
                        type="button"
                        data-cursor="select"
                        onClick={() => setSelectedId(node.id)}
                        aria-pressed={active}
                        className={`flex flex-col items-start rounded-koda-sm border p-3.5 text-left transition-all duration-200 ${
                          active
                            ? 'border-koda-primary bg-koda-primary-soft shadow-koda-sm'
                            : 'border-koda-border bg-koda-surface hover:bg-koda-surface-2'
                        }`}
                      >
                        <span className="flex w-full items-center justify-between gap-2">
                          <span
                            className={`material-symbols-outlined text-[20px] ${
                              active ? 'text-koda-primary-text' : 'text-koda-text'
                            }`}
                            aria-hidden="true"
                          >
                            {node.icon}
                          </span>
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              active ? 'bg-koda-primary' : 'bg-white/20'
                            }`}
                            aria-hidden="true"
                          />
                        </span>
                        <span className="mt-2 block font-display text-sm font-bold text-koda-text">
                          {node.name}
                        </span>
                        <span className="block text-[11px] text-koda-muted">{node.category}</span>
                      </button>
                    )
                  })}
                </div>

                {/* Expanding app ecosystem */}
                <div className="flex flex-wrap items-center gap-1.5 rounded-koda-sm border border-dashed border-koda-border-strong bg-koda-surface/60 px-3.5 py-2.5">
                  <span className="mr-1 text-[11px] font-semibold uppercase tracking-wider text-koda-muted">
                    Expanding to
                  </span>
                  {kodaContent.integrations.moreStack.map((item) => (
                    <span
                      key={item}
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                        item.startsWith('+')
                          ? 'bg-koda-primary-soft text-koda-primary-text'
                          : 'bg-koda-surface-2 text-koda-muted'
                      }`}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-col items-start justify-between gap-3 rounded-koda-sm border border-koda-border bg-koda-surface-2/80 px-4 py-3 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2 text-xs font-medium text-koda-text">
                <span className="h-2 w-2 rounded-full bg-koda-primary" aria-hidden="true" />
                <span>
                  Sample sync to <strong>{selected.name}</strong>:
                </span>
                <span className="text-koda-muted">{selected.syncExample}</span>
              </div>
              <span className="text-[11px] font-medium text-koda-muted">
                Syncs automatically after every conversation
              </span>
            </div>
          </Card>
        </div>
      </Container>
    </Section>
  )
}
