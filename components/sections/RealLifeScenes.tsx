'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { kodaContent, type SceneItem } from '@/content/koda'
import { Section } from '@/components/ui/Section'
import { Container } from '@/components/ui/Container'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Reveal } from '@/components/ui/Reveal'

function personSvg(cx: number, b: number, r: number, c: string) {
  return `<circle cx="${cx}" cy="${b - r * 3.2}" r="${r}" fill="${c}"/><path d="M${cx - r * 2.1} ${b}Q${cx - r * 2.1} ${b - r * 2} ${cx} ${b - r * 2}Q${cx + r * 2.1} ${b - r * 2} ${cx + r * 2.1} ${b}Z" fill="${c}"/>`
}

function waveBarsSvg(cx: number, y: number, d: number) {
  let s = ''
  for (let i = 0; i < 3; i++) {
    s += `<rect class="koda-room-bar" x="${cx - 8 + i * 7}" y="${y - 12}" width="3.5" height="14" rx="1.7" style="animation-delay:${d + i * 0.18}s"/>`
  }
  return s
}

function glowCircleSvg(cx: number, cy: number, r: number, o = 0.2) {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="rgba(255,92,58,${o})"/>`
}

function deviceSvg(cx: number, b: number, w: number) {
  const s = w / 100
  const h = 143.3 * s
  const m = b - h / 2
  return `<ellipse cx="${cx}" cy="${b + 1}" rx="${w * 0.62}" ry="5" fill="rgba(0,0,0,.55)"/><circle class="koda-room-ring" cx="${cx}" cy="${m}" r="${h * 0.5}"/><circle class="koda-room-ring r2" cx="${cx}" cy="${m}" r="${h * 0.5}"/><use href="#kodaRoom_dev" transform="translate(${cx - w / 2} ${b - h}) scale(${s})"/>`
}

function tableSvg(x: number, y: number, w: number, h: number, f = 'kodaRoom_gS') {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="url(#${f})"/><rect x="${x + 6}" y="${y}" width="${w - 12}" height="1.5" fill="rgba(255,255,255,.12)"/>`
}

const SCENE_MARKUP: Record<string, string> = {
  board:
    `<rect width="600" height="300" fill="url(#kodaRoom_gB)"/>` +
    glowCircleSvg(470, 40, 140, 0.22) +
    '<rect x="190" y="34" width="220" height="104" rx="10" fill="#0e1422" stroke="#27324f"/>' +
    [0, 1, 2, 3, 4]
      .map(
        (i) =>
          `<rect class="koda-room-grow" x="${214 + i * 36}" y="${60 + (i % 3) * 8}" width="20" height="${58 - (i % 3) * 8}" rx="3" fill="${i === 3 ? '#ff5c3a' : '#2b3b66'}" style="animation-delay:${i * 0.4}s"/>`,
      )
      .join('') +
    [80, 155, 225, 375, 445, 520]
      .map((x, i) => personSvg(x, 208, 15, i % 2 ? '#1a2340' : '#222c4c'))
      .join('') +
    waveBarsSvg(155, 150, 0) +
    waveBarsSvg(445, 150, 0.4) +
    tableSvg(40, 206, 520, 100) +
    [110, 205, 385, 470]
      .map((x) => `<rect x="${x}" y="222" width="62" height="7" rx="3" fill="#323d63"/>`)
      .join('') +
    deviceSvg(300, 240, 64),

  coffee:
    `<rect width="290" height="300" fill="url(#kodaRoom_gW)"/>` +
    glowCircleSvg(70, 90, 82, 0.22) +
    personSvg(46, 222, 17, '#2d1b1b') +
    personSvg(246, 222, 17, '#241616') +
    waveBarsSvg(46, 150, 0.1) +
    waveBarsSvg(246, 150, 0.5) +
    '<ellipse cx="145" cy="246" rx="125" ry="24" fill="url(#kodaRoom_gS2)"/><ellipse cx="145" cy="243" rx="120" ry="20" fill="#2a1c1c" stroke="rgba(255,255,255,.1)"/>' +
    [90, 196]
      .map(
        (x, i) =>
          `<rect x="${x}" y="228" width="20" height="15" rx="4" fill="#ebe5da"/><path d="M${x + 20} 232h4a3.5 3.5 0 010 8h-4" fill="none" stroke="#ebe5da" stroke-width="2"/><path class="koda-room-steam" d="M${x + 6} 224c-3-4 3-6 0-10M${x + 13} 224c-3-4 3-6 0-10" style="animation-delay:${i * 0.9}s"/>`,
      )
      .join('') +
    deviceSvg(145, 244, 54),

  field:
    `<rect width="290" height="300" fill="url(#kodaRoom_gT)"/>` +
    glowCircleSvg(228, 112, 62, 0.22) +
    '<path d="M0 190q60-50 110-20t90-25 90 30v125H0z" fill="#0f181c"/>' +
    '<g fill="none" stroke="#2b3f47" stroke-width="1.5"><rect x="28" y="70" width="74" height="132"/><path d="M28 114h74M28 158h74M28 70l74 44M28 114l74 44M28 158l74 44M102 70L28 114"/><path d="M120 202V40l60 22M120 56h60M180 62v34"/></g>' +
    '<rect x="0" y="212" width="290" height="88" fill="#0b1013"/>' +
    personSvg(242, 224, 14, '#1d2a30') +
    '<path d="M226 190a16 12 0 0132 0z" fill="#ff5c3a"/><rect x="223" y="189" width="38" height="4" rx="2" fill="#ff7a5c"/>' +
    waveBarsSvg(242, 160, 0.3) +
    '<rect x="86" y="206" width="118" height="42" rx="7" fill="url(#kodaRoom_gS)"/><rect x="92" y="206" width="106" height="1.5" fill="rgba(255,255,255,.14)"/>' +
    deviceSvg(145, 207, 50),

  class:
    `<rect width="290" height="300" fill="url(#kodaRoom_gP)"/>` +
    glowCircleSvg(210, 60, 90, 0.18) +
    '<rect x="26" y="38" width="238" height="86" rx="8" fill="#121623" stroke="#2c3452"/><path d="M44 62h110M44 82h160M44 102h70" stroke="#3a4770" stroke-width="3" stroke-linecap="round"/><path d="M170 100l16-26 16 20 18-30" fill="none" stroke="#ff5c3a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
    [60, 145, 230]
      .map((x, i) => personSvg(x, 214, 12, i === 1 ? '#2b2246' : '#221a3b'))
      .join('') +
    waveBarsSvg(145, 172, 0.2) +
    tableSvg(14, 214, 262, 100) +
    deviceSvg(145, 244, 52),

  interview:
    `<rect width="290" height="300" fill="url(#kodaRoom_gB)"/>` +
    glowCircleSvg(40, 230, 76, 0.2) +
    '<circle cx="190" cy="72" r="56" fill="none" stroke="rgba(255,255,255,.1)" stroke-width="1.5"/>' +
    personSvg(46, 224, 19, '#1f2947') +
    personSvg(246, 224, 19, '#181f38') +
    waveBarsSvg(46, 150, 0.1) +
    waveBarsSvg(246, 150, 0.6) +
    tableSvg(14, 216, 262, 100) +
    '<rect x="72" y="232" width="36" height="6" rx="2" fill="#e8e3d8"/><rect x="178" y="236" width="30" height="5" rx="2" fill="#3a4670"/>' +
    deviceSvg(145, 248, 52),

  home:
    `<rect width="600" height="300" fill="url(#kodaRoom_gW)"/>` +
    glowCircleSvg(480, 30, 150, 0.22) +
    '<rect x="122" y="56" width="240" height="136" rx="10" fill="#0a0b0f" stroke="#2a2f40"/><rect x="236" y="192" width="14" height="14" fill="#1a1d29"/><rect x="200" y="204" width="86" height="5" rx="2.5" fill="#1a1d29"/>' +
    [0, 1, 2, 3]
      .map(
        (i) =>
          `<rect x="${136 + (i % 2) * 108}" y="${70 + Math.floor(i / 2) * 58}" width="98" height="50" rx="7" fill="${i === 1 ? '#2a1713' : '#12151f'}" stroke="${i === 1 ? '#ff5c3a' : '#222838'}"/><circle cx="${185 + (i % 2) * 108}" cy="${86 + Math.floor(i / 2) * 58}" r="8" fill="${i === 1 ? '#4a2a22' : '#1b2030'}"/>`,
      )
      .join('') +
    '<circle class="koda-room-blink" cx="346" cy="68" r="3" fill="#ff4b3e"/>' +
    tableSvg(30, 206, 540, 100, 'kodaRoom_gS2') +
    '<rect x="70" y="186" width="30" height="22" rx="3" fill="#2b1d1c"/><circle cx="85" cy="176" r="14" fill="#21402f"/><circle cx="72" cy="184" r="11" fill="#1a3425"/><circle cx="98" cy="183" r="11" fill="#25492f"/>' +
    '<rect x="408" y="188" width="22" height="18" rx="4" fill="#ebe5da"/><path d="M430 192h4a3.5 3.5 0 010 8h-4" fill="none" stroke="#ebe5da" stroke-width="2"/>' +
    '<path d="M540 206v-70l-26-24" fill="none" stroke="#3a3238" stroke-width="4" stroke-linecap="round"/><path d="M500 106l28 8-8 20z" fill="#3a3238"/>' +
    deviceSvg(468, 242, 62),
}

export default function RealLifeScenes() {
  const trackRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start end', 'end start'],
  })

  const row1X = useTransform(scrollYProgress, [0, 1], [16, -16])
  const row2X = useTransform(scrollYProgress, [0, 1], [-16, 16])

  const row1 = kodaContent.realLifeScenes.scenes.slice(0, 3)
  const row2 = kodaContent.realLifeScenes.scenes.slice(3)

  return (
    <Section id="scenes" tone="dark-elevated">
      <style>{`
        .koda-room-card{position:relative;height:300px;border-radius:24px;overflow:hidden;border:1px solid #1e2740;background:#0c0d14;transition:transform .35s cubic-bezier(.16,1,.3,1),border-color .35s}
        .koda-room-card:hover{transform:translateY(-4px);border-color:rgba(255,92,58,.55)}
        .koda-room-card::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(8,8,10,0) 50%,rgba(8,8,10,.9));pointer-events:none}
        .koda-room-ring{fill:none;stroke:#ff5c3a;stroke-width:1.4;transform-box:fill-box;transform-origin:center;opacity:0;animation:kodaRoomRing 3.6s ease-out infinite}
        .koda-room-ring.r2{animation-delay:1.8s}
        @keyframes kodaRoomRing{0%{transform:scale(.55);opacity:.7}100%{transform:scale(3.1);opacity:0}}
        .koda-room-card:hover .koda-room-ring{animation-duration:2.2s}
        .koda-room-bar{fill:#ff5c3a;transform-box:fill-box;transform-origin:center bottom;animation:kodaRoomWave .9s ease-in-out infinite}
        @keyframes kodaRoomWave{0%,100%{transform:scaleY(.3)}50%{transform:scaleY(1)}}
        .koda-room-steam{fill:none;stroke:rgba(255,255,255,.35);stroke-width:2;stroke-linecap:round;animation:kodaRoomSteam 2.6s ease-in-out infinite}
        @keyframes kodaRoomSteam{0%{opacity:0;transform:translateY(4px)}40%{opacity:.8}100%{opacity:0;transform:translateY(-8px)}}
        .koda-room-blink{animation:kodaRoomBlink 1s steps(1) infinite}
        @keyframes kodaRoomBlink{50%{opacity:.25}}
        .koda-room-grow{transform-box:fill-box;transform-origin:center bottom;animation:kodaRoomGrow 3.4s ease-in-out infinite}
        @keyframes kodaRoomGrow{0%,100%{transform:scaleY(.55)}50%{transform:scaleY(1)}}
        @media (prefers-reduced-motion:reduce){.koda-room-ring,.koda-room-bar,.koda-room-steam,.koda-room-blink,.koda-room-grow{animation:none!important}}
      `}</style>

      {/* Shared SVG gradient definitions & KODA device asset */}
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <linearGradient id="kodaRoom_gB" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#15203f" />
            <stop offset="1" stopColor="#0b0c14" />
          </linearGradient>
          <linearGradient id="kodaRoom_gW" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2b1713" />
            <stop offset="1" stopColor="#0c0c10" />
          </linearGradient>
          <linearGradient id="kodaRoom_gT" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#10222a" />
            <stop offset="1" stopColor="#0a0c10" />
          </linearGradient>
          <linearGradient id="kodaRoom_gP" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#241838" />
            <stop offset="1" stopColor="#0c0c12" />
          </linearGradient>
          <linearGradient id="kodaRoom_gS" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#252c44" />
            <stop offset="1" stopColor="#141826" />
          </linearGradient>
          <linearGradient id="kodaRoom_gS2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2d1d1d" />
            <stop offset="1" stopColor="#171214" />
          </linearGradient>
          <image
            id="kodaRoom_dev"
            width="100"
            height="143.3"
            href="/assets/koda-device-live.png"
          />
        </defs>
      </svg>

      <Container>
        <Reveal>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl space-y-2.5">
              <Eyebrow>{kodaContent.realLifeScenes.eyebrow}</Eyebrow>
              <h2 className="font-display text-koda-h2 text-koda-text">
                {kodaContent.realLifeScenes.title}
              </h2>
            </div>
            <p className="max-w-sm text-sm text-koda-muted sm:text-base">
              {kodaContent.realLifeScenes.subtitle}
            </p>
          </div>
        </Reveal>

        <div ref={trackRef} className="mt-8 space-y-4">
          {[
            { scenes: row1, x: row1X, offset: 0 },
            { scenes: row2, x: row2X, offset: 3 },
          ].map((row, rowIdx) => (
            <motion.div
              key={rowIdx}
              style={{ x: row.x }}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
            >
              {row.scenes.map((scene: SceneItem, idx: number) => {
                const isWide = scene.size === 'wide'
                const viewBoxWidth = isWide ? 600 : 290
                const spanClass = isWide ? 'sm:col-span-2 lg:col-span-2' : 'col-span-1'

                return (
                  <Reveal key={scene.id} delayMs={(idx + row.offset) * 60} className={spanClass}>
                    <article className="koda-room-card">
                      <svg
                        className="absolute inset-0 h-full w-full"
                        viewBox={`0 0 ${viewBoxWidth} 300`}
                        preserveAspectRatio="xMidYMid slice"
                        role="img"
                        aria-label={scene.alt}
                        dangerouslySetInnerHTML={{ __html: SCENE_MARKUP[scene.id] ?? '' }}
                      />

                      <div className="relative z-10 flex h-full flex-col justify-end p-5 text-[#f3f1ed]">
                        <div className="mb-3 flex items-center">
                          <span className="rounded-[14px] bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur-md">
                            {scene.tag}
                          </span>
                        </div>
                        <h3 className="font-display text-[22px] font-bold tracking-tight">
                          {scene.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-snug text-[#cfcdc8]">{scene.subtitle}</p>
                      </div>
                    </article>
                  </Reveal>
                )
              })}
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  )
}
