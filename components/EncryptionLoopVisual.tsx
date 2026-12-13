'use client'

import { useEffect, useRef } from 'react'

type IconKey = 'users' | 'bag' | 'mic' | 'chart' | 'file' | 'video' | 'cal' | 'target'

const ICONS: Record<IconKey, string> = {
  users:
    '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5M16 5a3.5 3.5 0 010 7M18 14.8c2 .6 3.3 2.3 3.7 5"/>',
  bag: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 012-2h2a2 2 0 012 2v2M3 13h18"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  file: '<path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8zM14 3v5h5M9 13h6M9 17h6"/>',
  video: '<rect x="2" y="6" width="13" height="12" rx="2"/><path d="M22 8l-7 4 7 4z"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/>',
  target:
    '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
}

const LOCK_SVG =
  '<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>'

const COLORS = ['#f7e04a', '#a6e08a', '#b4ccfb', '#f9b8c0', '#f8c9a6', '#e5dfd2', '#ddd3f5']

const ROWS: [string, IconKey?][][] = [
  [
    ['Board meeting'],
    ['Investor update', 'chart'],
    ['All-hands', 'users'],
    ['Quarterly review'],
    ['Strategy offsite', 'target'],
    ['Budget review'],
    ['Team standup', 'users'],
    ['Client call', 'video'],
  ],
  [
    ['Contract review', 'file'],
    ['Product roadmap sync', 'cal'],
    ['1:1', 'users'],
    ['Sales pipeline', 'chart'],
    ['Hiring panel'],
    ['Kickoff call', 'video'],
    ['Design review'],
    ['Customer interview', 'mic'],
  ],
  [
    ['Sprint planning'],
    ['Vendor negotiation', 'bag'],
    ['Town hall', 'mic'],
    ['Leadership sync', 'users'],
    ['Customer demo', 'video'],
    ['Retro'],
    ['Legal review', 'file'],
    ['Partner call', 'bag'],
  ],
  [
    ['Weekly sync', 'cal'],
    ['Onboarding call'],
    ['Exec briefing', 'bag'],
    ['Brainstorm', 'target'],
    ['Support escalation'],
    ['Roadmap review', 'chart'],
    ['Interview loop', 'users'],
    ['Standup'],
  ],
]

const DUR = [58, 46, 64, 52]
const DEL = [-8, -30, -17, -41]
const HEX = '0123456789abcdef'

function rndHex(n: number) {
  let s = ''
  for (let i = 0; i < n; i++) s += HEX[(Math.random() * 16) | 0]
  return s
}

/**
 * Interactive / animated KODA encryption conveyor loop:
 * Plain meeting pills enter from the right, cross the #FF5C3A scanner line,
 * and scramble into encrypted monospace cipher pills on the left.
 */
export default function EncryptionLoopVisual() {
  const containerRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const plainRef = useRef<HTMLDivElement>(null)
  const encRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    const stage = stageRef.current
    const plain = plainRef.current
    const enc = encRef.current
    if (!container || !stage || !plain || !enc) return

    const fit = () => {
      const rect = container.getBoundingClientRect()
      const s = Math.min(rect.width / 1100, rect.height / 450)
      stage.style.transform = `translate(-50%, -50%) scale(${s})`
    }

    const ro = new ResizeObserver(fit)
    ro.observe(container)
    fit()

    let intervalId: ReturnType<typeof setInterval> | null = null
    let cancelled = false

    const build = () => {
      if (cancelled) return
      plain.innerHTML = ''
      enc.innerHTML = ''

      ROWS.forEach((row, ri) => {
        const rp = document.createElement('div')
        const re = document.createElement('div')
        rp.className = re.className = 'koda-enc-row'
        rp.style.top = re.style.top = `${ri * 86}px`

        const tp = document.createElement('div')
        const te = document.createElement('div')
        tp.className = te.className = 'koda-enc-track'
        ;[tp, te].forEach((t) => {
          t.style.setProperty('--dur', `${DUR[ri]}s`)
          t.style.setProperty('--delay', `${DEL[ri]}s`)
        })

        let html = ''
        for (let rep = 0; rep < 2; rep++) {
          row.forEach((p, pi) => {
            const col = COLORS[(pi + ri * 3) % COLORS.length]
            const iconKey = p[1]
            html += `<div class="koda-enc-pill${iconKey ? ' has' : ''}">${
              iconKey
                ? `<span class="koda-enc-ico" style="background:${col}"><svg viewBox="0 0 24 24">${ICONS[iconKey]}</svg></span>`
                : ''
            }${p[0]}</div>`
          })
        }

        tp.innerHTML = html
        rp.appendChild(tp)
        plain.appendChild(rp)
        re.appendChild(te)
        enc.appendChild(re)
      })

      const scale = stage.getBoundingClientRect().width / 1100 || 1
      const tr = plain.querySelectorAll('.koda-enc-track')
      const et = enc.querySelectorAll('.koda-enc-track')

      tr.forEach((t, ri) => {
        let h = ''
        t.querySelectorAll('.koda-enc-pill').forEach((p) => {
          const w = p.getBoundingClientRect().width / scale
          const has = p.classList.contains('has')
          const tw = Math.max(40, w - (has ? 14 : 28) - 28 - (has ? 56 : 0))
          const n = Math.max(2, Math.ceil(tw / 14))
          h += `<div class="koda-enc-pill e${has ? ' has' : ''}" style="width:${w}px">${
            has ? `<span class="koda-enc-ico">${LOCK_SVG}</span>` : ''
          }<span class="koda-enc-cipher" style="width:${tw}px" data-n="${n}">${rndHex(n)}</span></div>`
        })
        if (et[ri]) et[ri].innerHTML = h
      })

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (!reduced) {
        const cs = enc.querySelectorAll<HTMLElement>('.koda-enc-cipher')
        intervalId = setInterval(() => {
          cs.forEach((c) => {
            if (Math.random() < 0.35) {
              c.textContent = rndHex(Number(c.dataset.n || 8))
            }
          })
        }, 140)
      }
    }

    const fontsReady =
      document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()
    fontsReady.then(build)

    return () => {
      cancelled = true
      ro.disconnect()
      if (intervalId) clearInterval(intervalId)
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="relative aspect-[1100/450] w-full overflow-hidden rounded-koda-lg border border-koda-border bg-[#0b0b0e] shadow-koda-lg"
    >
      <style>{`
        .koda-enc-stage{position:absolute;left:50%;top:50%;width:1100px;height:450px;transform-origin:center;transform:translate(-50%,-50%);overflow:hidden}
        .koda-enc-layer{position:absolute;left:0;right:0;top:112px;height:340px}
        .koda-enc-layer.plain{clip-path:inset(0 0 0 541px)}
        .koda-enc-layer.enc{clip-path:inset(0 560px 0 0)}
        .koda-enc-row{position:absolute;left:0;height:72px;width:100%}
        .koda-enc-track{position:absolute;left:0;top:0;display:flex;width:max-content;animation:kodaEncSlide var(--dur) linear infinite;animation-delay:var(--delay)}
        @keyframes kodaEncSlide{from{transform:translateX(0)}to{transform:translateX(-50%)}}
        .koda-enc-pill{display:flex;align-items:center;flex:none;height:72px;margin-right:16px;padding:0 28px;border-radius:36px;background:#17171b;border:1px solid #2a2a30;font-size:26px;font-weight:500;color:#f1f0ec;white-space:nowrap;letter-spacing:-.2px}
        .koda-enc-pill.has{padding-left:14px}
        .koda-enc-ico{width:44px;height:44px;border-radius:50%;margin-right:12px;display:grid;place-items:center;flex:none}
        .koda-enc-ico svg{width:22px;height:22px;fill:none;stroke:#1a1a1a;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
        .koda-enc-pill.e{background:rgba(255,92,58,.06);border-color:rgba(255,92,58,.24);overflow:hidden}
        .koda-enc-pill.e .koda-enc-ico{background:rgba(255,92,58,.14)}
        .koda-enc-pill.e .koda-enc-ico svg{stroke:#ff5c3a;width:20px;height:20px}
        .koda-enc-cipher{font-family:ui-monospace,"SF Mono",Menlo,Consolas,monospace;font-size:21px;letter-spacing:.06em;color:rgba(255,133,102,.8);overflow:hidden;white-space:nowrap}
        .koda-enc-band{position:absolute;left:250px;width:291px;top:100px;height:350px;background:linear-gradient(90deg,rgba(255,92,58,0),rgba(255,92,58,.17));pointer-events:none}
        .koda-enc-band2{position:absolute;left:541px;width:120px;top:100px;height:350px;background:linear-gradient(90deg,rgba(255,92,58,.07),rgba(255,92,58,0));pointer-events:none}
        .koda-enc-fadeL{position:absolute;left:0;top:0;bottom:0;width:150px;background:linear-gradient(90deg,#0b0b0e,rgba(11,11,14,0));pointer-events:none}
        .koda-enc-fadeR{position:absolute;right:0;top:0;bottom:0;width:130px;background:linear-gradient(270deg,#0b0b0e,rgba(11,11,14,0));pointer-events:none}
        .koda-enc-scan{position:absolute;left:538px;top:74px;width:4px;bottom:0;background:#ff5c3a;border-radius:2px;box-shadow:0 0 12px #ff5c3a,0 0 44px rgba(255,92,58,.65);z-index:2}
        .koda-enc-spark{position:absolute;left:536px;width:8px;height:110px;top:74px;border-radius:4px;background:linear-gradient(180deg,rgba(255,255,255,0),#fff 60%,rgba(255,255,255,0));filter:blur(1px);animation:kodaEncSpark 2.8s ease-in-out infinite;z-index:3}
        @keyframes kodaEncSpark{0%{transform:translateY(-40px);opacity:0}15%{opacity:.9}85%{opacity:.9}100%{transform:translateY(300px);opacity:0}}
        .koda-enc-badge{position:absolute;left:541px;top:8px;transform:translateX(-50%);display:flex;align-items:center;gap:12px;height:58px;padding:0 28px;border-radius:30px;background:rgba(255,255,255,.06);border:1px solid rgba(255,92,58,.5);box-shadow:0 0 36px rgba(255,92,58,.25);color:#fff;font-size:22px;font-weight:500;white-space:nowrap;z-index:4;backdrop-filter:blur(8px)}
        .koda-enc-badge svg{width:22px;height:22px;fill:none;stroke:#ff5c3a;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
        @media (prefers-reduced-motion:reduce){.koda-enc-track,.koda-enc-spark{animation-play-state:paused}}
      `}</style>

      <div ref={stageRef} className="koda-enc-stage" aria-label="Encrypted in transit and at rest">
        <div ref={encRef} className="koda-enc-layer enc" aria-hidden="true" />
        <div className="koda-enc-band" aria-hidden="true" />
        <div className="koda-enc-band2" aria-hidden="true" />
        <div ref={plainRef} className="koda-enc-layer plain" aria-hidden="true" />
        <div className="koda-enc-fadeL" aria-hidden="true" />
        <div className="koda-enc-fadeR" aria-hidden="true" />
        <div className="koda-enc-scan" aria-hidden="true" />
        <div className="koda-enc-spark" aria-hidden="true" />
        <div className="koda-enc-badge">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="4" y="11" width="16" height="10" rx="2" />
            <path d="M8 11V8a4 4 0 018 0v3" />
          </svg>
          <span>Encrypted in transit and at rest</span>
        </div>
      </div>
    </div>
  )
}
