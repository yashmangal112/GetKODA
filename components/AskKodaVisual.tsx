'use client'

import { useEffect, useRef } from 'react'
import { createPlaybackController } from '@/lib/visualPlayback'

interface AskKodaVisualProps {
  className?: string
  active?: boolean
  onCycleComplete?: () => void
}

const A1 =
  'You have 3 action items:\n1. Reach out to the hardware engineering team — by Friday\n2. Update the firmware documentation for the new battery profile — before launch\n3. Lock the supplier timeline for the display panels — this week'
const A2 =
  "Voice D took the hardware outreach, due by Friday. The firmware documentation update doesn't have an owner yet."

/**
 * Converted from `KODA_ Ask KODA drawer.html`.
 * Automated scripted interaction with pausable playback and scale-decoupled tap indicator.
 */
export default function AskKodaVisual({
  className = '',
  active = true,
  onCycleComplete,
}: AskKodaVisualProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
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
    if (!container || !stage) return

    const fit = () => {
      const r = container.getBoundingClientRect()
      const s = Math.min(r.height / 810, r.width / 400)
      stage.style.transform = `translate(-50%, -50%) scale(${s})`
    }

    const ro = new ResizeObserver(fit)
    ro.observe(container)
    fit()

    const q = <T extends Element>(sel: string) => stage.querySelector<T>(sel)

    const cur = q<HTMLDivElement>('.koda-ak-cursor')
    const dr = q<HTMLDivElement>('.koda-ak-dr')
    const scrim = q<HTMLDivElement>('.koda-ak-scrim')
    const chat = q<HTMLDivElement>('.koda-ak-chat')
    const empty = q<HTMLDivElement>('.koda-ak-empty')
    const ask = q<HTMLDivElement>('#koda-ak-ask')
    const sg = q<HTMLDivElement>('#koda-ak-sg')
    const inp = q<HTMLDivElement>('#koda-ak-inp')
    const sb = q<HTMLSpanElement>('#koda-ak-sb')
    const cv = q<HTMLSpanElement>('#koda-ak-cv')
    const ph = inp?.querySelector<HTMLElement>('.koda-ak-ph')
    const tx = inp?.querySelector<HTMLElement>('.koda-ak-t')

    if (!cur || !dr || !scrim || !chat || !empty || !ask || !sg || !inp || !sb || !cv || !ph || !tx) {
      return () => ro.disconnect()
    }

    const toEnd = () => {
      chat.scrollTo({ top: chat.scrollHeight, behavior: 'smooth' })
    }

    const addRow = (cls: string, html: string) => {
      const d = document.createElement('div')
      d.className = `koda-ak-br ${cls}`
      d.innerHTML = html
      chat.appendChild(d)
      window.setTimeout(toEnd, 60)
      return d
    }

    const setIn = (t: string) => {
      tx.textContent = t
      ph.style.display = t ? 'none' : ''
      sb.classList.toggle('on', Boolean(t))
    }

    const reset = () => {
      dr.classList.remove('peek', 'exp')
      scrim.classList.remove('on')
      Array.from(chat.querySelectorAll('.koda-ak-br')).forEach((n) => n.remove())
      empty.style.display = ''
      setIn('')
      inp.classList.remove('focus')
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      reset()
      dr.classList.add('peek')
      scrim.classList.add('on')
      empty.style.display = 'none'
      addRow('u', `<div class="koda-ak-bb u"><p>List all action items</p><time>11:04 AM</time></div>`)
      addRow(
        '',
        `<span class="koda-ak-kav">K</span><div class="koda-ak-bb k"><p>${A1.replace(/\n/g, '<br/>')}</p><time>11:04 AM</time></div>`,
      )
      return () => ro.disconnect()
    }

    const pb = createPlaybackController(active)
    playbackRef.current = pb
    const timers: number[] = []
    const sleep = pb.sleep

    const ctr = (el: Element): [number, number] => {
      const r = el.getBoundingClientRect()
      const s = stage.getBoundingClientRect()
      const k = s.width / 390 || 1
      return [(r.left + r.width / 2 - s.left) / k, (r.top + r.height / 2 - s.top) / k]
    }

    const tap = async (el: Element, fn?: () => Promise<void> | void) => {
      if (pb.isCancelled()) return
      const [px, py] = ctr(el)
      const x = px - 13
      const y = py - 13
      cur.style.transform = `translate3d(${x}px,${y}px,0)`
      await sleep(980)
      if (pb.isCancelled()) return
      cur.classList.add('down')
      el.classList.add('press')
      const rp = document.createElement('div')
      rp.className = 'koda-ak-rp'
      rp.style.left = `${x}px`
      rp.style.top = `${y}px`
      stage.appendChild(rp)
      timers.push(window.setTimeout(() => rp.remove(), 650))
      await sleep(200)
      if (pb.isCancelled()) return
      cur.classList.remove('down')
      await sleep(70)
      if (pb.isCancelled()) return
      el.classList.remove('press')
      if (fn) await fn()
    }

    const typeIn = async (t: string, sp: number) => {
      for (let i = 1; i <= t.length; i++) {
        if (pb.isCancelled()) return
        setIn(t.slice(0, i))
        await sleep(sp)
      }
    }

    const send = async (text: string, answer: string, t1: string, t2: string) => {
      if (pb.isCancelled()) return
      setIn('')
      const uBubble = document.createElement('div')
      uBubble.className = 'koda-ak-bb u'
      const uP = document.createElement('p')
      uP.textContent = text
      const uTime = document.createElement('time')
      uTime.textContent = t1
      uBubble.append(uP, uTime)
      const uRow = document.createElement('div')
      uRow.className = 'koda-ak-br u'
      uRow.appendChild(uBubble)
      chat.appendChild(uRow)
      timers.push(window.setTimeout(toEnd, 60))

      await sleep(480)
      if (pb.isCancelled()) return

      const ty = addRow(
        '',
        '<span class="koda-ak-kav">K</span><div class="koda-ak-tb"><i></i><i></i><i></i></div>',
      )
      await sleep(1300)
      ty.remove()
      if (pb.isCancelled()) return

      const kRow = addRow(
        '',
        `<span class="koda-ak-kav">K</span><div class="koda-ak-bb k"><p></p><time>${t2}</time></div>`,
      )
      const p = kRow.querySelector('p')
      if (!p) return
      const words = answer.split(/(\s+)/)
      let acc = ''
      for (let i = 0; i < words.length; i++) {
        if (pb.isCancelled()) return
        acc += words[i]
        p.textContent = acc
        if (/\S/.test(words[i])) {
          toEnd()
          await sleep(48)
        }
      }
    }

    const play = async () => {
      while (!pb.isCancelled()) {
        reset()
        cur.style.transform = 'translate3d(300px,690px,0)'
        cur.classList.add('show')
        await sleep(1200)
        if (pb.isCancelled()) break

        await tap(ask, async () => {
          dr.classList.add('peek')
          scrim.classList.add('on')
          await sleep(1000)
        })
        await tap(sg, async () => {
          empty.style.display = 'none'
          await send('List all action items', A1, '11:04 AM', '11:04 AM')
        })
        await sleep(1100)
        await tap(inp, async () => {
          inp.classList.add('focus')
          dr.classList.remove('peek')
          dr.classList.add('exp')
          await sleep(800)
          await typeIn('Who is handling the hardware follow-up?', 48)
          await sleep(350)
        })
        await tap(sb, async () => {
          inp.classList.remove('focus')
          await send('Who is handling the hardware follow-up?', A2, '11:05 AM', '11:05 AM')
        })
        await sleep(1800)
        await tap(cv, async () => {
          dr.classList.remove('exp', 'peek')
          scrim.classList.remove('on')
          await sleep(1100)
        })
        cur.classList.remove('show')
        await sleep(450)
        if (!pb.isCancelled()) onCycleRef.current?.()
        await sleep(300)
      }
    }

    if (document.fonts?.ready) {
      void document.fonts.ready.then(() => {
        if (!pb.isCancelled()) void play()
      })
    } else {
      void play()
    }

    return () => {
      pb.cancel()
      ro.disconnect()
      timers.forEach((id) => window.clearTimeout(id))
    }
  }, [])

  return (
    <div
      ref={containerRef}
      data-paused={active ? 'false' : 'true'}
      className={`relative bg-transparent ${className}`}
    >
      <style>{`
        .koda-ak-stage{position:absolute;left:50%;top:50%;width:390px;height:800px;transform-origin:center;transform:translate(-50%,-50%);font-family:var(--font-space-grotesk),"Space Grotesk",Inter,sans-serif}
        .koda-ak-phone{position:absolute;inset:0;border-radius:56px;background:#050506;padding:10px;box-shadow:0 0 0 2px #2a2a30,0 40px 120px rgba(240,115,58,.12)}
        .koda-ak-screen{position:relative;width:100%;height:100%;border-radius:46px;background:#121214;overflow:hidden;padding:64px 22px 0;color:#ecebe8}
        .koda-ak-island{position:absolute;top:12px;left:50%;width:104px;height:30px;margin-left:-52px;background:#000;border-radius:20px;z-index:30}
        .koda-ak-top{display:flex;align-items:center;justify-content:space-between;height:40px}
        .koda-ak-top h3{font-size:18px;font-weight:700;letter-spacing:-.2px;margin:0;color:#ecebe8}
        .koda-ak-top svg{width:22px;height:22px;stroke:#ecebe8;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
        .koda-ak-dots{display:flex;flex-direction:column;gap:3px;width:22px;align-items:center}.koda-ak-dots i{width:3px;height:3px;border-radius:50%;background:#ecebe8;display:block}
        .koda-ak-chips{display:flex;gap:8px;margin:14px 0 16px}
        .koda-ak-chip{display:flex;align-items:center;gap:7px;height:32px;padding:0 12px;border-radius:16px;background:#1d1d21;border:1px solid #2a2a30;font-size:13px;white-space:nowrap}
        .koda-ak-chip svg{width:14px;height:14px;stroke:#8a8a90;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
        .koda-ak-banner{display:flex;align-items:center;gap:12px;padding:14px 16px;border-radius:18px;background:rgba(255,92,58,.08);border:1px solid rgba(255,92,58,.3);font-size:15px;line-height:1.4}
        .koda-ak-banner .sp{width:20px;flex:none;color:#ff5c3a}.koda-ak-banner b{color:#ff5c3a;font-weight:700}
        .koda-ak-banner .arr{margin-left:auto;width:18px;stroke:#8a8a90;fill:none;stroke-width:2;stroke-linecap:round}
        .koda-ak-feed{margin-top:22px;display:flex;flex-direction:column;gap:20px}
        .koda-ak-msg{border-left:3px solid var(--col);padding-left:14px}
        .koda-ak-meta{display:flex;justify-content:space-between;margin-bottom:5px;font-size:12px}.koda-ak-meta b{color:var(--col);font-weight:700;font-size:13px}.koda-ak-meta span{color:#6c6c73}
        .koda-ak-txt{font-size:16px;line-height:1.5}
        .koda-ak-hl{text-decoration:underline;text-decoration-color:#ff5a3c;text-underline-offset:4px;text-decoration-thickness:2px;color:#8fb2ff}
        .koda-ak-foot{position:absolute;left:0;right:0;bottom:0;height:150px;background:linear-gradient(180deg,rgba(18,18,20,0),rgba(18,18,20,.94) 55%);z-index:7;pointer-events:none}
        .koda-ak-ask{position:absolute;left:16px;right:16px;bottom:30px;height:66px;border-radius:34px;background:rgba(34,34,38,.92);border:1px solid #303036;backdrop-filter:blur(16px);display:flex;align-items:center;padding:0 9px 0 26px;z-index:8;box-shadow:0 10px 30px rgba(0,0,0,.45);font-size:16px;color:#77777d;transition:transform .2s cubic-bezier(.3,.7,.4,1),background .2s}
        .koda-ak-ask.press{transform:scale(.97);background:rgba(48,48,54,.95)}
        .koda-ak-go{margin-left:auto;width:48px;height:48px;border-radius:50%;background:#ff5c3a;display:grid;place-items:center;box-shadow:0 6px 20px rgba(255,92,58,.45)}.koda-ak-go svg{width:22px;fill:#fff}
        .koda-ak-hbar{position:absolute;bottom:9px;left:50%;width:130px;height:5px;margin-left:-65px;border-radius:3px;background:#3a3a40;z-index:9}
        .koda-ak-scrim{position:absolute;inset:0;background:rgba(0,0,0,.45);opacity:0;pointer-events:none;transition:opacity .5s;z-index:10}.koda-ak-scrim.on{opacity:1}
        .koda-ak-dr{position:absolute;left:0;right:0;bottom:0;height:0;display:flex;flex-direction:column;background:#1c1b1b;border-radius:22px 22px 0 0;border:1px solid rgba(255,255,255,.07);border-bottom:0;overflow:hidden;z-index:12;transition:height .62s cubic-bezier(.32,.72,0,1);box-shadow:0 -20px 50px rgba(0,0,0,.5)}
        .koda-ak-dr.peek{height:430px}.koda-ak-dr.exp{height:690px}
        .koda-ak-grab{padding:12px 0 4px;display:grid;place-items:center;flex:none}.koda-ak-grab i{width:36px;height:4px;border-radius:2px;background:rgba(255,255,255,.18);display:block}
        .koda-ak-dh{display:flex;align-items:center;justify-content:space-between;padding:10px 20px;border-bottom:1px solid rgba(255,255,255,.07);flex:none}
        .koda-ak-dh div{display:flex;align-items:center;gap:8px;font-size:14px;font-weight:700;letter-spacing:.2px}.koda-ak-dh svg.s{width:16px;color:#ff5c3a}
        .koda-ak-cv{width:34px;height:34px;margin-right:-8px;border-radius:50%;display:grid;place-items:center;transition:background .15s}.koda-ak-cv.press{background:rgba(255,255,255,.12)}.koda-ak-cv svg{width:20px;stroke:#ffb4a4;fill:none;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
        .koda-ak-chat{flex:1;overflow-y:auto;scrollbar-width:none;padding:16px 16px 8px;display:flex;flex-direction:column;gap:16px}.koda-ak-chat::-webkit-scrollbar{display:none}
        .koda-ak-empty{display:flex;flex-direction:column;align-items:center;padding-top:6px;gap:6px}
        .koda-ak-empty svg{width:26px;color:rgba(255,92,58,.45)}
        .koda-ak-empty b{font-size:16px;font-weight:700;margin-top:2px}.koda-ak-empty small{font-size:13px;color:rgba(227,190,182,.6);margin-bottom:6px}
        .koda-ak-sgs{width:100%;display:flex;flex-direction:column;gap:8px}
        .koda-ak-sg{padding:11px 16px;border-radius:12px;background:rgba(255,92,58,.06);border:1px solid rgba(255,92,58,.15);font-size:13.5px;font-weight:500;transition:transform .2s cubic-bezier(.3,.7,.4,1),background .2s}
        .koda-ak-sg.press{transform:scale(.97);background:rgba(255,92,58,.16)}
        .koda-ak-br{display:flex;align-items:flex-end;gap:8px;animation:kodaAkIn .45s cubic-bezier(.22,1,.36,1) both}
        @keyframes kodaAkIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
        .koda-ak-br.u{justify-content:flex-end}
        .koda-ak-kav{width:26px;height:26px;border-radius:50%;background:rgba(255,92,58,.13);border:1px solid rgba(255,92,58,.25);display:grid;place-items:center;font-size:11px;font-weight:700;color:#ff5c3a;flex:none;margin-bottom:2px}
        .koda-ak-bb{max-width:80%;border-radius:16px;padding:10px 14px;display:flex;flex-direction:column;gap:4px}
        .koda-ak-bb p{font-size:14px;line-height:1.45;white-space:pre-line;margin:0}
        .koda-ak-bb time{font-size:10px;align-self:flex-end;color:rgba(227,190,182,.6)}
        .koda-ak-bb.u{background:#ff5c3a;border-bottom-right-radius:4px}.koda-ak-bb.u p{color:#fff}.koda-ak-bb.u time{color:rgba(255,255,255,.6)}
        .koda-ak-bb.k{background:#2a2a2a;border:1px solid rgba(255,255,255,.07);border-bottom-left-radius:4px}
        .koda-ak-tb{display:flex;gap:5px;align-items:center;background:#2a2a2a;border:1px solid rgba(255,255,255,.07);border-radius:16px;border-bottom-left-radius:4px;padding:14px}
        .koda-ak-tb i{width:6px;height:6px;border-radius:50%;background:rgba(227,190,182,.6);animation:kodaAkTd 1.1s ease-in-out infinite;display:block}.koda-ak-tb i:nth-child(2){animation-delay:.16s}.koda-ak-tb i:nth-child(3){animation-delay:.32s}
        @keyframes kodaAkTd{0%,60%,100%{opacity:.3;transform:none}30%{opacity:1;transform:translateY(-4px)}}
        .koda-ak-ir{display:flex;align-items:center;gap:10px;padding:12px 16px 28px;border-top:1px solid rgba(255,255,255,.07);background:#1c1b1b;flex:none}
        .koda-ak-in{flex:1;height:44px;border-radius:22px;background:#2a2a2a;border:1px solid rgba(255,255,255,.07);padding:0 16px;display:flex;align-items:center;font-size:14px;transition:border-color .2s,box-shadow .2s,transform .2s}
        .koda-ak-in.focus{border-color:rgba(255,92,58,.7);box-shadow:0 0 0 3px rgba(255,92,58,.14)}.koda-ak-in.press{transform:scale(.985)}
        .koda-ak-in .koda-ak-ph{color:rgba(227,190,182,.6)}.koda-ak-in .koda-ak-t{white-space:nowrap;overflow:hidden}
        .koda-ak-cr{display:none;width:2px;height:17px;background:#ff5c3a;margin-left:1px;animation:kodaAkBk .8s steps(1) infinite}.koda-ak-in.focus .koda-ak-cr{display:inline-block}
        @keyframes kodaAkBk{50%{opacity:0}}
        .koda-ak-sb{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:#2a2a2a;transition:background .25s,transform .18s cubic-bezier(.3,.7,.4,1),box-shadow .25s}
        .koda-ak-sb svg{width:19px;fill:rgba(227,190,182,.6);transition:fill .25s}
        .koda-ak-sb.on{background:#ff5c3a;box-shadow:0 0 14px rgba(255,92,58,.45)}.koda-ak-sb.on svg{fill:#5c0c00}.koda-ak-sb.press{transform:scale(.9)}
        .koda-ak-cursor{position:absolute;left:0;top:0;width:26px;height:26px;z-index:40;pointer-events:none;opacity:0;transition:transform .95s cubic-bezier(.4,0,.2,1),opacity .4s}
        .koda-ak-cursor.show{opacity:1}
        .koda-ak-cursor-dot{display:block;width:100%;height:100%;border-radius:50%;background:rgba(255,255,255,.2);border:1.5px solid rgba(255,255,255,.85);box-shadow:0 2px 10px rgba(0,0,0,.45);transition:transform .18s cubic-bezier(.3,.7,.4,1),background .18s}
        .koda-ak-cursor.down .koda-ak-cursor-dot{transform:scale(.72);background:rgba(255,255,255,.4)}
        .koda-ak-rp{position:absolute;width:26px;height:26px;border-radius:50%;border:2px solid rgba(255,255,255,.7);z-index:39;pointer-events:none;animation:kodaAkRp .6s ease-out forwards}
        @keyframes kodaAkRp{from{transform:scale(.6);opacity:.9}to{transform:scale(2.6);opacity:0}}
        [data-paused="true"] *,[data-paused="true"] *::before,[data-paused="true"] *::after{animation-play-state:paused!important}
      `}</style>

      <div ref={stageRef} className="koda-ak-stage" aria-hidden="true">
        <div className="koda-ak-phone">
          <div className="koda-ak-screen">
            <div className="koda-ak-island" />
            <div className="koda-ak-top">
              <svg viewBox="0 0 24 24">
                <path d="M15 5l-7 7 7 7" />
              </svg>
              <h3>Product roadmap sync</h3>
              <div className="koda-ak-dots">
                <i />
                <i />
                <i />
              </div>
            </div>

            <div className="koda-ak-chips">
              <div className="koda-ak-chip">
                <svg viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </svg>
                24m
              </div>
              <div className="koda-ak-chip">
                <svg viewBox="0 0 24 24">
                  <rect x="3" y="5" width="18" height="16" rx="3" />
                  <path d="M8 3v4M16 3v4M3 10h18" />
                </svg>
                Oct 24
              </div>
              <div className="koda-ak-chip">
                <svg viewBox="0 0 24 24">
                  <circle cx="9" cy="8" r="3.5" />
                  <path d="M2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5M16 5a3.5 3.5 0 010 7M18 14.8c2 .6 3.3 2.3 3.7 5" />
                </svg>
                4 Voices
              </div>
            </div>

            <div className="koda-ak-banner">
              <svg className="sp" viewBox="0 0 24 24" fill="currentColor">
                <path d="M10 3l1.6 4.6L16 9l-4.4 1.4L10 15l-1.6-4.6L4 9l4.4-1.4zM18 13l.9 2.5 2.6.9-2.6.9L18 20l-.9-2.7-2.6-.9 2.6-.9z" />
              </svg>
              <div>
                KODA found <b>3 action items</b> — tap to review
              </div>
              <svg className="arr" viewBox="0 0 24 24">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </div>

            <div className="koda-ak-feed">
              <div className="koda-ak-msg" style={{ '--col': '#f0733a' } as React.CSSProperties}>
                <div className="koda-ak-meta">
                  <b>Voice A</b>
                  <span>10:52 AM</span>
                </div>
                <div className="koda-ak-txt">
                  Good morning everyone. Let&apos;s look at the Q4 roadmap. We need to prioritize
                  the OLED display integration for the next prototype batch.
                </div>
              </div>
              <div className="koda-ak-msg" style={{ '--col': '#4f83f5' } as React.CSSProperties}>
                <div className="koda-ak-meta">
                  <b>Voice B</b>
                  <span>10:53 AM</span>
                </div>
                <div className="koda-ak-txt">
                  Agreed. However, we&apos;re still waiting on thermal dissipation reports. Sarah,
                  can you <span className="koda-ak-hl">reach out to the hardware engineering team</span>{' '}
                  by Friday?
                </div>
              </div>
              <div className="koda-ak-msg" style={{ '--col': '#b07af0' } as React.CSSProperties}>
                <div className="koda-ak-meta">
                  <b>Voice D</b>
                  <span>10:54 AM</span>
                </div>
                <div className="koda-ak-txt">
                  I&apos;ll handle that. Also, Mark mentioned we should update the firmware
                  documentation before launch.
                </div>
              </div>
              <div className="koda-ak-msg" style={{ '--col': '#3fbf8a' } as React.CSSProperties}>
                <div className="koda-ak-meta">
                  <b>Voice C</b>
                  <span>10:55 AM</span>
                </div>
                <div className="koda-ak-txt">
                  Makes sense. Can we also lock the supplier timeline for the display panels this
                  week and share the plan with the whole team?
                </div>
              </div>
              <div className="koda-ak-msg" style={{ '--col': '#f0733a' } as React.CSSProperties}>
                <div className="koda-ak-meta">
                  <b>Voice A</b>
                  <span>10:56 AM</span>
                </div>
                <div className="koda-ak-txt">Yes, let&apos;s confirm dates by Thursday.</div>
              </div>
            </div>

            <div className="koda-ak-foot" />
            <div className="koda-ak-ask" id="koda-ak-ask">
              Ask KODA…
              <span className="koda-ak-go">
                <svg viewBox="0 0 24 24">
                  <path d="M3 11.2L21 3l-8.2 18-2.3-7.5z" />
                </svg>
              </span>
            </div>
            <div className="koda-ak-hbar" />
            <div className="koda-ak-scrim" />

            <div className="koda-ak-dr">
              <div className="koda-ak-grab">
                <i />
              </div>
              <div className="koda-ak-dh">
                <div>
                  <svg className="s" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M10 3l1.6 4.6L16 9l-4.4 1.4L10 15l-1.6-4.6L4 9l4.4-1.4zM18 13l.9 2.5 2.6.9-2.6.9L18 20l-.9-2.7-2.6-.9 2.6-.9z" />
                  </svg>
                  KODA Intelligence
                </div>
                <span className="koda-ak-cv" id="koda-ak-cv">
                  <svg viewBox="0 0 24 24">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </span>
              </div>

              <div className="koda-ak-chat">
                <div className="koda-ak-empty">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M10 3l1.6 4.6L16 9l-4.4 1.4L10 15l-1.6-4.6L4 9l4.4-1.4zM18 13l.9 2.5 2.6.9-2.6.9L18 20l-.9-2.7-2.6-.9 2.6-.9z" />
                  </svg>
                  <b>Ask KODA anything</b>
                  <small>About this meeting</small>
                  <div className="koda-ak-sgs">
                    <div className="koda-ak-sg">Summarise this meeting</div>
                    <div className="koda-ak-sg" id="koda-ak-sg">
                      List all action items
                    </div>
                    <div className="koda-ak-sg">Who owns what task?</div>
                    <div className="koda-ak-sg">What decisions were made?</div>
                  </div>
                </div>
              </div>

              <div className="koda-ak-ir">
                <div className="koda-ak-in" id="koda-ak-inp">
                  <span className="koda-ak-t" />
                  <i className="koda-ak-cr" />
                  <span className="koda-ak-ph">Ask about this meeting...</span>
                </div>
                <span className="koda-ak-sb" id="koda-ak-sb">
                  <svg viewBox="0 0 24 24">
                    <path d="M3 11.2L21 3l-8.2 18-2.3-7.5z" />
                  </svg>
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="koda-ak-cursor">
          <span className="koda-ak-cursor-dot" />
        </div>
      </div>
    </div>
  )
}
