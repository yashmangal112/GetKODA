'use client'

import { useEffect, useRef } from 'react'
import { createPlaybackController } from '@/lib/visualPlayback'

interface ActionItemsVisualProps {
  className?: string
  active?: boolean
  onCycleComplete?: () => void
}

const DEFAULT_SUM = 'Aligned on Q4 roadmap priorities and the OLED display integration.'
const DEFAULT_VOICES = ['Voice A', 'Voice B', 'Voice D', 'Voice C'] as const

/**
 * Converted from `KODA_ Action items + Edit meeting.html`.
 * Automated scripted interaction with pausable playback and scale-decoupled tap indicator.
 */
export default function ActionItemsVisual({
  className = '',
  active = true,
  onCycleComplete,
}: ActionItemsVisualProps) {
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
    const qa = <T extends Element>(sel: string) => Array.from(stage.querySelectorAll<T>(sel))

    const cur = q<HTMLDivElement>('.koda-ai-cursor')
    const scrim = q<HTMLDivElement>('.koda-ai-scrim')
    const sh1 = q<HTMLDivElement>('#koda-ai-sh1')
    const sh2 = q<HTMLDivElement>('#koda-ai-sh2')
    const menu = q<HTMLDivElement>('.koda-ai-menu')
    const banner = q<HTMLDivElement>('.koda-ai-banner')
    const toast = q<HTMLDivElement>('.koda-ai-toast')
    const sum = q<HTMLDivElement>('#koda-ai-fSum')
    const sumCnt = q<HTMLDivElement>('#koda-ai-sumCnt')
    const save = q<HTMLDivElement>('#koda-ai-save')
    const chev = q<HTMLDivElement>('#koda-ai-chev')
    const dots = q<HTMLDivElement>('#koda-ai-dots')
    const mEdit = q<HTMLDivElement>('#koda-ai-mEdit')
    const it3 = q<HTMLDivElement>('#koda-ai-it3')
    const tCal = q<HTMLDivElement>('#koda-ai-tCal')
    const tTask = q<HTMLDivElement>('#koda-ai-tTask')
    const tDoc = q<HTMLDivElement>('#koda-ai-tDoc')

    if (
      !cur ||
      !scrim ||
      !sh1 ||
      !sh2 ||
      !menu ||
      !banner ||
      !toast ||
      !sum ||
      !sumCnt ||
      !save ||
      !chev ||
      !dots ||
      !mEdit ||
      !it3 ||
      !tCal ||
      !tTask ||
      !tDoc
    ) {
      return () => ro.disconnect()
    }

    const updateCount = () => {
      const txt = sum.querySelector('.koda-ai-t')?.textContent ?? ''
      sumCnt.textContent = `${txt.length}/500`
    }

    const reset = () => {
      ;[sh1, sh2, menu, scrim, toast].forEach((e) => e.classList.remove('open', 'on'))
      banner.classList.remove('done')
      qa('.koda-ai-it').forEach((e, i) => e.classList.toggle('on', i < 2))
      qa('.koda-ai-tile').forEach((t) => t.classList.remove('ok', 'busy'))
      const tCalSmall = tCal.querySelector('small')
      const tTaskSmall = tTask.querySelector('small')
      const tDocSmall = tDoc.querySelector('small')
      if (tCalSmall) tCalSmall.textContent = 'Add 3 events'
      if (tTaskSmall) tTaskSmall.textContent = 'Create 3 tasks'
      if (tDocSmall) tDocSmall.textContent = 'Draft follow-up'
      qa('.koda-ai-inp').forEach((b) => b.classList.remove('focus'))
      qa('.koda-ai-inp.v .koda-ai-t').forEach((t) => {
        t.textContent = ''
      })
      const sumT = sum.querySelector('.koda-ai-t')
      if (sumT) sumT.textContent = DEFAULT_SUM
      updateCount()
      save.classList.remove('ok')
      save.textContent = 'Save changes'
      const L = ['Voice A', 'Voice B', 'Voice C', 'Voice D']
      qa<HTMLElement>('.koda-ai-nm').forEach((n) => {
        n.textContent = L[Number(n.dataset.v ?? 0)]
      })
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      reset()
      scrim.classList.add('on')
      sh1.classList.add('open')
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
      rp.className = 'koda-ai-rp'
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

    const focusBox = (box: Element) => {
      qa('.koda-ai-inp').forEach((b) => b.classList.remove('focus'))
      box.classList.add('focus')
    }

    const typeIn = async (box: Element, text: string, sp: number, append = false) => {
      const t = box.querySelector('.koda-ai-t')
      if (!t) return
      const base = append ? t.textContent ?? '' : ''
      for (let i = 1; i <= text.length; i++) {
        if (pb.isCancelled()) return
        t.textContent = base + text.slice(0, i)
        if (box === sum) updateCount()
        await sleep(sp)
      }
    }

    const runTile = async (tile: Element, endText: string) => {
      const s = tile.querySelector('small')
      tile.classList.add('busy')
      if (s) s.textContent = 'Adding…'
      await sleep(700)
      if (pb.isCancelled()) return
      tile.classList.remove('busy')
      tile.classList.add('ok')
      if (s) s.textContent = endText
    }

    const play = async () => {
      while (!pb.isCancelled()) {
        reset()
        cur.style.transform = 'translate3d(300px,700px,0)'
        cur.classList.add('show')
        await sleep(1200)
        if (pb.isCancelled()) break

        await tap(banner, async () => {
          scrim.classList.add('on')
          sh1.classList.add('open')
          await sleep(1000)
        })
        await tap(it3, async () => {
          it3.classList.add('on')
          await sleep(650)
        })
        await tap(tCal, () => runTile(tCal, '✓ 3 events added'))
        await sleep(450)
        await tap(tTask, () => runTile(tTask, '✓ 3 tasks created'))
        await sleep(450)
        await tap(tDoc, () => runTile(tDoc, '✓ Doc drafted'))
        await sleep(1000)
        await tap(chev, async () => {
          sh1.classList.remove('open')
          scrim.classList.remove('on')
          banner.classList.add('done')
          await sleep(1200)
        })
        await tap(dots, async () => {
          menu.classList.add('open')
          await sleep(900)
        })
        await tap(mEdit, async () => {
          menu.classList.remove('open')
          sh2.classList.add('open')
          scrim.classList.add('on')
          await sleep(1000)
        })
        await tap(sum, async () => {
          focusBox(sum)
          await sleep(450)
          await typeIn(sum, ' Hardware follow-ups are due Friday.', 32, true)
          await sleep(450)
        })
        const N = ['Rahul', 'Anita', 'Leo', 'Sarah']
        const V = qa('.koda-ai-inp.v')
        for (let i = 0; i < 4 && !pb.isCancelled(); i++) {
          if (!V[i]) continue
          await tap(V[i], async () => {
            focusBox(V[i])
            await typeIn(V[i], N[i], 80)
            await sleep(220)
          })
        }
        await tap(save, async () => {
          save.textContent = 'Saving…'
          await sleep(700)
          if (pb.isCancelled()) return
          save.classList.add('ok')
          save.textContent = '✓ Saved'
          await sleep(600)
          if (pb.isCancelled()) return
          qa('.koda-ai-inp').forEach((b) => b.classList.remove('focus'))
          sh2.classList.remove('open')
          scrim.classList.remove('on')
          await sleep(500)
          if (pb.isCancelled()) return
          qa<HTMLElement>('.koda-ai-nm').forEach((n) => {
            n.textContent = N[Number(n.dataset.v ?? 0)]
            n.classList.remove('flash')
            void n.offsetWidth
            n.classList.add('flash')
          })
          toast.classList.add('on')
          await sleep(2400)
          toast.classList.remove('on')
        })
        cur.classList.remove('show')
        await sleep(500)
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
        .koda-ai-stage{position:absolute;left:50%;top:50%;width:390px;height:800px;transform-origin:center;transform:translate(-50%,-50%);font-family:var(--font-space-grotesk),"Space Grotesk",Inter,sans-serif}
        .koda-ai-phone{position:absolute;inset:0;border-radius:56px;background:#050506;padding:10px;box-shadow:0 0 0 2px #2a2a30,0 40px 120px rgba(240,115,58,.12)}
        .koda-ai-screen{position:relative;width:100%;height:100%;border-radius:46px;background:#121214;overflow:hidden;padding:64px 22px 0;color:#ecebe8}
        .koda-ai-island{position:absolute;top:12px;left:50%;width:104px;height:30px;margin-left:-52px;background:#000;border-radius:20px;z-index:30}
        .koda-ai-top{display:flex;align-items:center;justify-content:space-between;height:40px}
        .koda-ai-top h3{font-size:18px;font-weight:700;letter-spacing:-.2px;margin:0;color:#ecebe8}
        .koda-ai-top svg{width:22px;height:22px;stroke:#ecebe8;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
        .koda-ai-hit{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;margin-right:-8px;transition:background .15s}
        .koda-ai-hit.press{background:rgba(255,255,255,.12)}
        .koda-ai-dots{display:flex;flex-direction:column;gap:3px}.koda-ai-dots i{width:3px;height:3px;border-radius:50%;background:#ecebe8;display:block}
        .koda-ai-chips{display:flex;gap:8px;margin:14px 0 16px}
        .koda-ai-chip{display:flex;align-items:center;gap:7px;height:32px;padding:0 12px;border-radius:16px;background:#1d1d21;border:1px solid #2a2a30;font-size:13px;white-space:nowrap}
        .koda-ai-chip svg{width:14px;height:14px;stroke:#8a8a90;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
        .koda-ai-banner{display:flex;align-items:center;gap:12px;padding:14px 16px;border-radius:18px;background:rgba(255,92,58,.08);border:1px solid rgba(255,92,58,.3);font-size:15px;line-height:1.4;transition:transform .2s cubic-bezier(.3,.7,.4,1),background .35s,border-color .35s;position:relative}
        .koda-ai-banner .sp{width:20px;flex:none;color:#ff5c3a}
        .koda-ai-banner b{color:#ff5c3a;font-weight:700}
        .koda-ai-banner .arr{margin-left:auto;width:18px;stroke:#8a8a90;fill:none;stroke-width:2;stroke-linecap:round}
        .koda-ai-banner.press{transform:scale(.98);background:rgba(255,92,58,.16)}
        .koda-ai-banner .t2{display:none}.koda-ai-banner.done .t1{display:none}.koda-ai-banner.done .t2{display:block}
        .koda-ai-banner.done{background:rgba(63,191,138,.08);border-color:rgba(63,191,138,.35)}.koda-ai-banner.done .sp,.koda-ai-banner.done b{color:#3fbf8a}
        .koda-ai-feed{margin-top:22px;display:flex;flex-direction:column;gap:20px}
        .koda-ai-msg{border-left:3px solid var(--col);padding-left:14px}
        .koda-ai-meta{display:flex;justify-content:space-between;margin-bottom:5px;font-size:12px}.koda-ai-meta b{color:var(--col);font-weight:700;font-size:13px}.koda-ai-meta span{color:#6c6c73}
        .koda-ai-txt{font-size:16px;line-height:1.5}
        .koda-ai-hl{text-decoration:underline;text-decoration-color:#ff5a3c;text-underline-offset:4px;text-decoration-thickness:2px;color:#8fb2ff}
        .koda-ai-nm.flash{animation:kodaAiFl .9s}@keyframes kodaAiFl{0%{opacity:0;transform:translateX(-6px)}100%{opacity:1;transform:none}}
        .koda-ai-scrim{position:absolute;inset:0;background:rgba(0,0,0,.58);opacity:0;pointer-events:none;transition:opacity .5s;z-index:10}.koda-ai-scrim.on{opacity:1}
        .koda-ai-sheet{position:absolute;left:0;right:0;bottom:0;background:#1a1a1d;border-radius:30px 30px 0 0;transform:translateY(104%);transition:transform .6s cubic-bezier(.32,.72,0,1);z-index:12;box-shadow:0 -24px 60px rgba(0,0,0,.6);padding:0 22px 30px}
        .koda-ai-sheet.open{transform:none}
        .koda-ai-grab{width:42px;height:4px;border-radius:2px;background:#3d3d44;margin:10px auto 14px}
        .koda-ai-shh{display:flex;align-items:center;gap:8px;padding-bottom:14px;border-bottom:1px solid #2a2a30}
        .koda-ai-shh b{font-size:16px;font-weight:700}.koda-ai-shh .sp{width:18px;color:#ff5c3a}.koda-ai-shh .x{margin-left:auto;width:22px;stroke:#8a8a90;fill:none;stroke-width:2;stroke-linecap:round}
        .koda-ai-chev{margin-left:auto;width:34px;height:34px;display:grid;place-items:center;border-radius:50%;margin-right:-8px;transition:background .15s}.koda-ai-chev.press{background:rgba(255,255,255,.12)}.koda-ai-chev svg{width:18px;stroke:#ff5c3a;fill:none;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
        .koda-ai-lead{margin:16px 0 12px;font-size:14.5px;color:#cfcdc8;line-height:1.45}
        .koda-ai-it{display:flex;align-items:flex-start;gap:12px;padding:11px 0;color:#8a8a90;transition:color .3s,transform .2s}.koda-ai-it.on{color:#ecebe8}.koda-ai-it.press{transform:scale(.98)}
        .koda-ai-cb{width:22px;height:22px;border-radius:6px;border:2px solid #55555c;flex:none;margin-top:1px;display:grid;place-items:center;transition:all .25s}
        .koda-ai-cb svg{width:14px;stroke:#fff;fill:none;stroke-width:3;stroke-linecap:round;stroke-linejoin:round;opacity:0;transform:scale(.4);transition:all .25s}
        .koda-ai-it.on .koda-ai-cb{background:#ff5c3a;border-color:#ff5c3a}.koda-ai-it.on .koda-ai-cb svg{opacity:1;transform:none}
        .koda-ai-it.press .koda-ai-cb{transform:scale(.8)}.koda-ai-cb svg path{stroke-dasharray:24;stroke-dashoffset:24;transition:stroke-dashoffset .35s .08s}.koda-ai-it.on .koda-ai-cb svg path{stroke-dashoffset:0}
        .koda-ai-it p{font-size:15px;line-height:1.4;margin:0}
        .koda-ai-due{display:inline-block;margin-top:5px;font-size:11px;font-weight:500;color:#8a8a90;padding:3px 8px;border-radius:9px;background:#26262b}
        .koda-ai-lab{margin:14px 0 10px;padding-top:14px;border-top:1px solid #2a2a30;font-size:11px;letter-spacing:.12em;color:#8b7d79;font-weight:700}
        .koda-ai-tiles{display:grid;grid-template-columns:1fr 1fr;gap:10px}
        .koda-ai-tile{display:flex;align-items:center;gap:10px;padding:11px;border-radius:16px;background:#232327;border:1px solid #2f2f35;transition:transform .2s cubic-bezier(.3,.7,.4,1),background .3s,border-color .3s}
        .koda-ai-tile.press{transform:scale(.96);background:#2c2c31}
        .koda-ai-tile .ic{width:36px;height:36px;border-radius:11px;display:grid;place-items:center;flex:none}
        .koda-ai-tile .ic svg{width:19px;height:19px;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
        .koda-ai-tile b{display:block;font-size:13.5px;font-weight:700}.koda-ai-tile small{display:block;margin-top:2px;font-size:11.5px;color:#8a8a90;transition:color .3s}
        .koda-ai-tile.ok{border-color:rgba(63,191,138,.5);background:rgba(63,191,138,.07)}.koda-ai-tile.ok small{color:#3fbf8a}
        .koda-ai-tile.busy small{color:#ff5c3a}
        .koda-ai-menu{position:absolute;top:100px;right:18px;width:262px;background:#1d1d20;border:1px solid #2e2e34;border-radius:20px;padding:6px;z-index:14;transform-origin:top right;transform:scale(.7);opacity:0;pointer-events:none;transition:transform .3s cubic-bezier(.2,.9,.3,1.15),opacity .2s;box-shadow:0 20px 50px rgba(0,0,0,.6)}
        .koda-ai-menu.open{transform:none;opacity:1}
        .koda-ai-mi{display:flex;align-items:center;gap:12px;padding:10px;border-radius:14px;transition:background .15s}
        .koda-ai-mi+.koda-ai-mi{border-top:1px solid #2a2a30}
        .koda-ai-mi.press{background:#2a2a2f}
        .koda-ai-mi .ic{width:38px;height:38px;border-radius:11px;background:#2a2a2f;display:grid;place-items:center;flex:none}
        .koda-ai-mi .ic svg{width:18px;stroke:#ecebe8;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
        .koda-ai-mi b{display:block;font-size:14.5px;font-weight:700}.koda-ai-mi small{display:block;font-size:11.5px;color:#8a8a90;margin-top:1px}
        .koda-ai-mi.dis{opacity:.4}.koda-ai-mi .soon{margin-left:auto;font-size:9px;font-weight:700;letter-spacing:.08em;padding:4px 7px;border-radius:7px;background:#34343a}
        .koda-ai-mi.arch b{color:#ff9d86}.koda-ai-mi.arch .ic{background:rgba(255,92,58,.16)}.koda-ai-mi.arch .ic svg{stroke:#ff9d86}
        .koda-ai-fl{margin:16px 0 8px;font-size:11px;letter-spacing:.12em;color:#8b7d79;font-weight:700}
        .koda-ai-fl span{display:block;margin-top:3px;letter-spacing:0;font-weight:400;font-size:12px;color:#7d7773}
        .koda-ai-inp{position:relative;min-height:44px;padding:12px 14px;border-radius:14px;background:#262629;border:1px solid #333339;font-size:15px;line-height:1.4;transition:border-color .2s,box-shadow .2s}
        .koda-ai-inp.focus{border-color:#ff5c3a;box-shadow:0 0 0 3px rgba(255,92,58,.15)}
        .koda-ai-inp.ta{min-height:80px}
        .koda-ai-cr{display:none;width:2px;height:17px;background:#ff5c3a;margin-left:1px;vertical-align:-3px;animation:kodaAiBk .8s steps(1) infinite}.koda-ai-inp.focus .koda-ai-cr{display:inline-block}
        @keyframes kodaAiBk{50%{opacity:0}}
        .koda-ai-cnt{text-align:right;margin-top:5px;font-size:11px;color:#8b7d79}
        .koda-ai-vr{display:flex;gap:10px;margin-bottom:8px}
        .koda-ai-vb{width:44px;height:44px;border-radius:12px;display:grid;place-items:center;font-size:13px;font-weight:700;flex:none;background:rgba(255,92,58,.14);border:1px solid rgba(255,92,58,.25)}
        .koda-ai-vr .koda-ai-inp{flex:1}
        .koda-ai-save{margin-top:14px;height:54px;border-radius:18px;background:#ff5c3a;display:grid;place-items:center;font-size:16px;font-weight:700;color:#3a0f05;box-shadow:0 10px 30px rgba(255,92,58,.35);transition:transform .15s,background .3s}
        .koda-ai-save.press{transform:scale(.97)}.koda-ai-save.ok{background:#3fbf8a;box-shadow:0 10px 30px rgba(63,191,138,.3)}
        .koda-ai-foot{position:absolute;left:0;right:0;bottom:0;height:150px;background:linear-gradient(180deg,rgba(18,18,20,0),rgba(18,18,20,.94) 55%);z-index:7;pointer-events:none}
        .koda-ai-ask{position:absolute;left:16px;right:16px;bottom:30px;height:66px;border-radius:34px;background:rgba(34,34,38,.92);border:1px solid #303036;backdrop-filter:blur(16px);display:flex;align-items:center;padding:0 9px 0 26px;z-index:8;box-shadow:0 10px 30px rgba(0,0,0,.45);font-size:16px;color:#77777d}
        .koda-ai-ask .go{margin-left:auto;width:48px;height:48px;border-radius:50%;background:#ff5c3a;display:grid;place-items:center;box-shadow:0 6px 20px rgba(255,92,58,.45)}.koda-ai-ask .go svg{width:22px;fill:#fff}
        .koda-ai-hbar{position:absolute;bottom:9px;left:50%;width:130px;height:5px;margin-left:-65px;border-radius:3px;background:#3a3a40;z-index:9}
        .koda-ai-toast{position:absolute;left:50%;bottom:112px;transform:translate(-50%,30px);opacity:0;z-index:20;display:flex;align-items:center;gap:8px;padding:11px 18px;border-radius:22px;background:#202024;border:1px solid #34343a;font-size:14px;font-weight:500;white-space:nowrap;transition:all .45s cubic-bezier(.22,1,.36,1)}
        .koda-ai-toast.on{opacity:1;transform:translate(-50%,0)}.koda-ai-toast svg{width:16px;stroke:#3fbf8a;fill:none;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
        .koda-ai-cursor{position:absolute;left:0;top:0;width:26px;height:26px;z-index:40;pointer-events:none;opacity:0;transition:transform .95s cubic-bezier(.4,0,.2,1),opacity .4s}
        .koda-ai-cursor.show{opacity:1}
        .koda-ai-cursor-dot{display:block;width:100%;height:100%;border-radius:50%;background:rgba(255,255,255,.2);border:1.5px solid rgba(255,255,255,.85);box-shadow:0 2px 10px rgba(0,0,0,.45);transition:transform .18s cubic-bezier(.3,.7,.4,1),background .18s}
        .koda-ai-cursor.down .koda-ai-cursor-dot{transform:scale(.72);background:rgba(255,255,255,.4)}
        .koda-ai-rp{position:absolute;width:26px;height:26px;border-radius:50%;border:2px solid rgba(255,255,255,.7);z-index:39;pointer-events:none;animation:kodaAiRp .6s ease-out forwards}
        @keyframes kodaAiRp{from{transform:scale(.6);opacity:.9}to{transform:scale(2.6);opacity:0}}
        [data-paused="true"] *,[data-paused="true"] *::before,[data-paused="true"] *::after{animation-play-state:paused!important}
      `}</style>

      <div ref={stageRef} className="koda-ai-stage" aria-hidden="true">
        <div className="koda-ai-phone">
          <div className="koda-ai-screen">
            <div className="koda-ai-island" />
            <div className="koda-ai-top">
              <svg viewBox="0 0 24 24">
                <path d="M15 5l-7 7 7 7" />
              </svg>
              <h3>Product roadmap sync</h3>
              <div className="koda-ai-hit" id="koda-ai-dots">
                <div className="koda-ai-dots">
                  <i />
                  <i />
                  <i />
                </div>
              </div>
            </div>

            <div className="koda-ai-chips">
              <div className="koda-ai-chip">
                <svg viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </svg>
                24m
              </div>
              <div className="koda-ai-chip">
                <svg viewBox="0 0 24 24">
                  <rect x="3" y="5" width="18" height="16" rx="3" />
                  <path d="M8 3v4M16 3v4M3 10h18" />
                </svg>
                Oct 24
              </div>
              <div className="koda-ai-chip">
                <svg viewBox="0 0 24 24">
                  <circle cx="9" cy="8" r="3.5" />
                  <path d="M2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5M16 5a3.5 3.5 0 010 7M18 14.8c2 .6 3.3 2.3 3.7 5" />
                </svg>
                4 Voices
              </div>
            </div>

            <div className="koda-ai-banner">
              <svg className="sp" viewBox="0 0 24 24" fill="currentColor">
                <path d="M10 3l1.6 4.6L16 9l-4.4 1.4L10 15l-1.6-4.6L4 9l4.4-1.4zM18 13l.9 2.5 2.6.9-2.6.9L18 20l-.9-2.7-2.6-.9 2.6-.9z" />
              </svg>
              <div>
                <span className="t1">
                  KODA found <b>3 action items</b> — tap to review
                </span>
                <span className="t2">
                  3 action items <b>synced</b> to Calendar, Tasks &amp; Docs
                </span>
              </div>
              <svg className="arr" viewBox="0 0 24 24">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </div>

            <div className="koda-ai-feed">
              <div className="koda-ai-msg" style={{ '--col': '#f0733a' } as React.CSSProperties}>
                <div className="koda-ai-meta">
                  <b className="koda-ai-nm" data-v="0">
                    {DEFAULT_VOICES[0]}
                  </b>
                  <span>10:52 AM</span>
                </div>
                <div className="koda-ai-txt">
                  Good morning everyone. Let&apos;s look at the Q4 roadmap. We need to prioritize
                  the OLED display integration for the next prototype batch.
                </div>
              </div>
              <div className="koda-ai-msg" style={{ '--col': '#4f83f5' } as React.CSSProperties}>
                <div className="koda-ai-meta">
                  <b className="koda-ai-nm" data-v="1">
                    {DEFAULT_VOICES[1]}
                  </b>
                  <span>10:53 AM</span>
                </div>
                <div className="koda-ai-txt">
                  Agreed. However, we&apos;re still waiting on thermal dissipation reports. Sarah,
                  can you <span className="koda-ai-hl">reach out to the hardware engineering team</span>{' '}
                  by Friday?
                </div>
              </div>
              <div className="koda-ai-msg" style={{ '--col': '#b07af0' } as React.CSSProperties}>
                <div className="koda-ai-meta">
                  <b className="koda-ai-nm" data-v="3">
                    {DEFAULT_VOICES[2]}
                  </b>
                  <span>10:54 AM</span>
                </div>
                <div className="koda-ai-txt">
                  I&apos;ll handle that. Also, Mark mentioned we should update the firmware
                  documentation before launch.
                </div>
              </div>
              <div className="koda-ai-msg" style={{ '--col': '#3fbf8a' } as React.CSSProperties}>
                <div className="koda-ai-meta">
                  <b className="koda-ai-nm" data-v="2">
                    {DEFAULT_VOICES[3]}
                  </b>
                  <span>10:55 AM</span>
                </div>
                <div className="koda-ai-txt">
                  Makes sense. Can we also lock the supplier timeline for the display panels this
                  week and share the plan with the whole team?
                </div>
              </div>
              <div className="koda-ai-msg" style={{ '--col': '#f0733a' } as React.CSSProperties}>
                <div className="koda-ai-meta">
                  <b className="koda-ai-nm" data-v="0">
                    {DEFAULT_VOICES[0]}
                  </b>
                  <span>10:56 AM</span>
                </div>
                <div className="koda-ai-txt">Yes, let&apos;s confirm dates by Thursday.</div>
              </div>
            </div>

            <div className="koda-ai-foot" />
            <div className="koda-ai-ask">
              Ask KODA…
              <span className="go">
                <svg viewBox="0 0 24 24">
                  <path d="M3 11.2L21 3l-8.2 18-2.3-7.5z" />
                </svg>
              </span>
            </div>
            <div className="koda-ai-hbar" />
            <div className="koda-ai-scrim" />

            {/* Action items sheet */}
            <div className="koda-ai-sheet" id="koda-ai-sh1">
              <div className="koda-ai-grab" />
              <div className="koda-ai-shh">
                <svg className="sp" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M10 3l1.6 4.6L16 9l-4.4 1.4L10 15l-1.6-4.6L4 9l4.4-1.4zM18 13l.9 2.5 2.6.9-2.6.9L18 20l-.9-2.7-2.6-.9 2.6-.9z" />
                </svg>
                <b>KODA Analysis</b>
                <div className="koda-ai-chev" id="koda-ai-chev">
                  <svg viewBox="0 0 24 24">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </div>
              </div>
              <p className="koda-ai-lead">Action items KODA found in this meeting:</p>
              <div className="koda-ai-it on">
                <span className="koda-ai-cb">
                  <svg viewBox="0 0 24 24">
                    <path d="M5 12.5l4.5 4.5L19 7" />
                  </svg>
                </span>
                <div>
                  <p>Reach out to the hardware engineering team</p>
                  <span className="koda-ai-due">By Friday</span>
                </div>
              </div>
              <div className="koda-ai-it on">
                <span className="koda-ai-cb">
                  <svg viewBox="0 0 24 24">
                    <path d="M5 12.5l4.5 4.5L19 7" />
                  </svg>
                </span>
                <div>
                  <p>Update the firmware documentation for the new battery profile</p>
                  <span className="koda-ai-due">Before launch</span>
                </div>
              </div>
              <div className="koda-ai-it" id="koda-ai-it3">
                <span className="koda-ai-cb">
                  <svg viewBox="0 0 24 24">
                    <path d="M5 12.5l4.5 4.5L19 7" />
                  </svg>
                </span>
                <div>
                  <p>Lock the supplier timeline for the display panels</p>
                  <span className="koda-ai-due">This week</span>
                </div>
              </div>

              <div className="koda-ai-lab">QUICK ACTIONS</div>
              <div className="koda-ai-tiles">
                <div className="koda-ai-tile" id="koda-ai-tCal">
                  <span className="ic" style={{ background: 'rgba(79,131,245,.18)' }}>
                    <svg viewBox="0 0 24 24" stroke="#7ea6ff">
                      <rect x="3" y="5" width="18" height="16" rx="3" />
                      <path d="M8 3v4M16 3v4M3 10h18" />
                    </svg>
                  </span>
                  <div>
                    <b>Google Calendar</b>
                    <small>Add 3 events</small>
                  </div>
                </div>
                <div className="koda-ai-tile" id="koda-ai-tTask">
                  <span className="ic" style={{ background: 'rgba(63,191,138,.18)' }}>
                    <svg viewBox="0 0 24 24" stroke="#5fd6a4">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M8 12.5l3 3 5-6" />
                    </svg>
                  </span>
                  <div>
                    <b>Task list</b>
                    <small>Create 3 tasks</small>
                  </div>
                </div>
                <div className="koda-ai-tile" id="koda-ai-tDoc">
                  <span className="ic" style={{ background: 'rgba(92,200,255,.16)' }}>
                    <svg viewBox="0 0 24 24" stroke="#7fd3ff">
                      <path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8zM14 3v5h5M9 13h6M9 17h6" />
                    </svg>
                  </span>
                  <div>
                    <b>Google Docs</b>
                    <small>Draft follow-up</small>
                  </div>
                </div>
                <div className="koda-ai-tile" id="koda-ai-tCopy">
                  <span className="ic" style={{ background: 'rgba(255,255,255,.08)' }}>
                    <svg viewBox="0 0 24 24" stroke="#cfcdc8">
                      <rect x="9" y="9" width="11" height="11" rx="2" />
                      <path d="M5 15V6a2 2 0 012-2h9" />
                    </svg>
                  </span>
                  <div>
                    <b>Copy list</b>
                    <small>As plain text</small>
                  </div>
                </div>
              </div>
            </div>

            {/* Overflow menu */}
            <div className="koda-ai-menu">
              <div className="koda-ai-mi" id="koda-ai-mEdit">
                <span className="ic">
                  <svg viewBox="0 0 24 24">
                    <path d="M4 20h4L19 9a2.8 2.8 0 00-4-4L4 16z" />
                  </svg>
                </span>
                <div>
                  <b>Edit meeting</b>
                  <small>Update title or summary</small>
                </div>
              </div>
              <div className="koda-ai-mi dis">
                <span className="ic">
                  <svg viewBox="0 0 24 24">
                    <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
                  </svg>
                </span>
                <div>
                  <b>Export</b>
                  <small>Coming soon</small>
                </div>
                <span className="soon">SOON</span>
              </div>
              <div className="koda-ai-mi arch">
                <span className="ic">
                  <svg viewBox="0 0 24 24">
                    <rect x="3" y="4" width="18" height="5" rx="1.5" />
                    <path d="M5 9v9a2 2 0 002 2h10a2 2 0 002-2V9M10 13h4" />
                  </svg>
                </span>
                <div>
                  <b>Archive</b>
                  <small>Hide from meetings list</small>
                </div>
              </div>
            </div>

            {/* Edit meeting sheet */}
            <div className="koda-ai-sheet" id="koda-ai-sh2">
              <div className="koda-ai-grab" />
              <div className="koda-ai-shh">
                <b>Edit meeting</b>
                <svg className="x" viewBox="0 0 24 24">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </div>
              <div className="koda-ai-fl">TITLE</div>
              <div className="koda-ai-inp">Product roadmap sync</div>
              <div className="koda-ai-cnt">20/120</div>
              <div className="koda-ai-fl" style={{ marginTop: 6 }}>
                SUMMARY
              </div>
              <div className="koda-ai-inp ta" id="koda-ai-fSum">
                <span className="koda-ai-t" />
                <i className="koda-ai-cr" />
              </div>
              <div className="koda-ai-cnt" id="koda-ai-sumCnt" />
              <div className="koda-ai-fl" style={{ marginTop: 6 }}>
                NAME THE VOICES<span>Help KODA recognise who&apos;s speaking</span>
              </div>
              {[
                { label: 'A', col: '#f0733a' },
                { label: 'B', col: '#4f83f5' },
                { label: 'C', col: '#3fbf8a' },
                { label: 'D', col: '#b07af0' },
              ].map((v) => (
                <div key={v.label} className="koda-ai-vr">
                  <span className="koda-ai-vb" style={{ color: v.col }}>
                    {v.label}
                  </span>
                  <div className="koda-ai-inp v">
                    <span className="koda-ai-t" />
                    <i className="koda-ai-cr" />
                  </div>
                </div>
              ))}
              <div className="koda-ai-save" id="koda-ai-save">
                Save changes
              </div>
            </div>

            <div className="koda-ai-toast">
              <svg viewBox="0 0 24 24">
                <path d="M5 12.5l4.5 4.5L19 7" />
              </svg>
              Meeting updated
            </div>
          </div>
        </div>
        <div className="koda-ai-cursor">
          <span className="koda-ai-cursor-dot" />
        </div>
      </div>
    </div>
  )
}
