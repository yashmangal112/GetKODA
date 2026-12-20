'use client'

import { useEffect, useRef } from 'react'
import { createPlaybackController } from '@/lib/visualPlayback'

type SpeakerKey = 'A' | 'B' | 'C' | 'D' | 'E'

const SPEAKER_COLORS: Record<SpeakerKey, string> = {
  A: '#f0733a',
  B: '#4f83f5',
  C: '#3fbf8a',
  D: '#b07af0',
  E: '#e6b73c',
}

const MESSAGES: readonly [SpeakerKey, string][] = [
  [
    'A',
    "Good morning everyone. Let's look at the Q4 roadmap. We need to prioritize the OLED display integration for the next prototype batch.",
  ],
  [
    'B',
    "Agreed. However, we're still waiting on thermal dissipation reports. Sarah, can you [[reach out to the hardware engineering team]] by Friday?",
  ],
  [
    'A',
    "I'll handle that. Also, Mark mentioned we should update the firmware documentation to reflect the new battery profile before launch.",
  ],
  [
    'C',
    'Makes sense. Can we also lock the supplier timeline for the display panels this week?',
  ],
  [
    'D',
    "Yes, let's confirm dates by Thursday and share the updated plan with the whole team.",
  ],
  [
    'B',
    "Perfect. I'll add the milestones to the roadmap board right after this call.",
  ],
  [
    'E',
    "Quick note from QA: we need two extra weeks for thermal testing. I'll send the revised schedule today.",
  ],
  [
    'A',
    "Understood. Let's reflect that in the Q4 timeline and review it again next sync.",
  ],
]

const PRE_COUNT = 4

interface WordToken {
  t: string
  h: boolean
}

function parseTokens(text: string): WordToken[] {
  const res: WordToken[] = []
  let highlighted = false
  for (const raw of text.split(' ')) {
    const starts = raw.includes('[[')
    const ends = raw.includes(']]')
    if (starts) highlighted = true
    res.push({
      t: raw.replace('[[', '').replace(']]', ''),
      h: highlighted,
    })
    if (ends) highlighted = false
  }
  return res
}

function renderHtml(words: WordToken[], count: number): string {
  let out = ''
  let open = false
  for (let i = 0; i < count; i++) {
    const w = words[i]
    if (w.h && !open) {
      out += '<span class="koda-lt-hl">'
      open = true
    }
    if (!w.h && open) {
      out += '</span>'
      open = false
    }
    out += w.t + (i < count - 1 ? ' ' : '')
  }
  if (open) out += '</span>'
  return out
}

function formatStamp(index: number): string {
  const m = 52 + index
  const hh = 10 + Math.floor(m / 60)
  const mm = m % 60
  return `${hh}:${mm < 10 ? '0' : ''}${mm} AM`
}

interface LiveTranscriptVisualProps {
  className?: string
  active?: boolean
  onCycleComplete?: () => void
}

/**
 * Live transcript + KODA hardware stage converted from `Koda live transcript + device (1).html`.
 * Scales cleanly via ResizeObserver, pauses/resumes seamlessly when toggled, and honors prefers-reduced-motion.
 */
export default function LiveTranscriptVisual({
  className = '',
  active = true,
  onCycleComplete,
}: LiveTranscriptVisualProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)
  const minsRef = useRef<HTMLSpanElement>(null)
  const voicesRef = useRef<HTMLSpanElement>(null)
  const playbackRef = useRef<ReturnType<typeof createPlaybackController> | null>(null)
  const onCycleRef = useRef(onCycleComplete)

  useEffect(() => {
    onCycleRef.current = onCycleComplete
  }, [onCycleComplete])

  useEffect(() => {
    playbackRef.current?.setActive(active)
  }, [active])

  useEffect(() => {
    const container = containerRef.current
    const stage = stageRef.current
    const inner = innerRef.current
    const mins = minsRef.current
    const voices = voicesRef.current
    if (!container || !stage || !inner || !mins || !voices) return

    const fit = () => {
      const r = container.getBoundingClientRect()
      const s = Math.min(r.height / 810, r.width / 750)
      stage.style.transform = `translate(-50%, -50%) scale(${s})`
    }

    const ro = new ResizeObserver(fit)
    ro.observe(container)
    fit()

    const pb = createPlaybackController(active)
    playbackRef.current = pb
    const sleep = pb.sleep

    const addMsg = (k: number, animate: boolean) => {
      const [speaker] = MESSAGES[k]
      const el = document.createElement('div')
      el.className = `koda-lt-msg${animate ? ' new' : ''}`
      el.style.setProperty('--col', SPEAKER_COLORS[speaker])

      const meta = document.createElement('div')
      meta.className = 'koda-lt-meta'
      const who = document.createElement('b')
      who.textContent = `Voice ${speaker}`
      const time = document.createElement('span')
      time.textContent = formatStamp(k)
      meta.append(who, time)

      const txt = document.createElement('div')
      txt.className = 'koda-lt-txt'

      el.append(meta, txt)
      inner.appendChild(el)
      return txt
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reducedMotion) {
      inner.innerHTML = ''
      for (let k = 0; k < 5; k++) {
        const txt = addMsg(k, false)
        const words = parseTokens(MESSAGES[k][1])
        txt.innerHTML = renderHtml(words, words.length)
      }
      mins.textContent = '25m'
      voices.textContent = '4 Voices'
      return () => {
        pb.cancel()
        ro.disconnect()
      }
    }

    const run = async () => {
      while (!pb.isCancelled()) {
        inner.innerHTML = ''
        mins.textContent = '24m'
        voices.textContent = '4 Voices'
        inner.style.opacity = '1'
        let min = 24

        for (let k = 0; k < PRE_COUNT; k++) {
          const txt = addMsg(k, false)
          const words = parseTokens(MESSAGES[k][1])
          txt.innerHTML = renderHtml(words, words.length)
        }
        await sleep(1000)
        if (pb.isCancelled()) break

        for (let k = PRE_COUNT; k < MESSAGES.length; k++) {
          if (pb.isCancelled()) break
          const words = parseTokens(MESSAGES[k][1])
          const txt = addMsg(k, true)
          if (MESSAGES[k][0] === 'E') voices.textContent = '5 Voices'
          if (k === 5 || k === 7) {
            min++
            mins.textContent = `${min}m`
          }

          for (let i = 1; i <= words.length; i++) {
            if (pb.isCancelled()) break
            txt.innerHTML = `${renderHtml(words, i)}<span class="koda-lt-caret"></span>`
            let delay = 75 + Math.random() * 60
            if (/[.,?]$/.test(words[i - 1].t)) delay += 170
            await sleep(delay)
          }
          if (pb.isCancelled()) break
          txt.innerHTML = renderHtml(words, words.length)
          await sleep(750)
        }
        if (pb.isCancelled()) break
        await sleep(1400)
        if (pb.isCancelled()) break
        onCycleRef.current?.()
        inner.style.opacity = '0'
        await sleep(650)
      }
    }

    void run()

    return () => {
      pb.cancel()
      ro.disconnect()
    }
  }, [])

  return (
    <div
      ref={containerRef}
      data-paused={active ? 'false' : 'true'}
      className={`relative bg-transparent ${
        className || 'aspect-[760/820] w-full max-w-[540px] mx-auto'
      }`}
    >
      <style>{`
        .koda-lt-stage{position:absolute;left:50%;top:50%;width:740px;height:800px;transform-origin:center;transform:translate(-50%,-50%)}
        .koda-lt-glow{position:absolute;left:-40px;top:130px;width:700px;height:700px;border-radius:50%;background:radial-gradient(circle,rgba(255,92,58,.16),rgba(255,92,58,0) 65%)}
        .koda-lt-ring{position:absolute;left:320px;top:560px;width:300px;height:300px;margin:-150px 0 0 -150px;border-radius:50%;border:1.5px solid rgba(255,92,58,.35);opacity:0;animation:kodaLtRing 4.5s ease-out infinite}
        .koda-lt-ring:nth-of-type(3){animation-delay:1.5s}
        .koda-lt-ring:nth-of-type(4){animation-delay:3s}
        @keyframes kodaLtRing{0%{transform:scale(.6);opacity:.55}100%{transform:scale(2.3);opacity:0}}
        .koda-lt-device{position:absolute;left:110px;top:200px;width:420px;transform:rotate(-7deg);filter:drop-shadow(0 30px 40px rgba(0,0,0,.6));z-index:1}
        .koda-lt-phone{position:absolute;left:350px;top:0;width:390px;height:800px;z-index:2;border-radius:56px;background:#050506;padding:10px;box-shadow:0 0 0 2px #2a2a30,-30px 30px 80px rgba(0,0,0,.65)}
        .koda-lt-screen{position:relative;width:100%;height:100%;border-radius:46px;background:#121214;overflow:hidden;padding:64px 22px 0}
        .koda-lt-island{position:absolute;top:12px;left:50%;width:104px;height:30px;margin-left:-52px;background:#000;border-radius:20px;z-index:5}
        .koda-lt-top{display:flex;align-items:center;justify-content:space-between;height:40px}
        .koda-lt-top-title{font-size:18px;font-weight:600;color:#ecebe8;letter-spacing:-.2px}
        .koda-lt-top svg{width:22px;height:22px;stroke:#ecebe8;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
        .koda-lt-dots{display:flex;flex-direction:column;gap:3px}
        .koda-lt-dots i{width:3px;height:3px;border-radius:50%;background:#ecebe8;display:block}
        .koda-lt-chips{display:flex;gap:8px;margin:14px 0 18px}
        .koda-lt-chip{display:flex;align-items:center;gap:7px;height:32px;padding:0 12px;border-radius:16px;background:#1d1d21;border:1px solid #2a2a30;font-size:13px;color:#ecebe8;white-space:nowrap}
        .koda-lt-chip svg{width:14px;height:14px;stroke:#8a8a90;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
        .koda-lt-live{width:8px;height:8px;border-radius:50%;background:#ff4b3e;animation:kodaLtPulse 1.2s ease-in-out infinite}
        @keyframes kodaLtPulse{0%,100%{opacity:1;box-shadow:0 0 0 0 rgba(255,75,62,.55)}50%{opacity:.25;box-shadow:0 0 0 6px rgba(255,75,62,0)}}
        .koda-lt-feed{position:absolute;left:22px;right:22px;top:168px;bottom:0;overflow:hidden;-webkit-mask-image:linear-gradient(transparent 0,#000 12%);mask-image:linear-gradient(transparent 0,#000 12%)}
        .koda-lt-inner{position:absolute;left:0;right:0;bottom:34px;display:flex;flex-direction:column;gap:22px;transition:opacity .6s}
        .koda-lt-msg{border-left:3px solid var(--col);padding-left:14px}
        .koda-lt-msg.new{animation:kodaLtIn .5s ease both}
        @keyframes kodaLtIn{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
        .koda-lt-meta{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;font-size:12px}
        .koda-lt-meta b{color:var(--col);font-weight:600;font-size:13px}
        .koda-lt-meta span{color:#6c6c73}
        .koda-lt-txt{font-size:17px;line-height:1.5;color:#ecebe8}
        .koda-lt-hl{text-decoration:underline;text-decoration-color:#ff5a3c;text-underline-offset:4px;text-decoration-thickness:2px;color:#8fb2ff}
        .koda-lt-caret{display:inline-block;width:2px;height:18px;margin-left:3px;vertical-align:-3px;background:var(--col);animation:kodaLtBlink .8s steps(1) infinite}
        @keyframes kodaLtBlink{50%{opacity:0}}
        .koda-lt-bar{position:absolute;bottom:8px;left:50%;width:130px;height:5px;margin-left:-65px;border-radius:3px;background:#3a3a40}
        [data-paused="true"] *,[data-paused="true"] *::before,[data-paused="true"] *::after{animation-play-state:paused!important}
        @media (prefers-reduced-motion:reduce){.koda-lt-ring,.koda-lt-live,.koda-lt-caret{animation:none}}
      `}</style>

      <div ref={stageRef} className="koda-lt-stage">
        <div className="koda-lt-glow" aria-hidden="true" />
        <div className="koda-lt-ring" aria-hidden="true" />
        <div className="koda-lt-ring" aria-hidden="true" />
        <div className="koda-lt-ring" aria-hidden="true" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="koda-lt-device"
          alt="KODA hardware device capturing live audio"
          src="/assets/koda-device-live.png"
        />
        <div className="koda-lt-phone">
          <div className="koda-lt-screen">
            <div className="koda-lt-island" aria-hidden="true" />
            <div className="koda-lt-top">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M15 5l-7 7 7 7" />
              </svg>
              <div className="koda-lt-top-title">Product roadmap sync</div>
              <div className="koda-lt-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </div>
            </div>

            <div className="koda-lt-chips">
              <div className="koda-lt-chip">
                <span className="koda-lt-live" aria-hidden="true" />
                <span ref={minsRef}>24m</span>
              </div>
              <div className="koda-lt-chip">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="16" rx="3" />
                  <path d="M8 3v4M16 3v4M3 10h18" />
                </svg>
                <span>Oct 24</span>
              </div>
              <div className="koda-lt-chip">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="9" cy="8" r="3.5" />
                  <path d="M2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5M16 5a3.5 3.5 0 010 7M18 14.8c2 .6 3.3 2.3 3.7 5" />
                </svg>
                <span ref={voicesRef}>4 Voices</span>
              </div>
            </div>

            <div className="koda-lt-feed">
              <div ref={innerRef} className="koda-lt-inner" />
            </div>
            <div className="koda-lt-bar" aria-hidden="true" />
          </div>
        </div>
      </div>
    </div>
  )
}
