'use client'

import { useEffect, useRef } from 'react'

interface MeetingRow {
  readonly title: string
  readonly when: string
  readonly isLive?: boolean
  readonly voices: number
  readonly statusPill: 'live' | 'end'
  readonly actionPill:
    | { kind: 'ok'; text: string }
    | { kind: 'pend' }
    | { kind: 'none' }
    | null
  readonly edgeColor: string
}

const VOICE_COLORS = ['#f0733a', '#4f83f5', '#3fbf8a'] as const

const MEETINGS: readonly MeetingRow[] = [
  {
    title: 'Customer onboarding call',
    when: 'Today, 11:45 AM · ',
    isLive: true,
    voices: 3,
    statusPill: 'live',
    actionPill: null,
    edgeColor: '#ff5c3a',
  },
  {
    title: 'Vendor call: display panels',
    when: 'Today, 11:20 AM · 18 min',
    voices: 2,
    statusPill: 'end',
    actionPill: { kind: 'pend' },
    edgeColor: '#4f83f5',
  },
  {
    title: 'Product roadmap sync',
    when: 'Today, 10:52 AM · 24 min',
    voices: 3,
    statusPill: 'end',
    actionPill: { kind: 'ok', text: '3 action items' },
    edgeColor: '#19e3a0',
  },
  {
    title: 'Board review',
    when: 'Yesterday, 4:30 PM · 52 min',
    voices: 3,
    statusPill: 'end',
    actionPill: { kind: 'ok', text: '5 action items' },
    edgeColor: '#b07af0',
  },
  {
    title: '1:1 with Priya',
    when: 'Dec 17, 9:15 AM · 21 min',
    voices: 2,
    statusPill: 'end',
    actionPill: { kind: 'none' },
    edgeColor: '#f472b6',
  },
  {
    title: 'Hiring panel sync',
    when: 'Dec 16, 2:00 PM · 38 min',
    voices: 3,
    statusPill: 'end',
    actionPill: { kind: 'ok', text: '2 action items' },
    edgeColor: '#e6b73c',
  },
]

interface AllMeetingsVisualProps {
  className?: string
  active?: boolean
  onCycleComplete?: () => void
}

const CYCLE_MS = 12000

/**
 * Converted from `KODA home — all meetings.html`.
 * Preserves phone chrome, connecting sequence, live meeting shimmer sweep, and pause/resume lifecycle.
 */
export default function AllMeetingsVisual({
  className = '',
  active = true,
  onCycleComplete,
}: AllMeetingsVisualProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const vpRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const timerRef = useRef<HTMLSpanElement>(null)
  const activeRef = useRef(active)
  const onCycleRef = useRef(onCycleComplete)

  useEffect(() => {
    activeRef.current = active
  }, [active])

  useEffect(() => {
    onCycleRef.current = onCycleComplete
  }, [onCycleComplete])

  useEffect(() => {
    const container = containerRef.current
    const stage = stageRef.current
    const vp = vpRef.current
    const list = listRef.current
    if (!container || !stage || !vp || !list) return

    const fit = () => {
      const r = container.getBoundingClientRect()
      const s = Math.min(r.height / 810, r.width / 400)
      stage.style.transform = `translate(-50%, -50%) scale(${s})`
      list.style.setProperty('--sc', `${Math.max(0, list.scrollHeight - vp.clientHeight + 96)}px`)
    }

    const ro = new ResizeObserver(fit)
    ro.observe(container)
    fit()

    if (document.fonts?.ready) {
      void document.fonts.ready.then(fit)
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let t = 8 * 60 + 12
    let elapsedActiveMs = 0
    let tickAccMs = 0

    const intervalId = window.setInterval(() => {
      if (!activeRef.current) return
      elapsedActiveMs += 100
      tickAccMs += 100

      if (tickAccMs >= 1000) {
        tickAccMs -= 1000
        t += 1
        if (timerRef.current) {
          const mm = String(Math.floor(t / 60)).padStart(2, '0')
          const ss = String(t % 60).padStart(2, '0')
          timerRef.current.textContent = `${mm}:${ss}`
        }
      }

      if (!reducedMotion && elapsedActiveMs >= CYCLE_MS) {
        elapsedActiveMs = 0
        onCycleRef.current?.()
      }
    }, 100)

    return () => {
      ro.disconnect()
      window.clearInterval(intervalId)
    }
  }, [])

  return (
    <div
      ref={containerRef}
      data-paused={active ? 'false' : 'true'}
      className={`relative bg-transparent ${className}`}
    >
      <style>{`
        .koda-am-stage{position:absolute;left:50%;top:50%;width:390px;height:800px;transform-origin:center;transform:translate(-50%,-50%);font-family:var(--font-space-grotesk),"Space Grotesk",Inter,sans-serif}
        .koda-am-phone{position:absolute;inset:0;border-radius:56px;background:#050506;padding:10px;box-shadow:0 0 0 2px #2a2a30,0 40px 120px rgba(240,115,58,.12)}
        .koda-am-screen{position:relative;width:100%;height:100%;border-radius:46px;background:#121214;overflow:hidden;display:flex;flex-direction:column;color:#ecebe8}
        .koda-am-island{position:absolute;top:12px;left:50%;width:104px;height:30px;margin-left:-52px;background:#000;border-radius:20px;z-index:30}
        .koda-am-hd{display:flex;align-items:center;justify-content:space-between;padding:62px 22px 14px;border-bottom:1px solid #1e1e22;flex:none}
        .koda-am-logo{font-size:25px;font-weight:700;letter-spacing:.16em}.koda-am-logo b{color:#ff5c3a}
        .koda-am-hr{display:flex;align-items:center;gap:16px}
        .koda-am-k{display:flex;flex-direction:column;gap:3px}.koda-am-k i{width:3.5px;height:3.5px;border-radius:50%;background:#b49a92;display:block}
        .koda-am-av{width:34px;height:34px;border-radius:50%;background:#2a2a2d;border:1px solid #3a3a3e;display:grid;place-items:center;font-size:13px;font-weight:700}
        .koda-am-body{padding:20px 22px 0;flex:none}
        .koda-am-hi{font-size:22px;font-weight:700;letter-spacing:-.3px}
        .koda-am-sub{margin-top:5px;font-size:14px;color:#b49a92;line-height:1.4}
        .koda-am-dev{display:flex;align-items:center;gap:12px;margin-top:16px;height:54px;padding:0 16px 0 12px;border-radius:15px;background:#1b1b1d;border:1px solid #2a2a2e}
        .koda-am-dimg{position:relative;width:26px;height:36px;flex:none}.koda-am-dimg img{width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 4px 6px rgba(0,0,0,.6))}
        .koda-am-dimg::after{content:"";position:absolute;right:-4px;top:-2px;width:9px;height:9px;border-radius:50%;background:#3fbf8a;border:2px solid #1b1b1d;animation:kodaAmPing 2s ease-in-out infinite,kodaAmIcn 12s infinite}
        @keyframes kodaAmPing{0%,100%{box-shadow:0 0 0 0 rgba(63,191,138,.6)}50%{box-shadow:0 0 0 6px rgba(63,191,138,0)}}
        .koda-am-dt{position:relative;width:210px;height:34px;font-size:11px;font-weight:700;letter-spacing:.12em}
        .koda-am-dt small{display:block;margin-top:3px;font-size:11px;letter-spacing:0;font-weight:400;color:#b49a92}
        .koda-am-bat{margin-left:auto;display:flex;align-items:center;gap:7px;font-size:13px;color:#b49a92;animation:kodaAmTb 12s infinite}
        .koda-am-bt{position:relative;width:20px;height:11px;border:1.5px solid #8d827e;border-radius:3px}.koda-am-bt::after{content:"";position:absolute;right:-4px;top:2px;width:2px;height:4px;background:#8d827e;border-radius:0 1px 1px 0}.koda-am-bt i{position:absolute;left:1px;top:1px;bottom:1px;width:84%;background:#3fbf8a;border-radius:1px}
        .koda-am-fl{display:flex;gap:10px;margin-top:16px}
        .koda-am-fl span{height:36px;padding:0 20px;border-radius:18px;background:#262628;border:1px solid #333;display:grid;place-items:center;font-size:13.5px;font-weight:500;color:#d4d0cb}
        .koda-am-fl .on{background:#ff5c3a;border-color:#ff5c3a;color:#3a0f05;font-weight:700;box-shadow:0 6px 18px rgba(255,92,58,.3)}
        .koda-am-vp{position:relative;flex:1;overflow:hidden;margin-top:16px}
        .koda-am-list{padding:0 22px 20px;display:flex;flex-direction:column;gap:12px;animation:kodaAmSc 12s ease-in-out infinite}
        @keyframes kodaAmSc{0%,22%{transform:translateY(0)}48%,70%{transform:translateY(calc(-1*var(--sc,0px)))}92%,100%{transform:translateY(0)}}
        .koda-am-cd{position:relative;overflow:hidden;border-radius:18px;background:#1b1b1d;border:1px solid #2a2a2e;padding:16px 16px 14px 22px;animation:kodaAmUp .7s cubic-bezier(.22,1,.36,1) both}
        @keyframes kodaAmUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}
        .koda-am-cd::before{content:"";position:absolute;left:0;top:0;bottom:0;width:5px;background:var(--edge)}
        .koda-am-cd::after{content:"";position:absolute;left:0;top:0;bottom:0;width:60px;background:linear-gradient(90deg,var(--edge),transparent);opacity:.1;pointer-events:none}
        .koda-am-cd.lv{border-color:rgba(255,92,58,.4);box-shadow:0 0 22px rgba(255,92,58,.1)}
        .koda-am-sweep{position:absolute;top:0;bottom:0;left:-150px;width:150px;background:linear-gradient(90deg,rgba(255,92,58,0),rgba(255,92,58,.24),rgba(255,92,58,0));pointer-events:none;z-index:2;animation:kodaAmSwp 2.8s ease-in-out infinite}
        @keyframes kodaAmSwp{0%{transform:translateX(0)}72%,100%{transform:translateX(540px)}}
        .koda-am-t1{display:flex;align-items:flex-start;justify-content:space-between;gap:10px}
        .koda-am-t1 h3{font-size:17.5px;font-weight:700;letter-spacing:-.2px;line-height:1.25;padding-top:2px;margin:0;color:#ecebe8}
        .koda-am-when{margin-top:5px;font-size:13px;color:#b49a92;font-variant-numeric:tabular-nums}
        .koda-am-t3{display:flex;align-items:center;justify-content:space-between;margin-top:12px;min-height:25px}
        .koda-am-vs{display:flex;align-items:center;font-size:12.5px;color:#b49a92}
        .koda-am-vs .st{display:flex;margin-right:9px}.koda-am-vs .st i{width:24px;height:24px;border-radius:50%;margin-left:-7px;border:2px solid #1b1b1d;display:grid;place-items:center;font-style:normal;font-size:10px;font-weight:700;color:#fff}.koda-am-vs .st i:first-child{margin-left:0}
        .koda-am-p{display:inline-flex;align-items:center;gap:6px;height:25px;padding:0 10px;border-radius:13px;font-size:10.5px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;border:1px solid;white-space:nowrap}
        .koda-am-p .d{width:7px;height:7px;border-radius:50%;background:currentColor}
        .koda-am-p.live{color:#ff6a5a;background:rgba(255,75,62,.12);border-color:rgba(255,75,62,.4)}.koda-am-p.live .d{animation:kodaAmBl 1s ease-in-out infinite;box-shadow:0 0 8px #ff4b3e}
        .koda-am-p.end{color:#8d8782;background:transparent;border-color:#303034}
        .koda-am-p.ok{color:#5fd6a4;background:rgba(63,191,138,.11);border-color:rgba(63,191,138,.35);text-transform:none;letter-spacing:.02em;font-size:11.5px}
        .koda-am-p.ok svg{width:12px;stroke:currentColor;fill:none;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
        .koda-am-p.pend{color:#f2b84b;background:rgba(242,184,75,.1);border-color:rgba(242,184,75,.4);text-transform:none;letter-spacing:.02em;font-size:11.5px}
        .koda-am-p.pend .d{animation:kodaAmBl 1.8s ease-in-out infinite}
        .koda-am-p.none{color:#8d8782;background:transparent;border-color:#303034;text-transform:none;letter-spacing:.02em;font-size:11.5px}
        @keyframes kodaAmBl{50%{opacity:.2}}
        .koda-am-fade{position:absolute;left:0;right:0;bottom:0;height:150px;background:linear-gradient(180deg,rgba(18,18,20,0),rgba(18,18,20,.96) 62%);z-index:5;pointer-events:none}
        .koda-am-nav{position:absolute;left:0;right:0;bottom:0;height:84px;background:rgba(24,24,26,.92);backdrop-filter:blur(14px);border-top:1px solid #26262a;z-index:6;display:flex;align-items:flex-start;justify-content:space-between;padding:20px 44px 0}
        .koda-am-nav svg{width:26px;height:26px}
        .koda-am-fab{position:absolute;left:50%;top:-24px;width:58px;height:58px;margin-left:-29px;border-radius:50%;background:#ff5c3a;display:grid;place-items:center;box-shadow:0 6px 18px rgba(255,92,58,.38)}
        .koda-am-fab svg{width:23px;fill:#fff}
        .koda-am-fab i{position:absolute;inset:0;border-radius:50%;border:1.5px solid rgba(255,92,58,.55);animation:kodaAmRg 2.8s ease-out infinite}.koda-am-fab i+i{animation-delay:1.4s}
        @keyframes kodaAmRg{from{transform:scale(1);opacity:.6}to{transform:scale(1.4);opacity:0}}
        .koda-am-hb{position:absolute;bottom:8px;left:50%;width:130px;height:5px;margin-left:-65px;border-radius:3px;background:#3a3a40;z-index:9}
        .koda-am-cd:nth-child(2){animation-delay:.1s}.koda-am-cd:nth-child(3){animation-delay:.2s}.koda-am-cd:nth-child(4){animation-delay:.3s}.koda-am-cd:nth-child(5){animation-delay:.4s}.koda-am-cd:nth-child(6){animation-delay:.5s}
        .koda-am-dimg .koda-am-di{animation:kodaAmIcn 12s infinite}
        @keyframes kodaAmIcn{0%,1.5%{opacity:1;transform:none}3%,24%{opacity:0;transform:scale(.6)}27%,100%{opacity:1;transform:none}}
        .koda-am-srch{position:absolute;left:1px;top:6px;width:24px;height:24px;border:2px dashed #f2b84b;border-radius:50%;opacity:0;animation:kodaAmSrv 12s infinite,kodaAmSpin 1.4s linear infinite}
        @keyframes kodaAmSrv{0%,2%{opacity:0}4%,23%{opacity:1}26%,100%{opacity:0}}@keyframes kodaAmSpin{to{transform:rotate(360deg)}}
        .koda-am-ta,.koda-am-tb{position:absolute;left:0;top:50%;transform:translateY(-50%);white-space:nowrap}
        .koda-am-ta{font-size:11px;font-weight:700;letter-spacing:.08em;color:#f2b84b;display:flex;align-items:center;gap:8px;animation:kodaAmTa 12s infinite}.koda-am-ta .dot{width:7px;height:7px;border-radius:50%;background:#f2b84b;animation:kodaAmBl 1s ease-in-out infinite}
        .koda-am-tb{animation:kodaAmTb 12s infinite}
        @keyframes kodaAmTa{0%,20%{opacity:1}22%,100%{opacity:0}}@keyframes kodaAmTb{0%,21%{opacity:0}24%,100%{opacity:1}}
        .koda-am-pbd{position:absolute;inset:0;z-index:18;pointer-events:none;background:radial-gradient(circle at 50% 46%,rgba(0,0,0,.3),rgba(0,0,0,.74));opacity:0;animation:kodaAmPbd 12s ease-in-out infinite}
        @keyframes kodaAmPbd{0%,2%{opacity:0}7%,19%{opacity:1}24%,100%{opacity:0}}
        .koda-am-pop{position:absolute;left:0;right:0;top:292px;z-index:19;pointer-events:none;display:flex;flex-direction:column;align-items:center}
        .koda-am-pdev{position:relative;width:104px;opacity:0;animation:kodaAmPdev 12s infinite}.koda-am-pdev img{position:relative;display:block;width:104px;filter:drop-shadow(0 18px 18px rgba(0,0,0,.6))}
        .koda-am-pr{position:absolute;left:50%;top:50%;width:104px;height:104px;margin:-52px 0 0 -52px;border-radius:50%;border:1.5px solid rgba(63,191,138,.55);animation:kodaAmPr 1.9s ease-out infinite}.koda-am-pr+.koda-am-pr{animation-delay:.95s}
        @keyframes kodaAmPr{from{transform:scale(.8);opacity:.7}to{transform:scale(2.4);opacity:0}}
        @keyframes kodaAmPdev{0%,2%{transform:translate(-138px,-148px) scale(.25);opacity:0;animation-timing-function:cubic-bezier(.2,.9,.3,1.2)}9%{transform:none;opacity:1}19%{transform:none;opacity:1;animation-timing-function:cubic-bezier(.6,0,.9,.4)}24%,100%{transform:translate(-138px,-148px) scale(.25);opacity:0}}
        .koda-am-pl{display:flex;align-items:center;gap:8px;margin-top:22px;height:34px;padding:0 16px;border-radius:17px;background:rgba(24,24,26,.96);border:1px solid rgba(63,191,138,.45);color:#5fd6a4;font-size:13px;font-weight:700;opacity:0;animation:kodaAmPlb 12s infinite}
        .koda-am-pl svg{width:14px;stroke:currentColor;fill:none;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
        @keyframes kodaAmPlb{0%,8%{opacity:0;transform:translateY(8px)}11%,19%{opacity:1;transform:none}22%,100%{opacity:0;transform:translateY(8px)}}
        [data-paused="true"] *,[data-paused="true"] *::before,[data-paused="true"] *::after{animation-play-state:paused!important}
        @media (prefers-reduced-motion:reduce){.koda-am-list,.koda-am-cd,.koda-am-sweep,.koda-am-dimg::after,.koda-am-dimg .koda-am-di,.koda-am-srch,.koda-am-ta,.koda-am-tb,.koda-am-bat,.koda-am-pbd,.koda-am-pdev,.koda-am-pr,.koda-am-pl,.koda-am-fab i,.koda-am-p.live .d,.koda-am-p.pend .d{animation:none!important}.koda-am-ta,.koda-am-pbd,.koda-am-pdev,.koda-am-pl,.koda-am-srch,.koda-am-sweep{opacity:0!important}.koda-am-tb,.koda-am-bat{opacity:1!important}}
      `}</style>

      <div ref={stageRef} className="koda-am-stage">
        <div className="koda-am-phone">
          <div className="koda-am-screen">
            <div className="koda-am-island" aria-hidden="true" />

            <div className="koda-am-hd">
              <div className="koda-am-logo">
                KOD<b>A</b>
              </div>
              <div className="koda-am-hr">
                <div className="koda-am-k" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </div>
                <div className="koda-am-av">R</div>
              </div>
            </div>

            <div className="koda-am-body">
              <div className="koda-am-hi">Hey there, Rahul</div>
              <div className="koda-am-sub">A meeting is in progress — KODA&apos;s listening.</div>

              <div className="koda-am-dev">
                <div className="koda-am-dimg">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img alt="" className="koda-am-di" src="/assets/koda-device-home.png" />
                  <span className="koda-am-srch" aria-hidden="true" />
                </div>
                <div className="koda-am-dt">
                  <div className="koda-am-ta">
                    <span className="dot" />
                    CONNECTING TO KODA…
                  </div>
                  <div className="koda-am-tb">
                    KODA DEVICE CONNECTED
                    <small>Ready on the table</small>
                  </div>
                </div>
                <div className="koda-am-bat">
                  <span>84%</span>
                  <span className="koda-am-bt">
                    <i />
                  </span>
                </div>
              </div>

              <div className="koda-am-fl">
                <span className="on">All</span>
                <span>Team</span>
                <span>Personal</span>
              </div>
            </div>

            <div ref={vpRef} className="koda-am-vp">
              <div ref={listRef} className="koda-am-list">
                {MEETINGS.map((m) => (
                  <div
                    key={m.title}
                    className={`koda-am-cd${m.isLive ? ' lv' : ''}`}
                    style={{ '--edge': m.edgeColor } as React.CSSProperties}
                  >
                    {m.isLive && <span className="koda-am-sweep" aria-hidden="true" />}
                    <div className="koda-am-t1">
                      <h3>{m.title}</h3>
                      {m.statusPill === 'live' ? (
                        <span className="koda-am-p live">
                          <i className="d" />
                          Live
                        </span>
                      ) : (
                        <span className="koda-am-p end">Ended</span>
                      )}
                    </div>

                    <div className="koda-am-when">
                      {m.when}
                      {m.isLive && <span ref={timerRef}>08:12</span>}
                    </div>

                    <div className="koda-am-t3">
                      <div className="koda-am-vs">
                        <span className="st" aria-hidden="true">
                          {Array.from({ length: m.voices }).map((_, i) => (
                            <i key={i} style={{ background: VOICE_COLORS[i] }}>
                              {'ABC'[i]}
                            </i>
                          ))}
                        </span>
                        {m.voices} voices
                      </div>

                      {m.actionPill?.kind === 'pend' && (
                        <span className="koda-am-p pend">
                          <i className="d" />
                          Actions pending
                        </span>
                      )}
                      {m.actionPill?.kind === 'none' && (
                        <span className="koda-am-p none">No action items</span>
                      )}
                      {m.actionPill?.kind === 'ok' && (
                        <span className="koda-am-p ok">
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M5 12.5l4.5 4.5L19 7" />
                          </svg>
                          {m.actionPill.text}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="koda-am-fade" aria-hidden="true" />

            <div className="koda-am-nav" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="#ffb4a4">
                <path d="M4 4h16a2 2 0 012 2v10a2 2 0 01-2 2H9l-5 4V6a2 2 0 012-2z" />
                <path d="M8 9h8M8 13h5" stroke="#121214" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
              <div className="koda-am-fab">
                <i />
                <i />
                <svg viewBox="0 0 24 24">
                  <rect x="9" y="2.5" width="6" height="12" rx="3" />
                  <path
                    d="M5 11a7 7 0 0014 0M12 18v3.5"
                    fill="none"
                    stroke="#fff"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="#ffb4a4"
                strokeWidth="2.2"
                strokeLinecap="round"
              >
                <path d="M4 7h9M17 7h3M4 17h3M11 17h9" />
                <circle cx="15" cy="7" r="2" />
                <circle cx="9" cy="17" r="2" />
              </svg>
            </div>

            <div className="koda-am-pbd" aria-hidden="true" />
            <div className="koda-am-pop" aria-hidden="true">
              <div className="koda-am-pdev">
                <i className="koda-am-pr" />
                <i className="koda-am-pr" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="koda-am-di" src="/assets/koda-device-home.png" alt="" />
              </div>
              <div className="koda-am-pl">
                <svg viewBox="0 0 24 24">
                  <path d="M5 12.5l4.5 4.5L19 7" />
                </svg>
                Device connected
              </div>
            </div>

            <div className="koda-am-hb" aria-hidden="true" />
          </div>
        </div>
      </div>
    </div>
  )
}
