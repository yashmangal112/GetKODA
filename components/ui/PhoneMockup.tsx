'use client'

type PhoneMockupStepId = 'place' | 'transcript' | 'summary' | 'ask'

interface PhoneMockupProps {
  activeStep: PhoneMockupStepId
  title: string
  badge: string
  onSelectStep?: (step: PhoneMockupStepId) => void
}

const TABS: { id: PhoneMockupStepId; label: string }[] = [
  { id: 'place', label: 'Live' },
  { id: 'transcript', label: 'Transcript' },
  { id: 'summary', label: 'Actions' },
  { id: 'ask', label: 'Ask' },
]

export function PhoneMockup({ activeStep, title, badge, onSelectStep }: PhoneMockupProps) {
  return (
    <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[370px]">
      <style>{`
        @keyframes kodaLiveEq {
          0%, 100% { transform: scaleY(0.32); }
          50% { transform: scaleY(1); }
        }
        @media (prefers-reduced-motion: no-preference) {
          .koda-live-eq {
            animation: kodaLiveEq 1.15s ease-in-out infinite;
          }
        }
      `}</style>

      {/* Soft radial shadow & glow behind phone */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 -z-10 rounded-[48px] blur-2xl"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(255, 92, 58, 0.22), rgba(27, 42, 74, 0.18) 60%, transparent 80%)',
        }}
      />

      {/* CSS 3D Phone Frame */}
      <div
        className="relative rounded-[42px] border-[6px] border-[#24262f] bg-[#16171d] p-3 shadow-koda-lg"
        style={{
          transform: 'perspective(1100px) rotateY(-4deg) rotateX(2deg)',
        }}
      >
        {/* Dynamic Island / Speaker Pill */}
        <div className="mx-auto mb-3 flex h-6 w-24 items-center justify-center gap-1.5 rounded-full bg-[#09090b]">
          <span className="h-2 w-2 rounded-full bg-koda-primary" />
          <span className="h-1 w-7 rounded-full bg-white/15" />
        </div>

        {/* App Screen */}
        <div className="flex min-h-[470px] flex-col justify-between rounded-[28px] border border-white/10 bg-[#0B0B0D] p-4 text-[#F5F3F1]">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="koda-wordmark text-sm font-bold">
                KOD<span className="accent">A</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-koda-primary-soft px-2.5 py-0.5 text-[11px] font-semibold text-koda-primary-text">
                <span className="h-1.5 w-1.5 rounded-full bg-koda-primary" />
                {badge}
              </span>
            </div>

            <div className="mt-3">
              <div className="font-display text-base font-bold text-[#F5F3F1]">{title}</div>
            </div>

            <div className="mt-4">
              {activeStep === 'place' && (
                <div className="space-y-3.5">
                  {/* Live KODA listening app card using user-supplied metadata */}
                  <div className="rounded-koda-md border border-white/10 bg-koda-device-navy p-4 text-koda-on-navy">
                    <div className="flex items-center justify-between text-[11px] text-koda-on-navy-muted">
                      <span className="inline-flex items-center gap-1.5 font-medium text-white">
                        <span className="h-2 w-2 rounded-full bg-koda-primary shadow-[0_0_8px_#FF5C3A]" />
                        Koda device
                      </span>
                      <span className="font-mono text-koda-glow">Listening</span>
                    </div>

                    <div className="mt-3 font-display text-base font-bold text-white">
                      Product roadmap sync
                    </div>

                    <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px] text-koda-on-navy-muted">
                      <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-medium text-white">
                        24m
                      </span>
                      <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-medium text-white">
                        Oct 24
                      </span>
                      <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-medium text-koda-glow">
                        4 Voices
                      </span>
                    </div>

                    {/* Live audio equalizer bars */}
                    <div className="my-5 flex h-12 items-center justify-center gap-1.5" aria-hidden="true">
                      {[18, 34, 24, 44, 28, 40, 20, 36, 22, 30, 16].map((h, i) => (
                        <span
                          key={i}
                          className="koda-live-eq w-1.5 origin-center rounded-full bg-koda-primary"
                          style={{
                            height: `${h}px`,
                            animationDelay: `${i * 0.1}s`,
                          }}
                        />
                      ))}
                    </div>

                    <div className="flex items-center justify-between border-t border-white/10 pt-2.5 text-[11px]">
                      <span className="text-koda-on-navy-muted">12 beamforming mics</span>
                      <span className="font-mono text-white">REC · 24:12</span>
                    </div>
                  </div>

                  <div className="rounded-koda-sm border border-white/10 bg-[#151519] p-3 text-xs text-[#A7A3A0]">
                    Streaming straight from Koda device to your companion app—no laptop mic required.
                  </div>
                </div>
              )}

              {activeStep === 'transcript' && (
                <div className="space-y-2.5">
                  {[
                    {
                      who: 'Voice 1',
                      time: '18:12',
                      line: 'Let us keep batch one strictly at 2,500 units.',
                    },
                    {
                      who: 'Voice 2',
                      time: '18:29',
                      line: 'Agreed. Engineering confirms enclosure tolerances this week.',
                    },
                    {
                      who: 'Voice 3',
                      time: '18:48',
                      line: 'I will sync the launch milestones to Notion and Jira right after.',
                    },
                  ].map((row) => (
                    <div
                      key={row.time}
                      className="rounded-koda-sm border border-white/10 bg-[#151519] p-3"
                    >
                      <div className="flex items-center justify-between text-[11px] font-semibold">
                        <span className="text-koda-primary-text">{row.who}</span>
                        <span className="font-mono text-[#A7A3A0]">{row.time}</span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#F5F3F1]">{row.line}</p>
                    </div>
                  ))}
                </div>
              )}

              {activeStep === 'summary' && (
                <div className="space-y-3">
                  <div className="rounded-koda-sm border border-white/10 bg-[#151519] p-3">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-koda-primary-text">
                      Product roadmap sync · Summary
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#F5F3F1]">
                      First hardware drop capped at 2,500 numbered units; spec verification locked for Friday.
                    </p>
                  </div>
                  <div className="space-y-2">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[#A7A3A0]">
                      Action items
                    </div>
                    {[
                      { task: 'Confirm final CAD tolerance', tag: 'Jira' },
                      { task: 'Post waitlist update in #launch', tag: 'Slack' },
                      { task: 'Update Q4 readiness doc', tag: 'Notion' },
                    ].map((item) => (
                      <div
                        key={item.task}
                        className="flex items-center justify-between gap-2 rounded-koda-sm border border-white/10 bg-[#151519] px-3 py-2"
                      >
                        <div className="flex items-center gap-2 text-xs text-[#F5F3F1]">
                          <span
                            className="material-symbols-outlined text-[16px] text-koda-primary-text"
                            aria-hidden="true"
                          >
                            check_box
                          </span>
                          <span>{item.task}</span>
                        </div>
                        <span className="rounded-full bg-[#232329] px-2 py-0.5 text-[10px] font-semibold text-[#A7A3A0]">
                          {item.tag}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeStep === 'ask' && (
                <div className="space-y-3">
                  <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-koda-primary px-3.5 py-2.5 text-xs font-medium text-koda-on-primary">
                    What did we decide on Oct 24 in Product roadmap sync?
                  </div>
                  <div className="rounded-2xl rounded-bl-sm border border-white/10 bg-[#151519] p-3.5 text-xs leading-relaxed text-[#F5F3F1]">
                    <p>
                      Across <strong>4 Voices</strong> in the <strong>24m</strong> sync, the team capped Batch 01 at{' '}
                      <strong>2,500 units</strong> and assigned tolerance checks before opening orders.
                    </p>
                    <div className="mt-2.5 inline-flex items-center gap-1 rounded-full bg-[#232329] px-2.5 py-1 text-[10px] font-semibold text-koda-primary-text">
                      <span className="material-symbols-outlined text-[13px]" aria-hidden="true">
                        format_quote
                      </span>
                      <span>Product roadmap sync · Oct 24</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Bottom App Tab Strip */}
          <div className="mt-4 grid grid-cols-4 gap-1 rounded-full border border-white/10 bg-[#151519] p-1">
            {TABS.map((tab) => {
              const active = tab.id === activeStep
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onSelectStep?.(tab.id)}
                  className={`min-h-[32px] rounded-full px-2 py-1 text-[11px] font-semibold transition-colors ${
                    active
                      ? 'bg-koda-primary text-koda-on-primary'
                      : 'text-[#A7A3A0] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
