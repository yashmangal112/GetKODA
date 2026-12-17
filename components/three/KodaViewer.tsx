'use client'

import * as THREE from 'three'
import { useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Environment, Lightformer, ContactShadows, Html, useCursor } from '@react-three/drei'
import { Font } from 'three/examples/jsm/loaders/FontLoader.js'

/* =====================================================================
   KODA 3D viewer
   Units: 1 unit = 10 mm.  Device = 52 x 75 x 5.5 mm -> 5.2 (x) by 7.5 (z) by 0.55 (y)
   Top face = +Y.  USB-C short edge faces +Z (towards the camera at start).
   Power button is on the right long edge (+X).
   ===================================================================== */

// <builders>
const W = 5.2 // short side (x)
const L = 7.5 // long side (z)
const T = 0.55 // thickness (y)
const R = 0.6 // corner radius
const TOP = T / 2 // y of the top face

/* ---- Colors ---- */
const NAVY = '#1B2A4A' // top surface (same navy as before)
const SIDE = '#1a2744' // side wall
const LETTER = '#c9ccd4' // silver lettering
const GLOW = '#8fc9ff' // icy light used when the device is on

/* ---- KODA lettering (carved into the top surface) ---- */
const FONT_SIZE = 0.95
const LETTER_SPACING = 0.02 // em
const ADV = { K: 0.626, O: 0.676, D: 0.666, A: 0.634 } // advance widths of Space Grotesk Bold
const CAP = 0.7 * FONT_SIZE
const LOGO_CENTER_X = -0.1
const LOGO_Z = 2.5
const KOD_W = (ADV.K + ADV.O + ADV.D + 3 * LETTER_SPACING) * FONT_SIZE
const A_W = ADV.A * FONT_SIZE
const LOGO_X0 = LOGO_CENTER_X - (KOD_W + A_W) / 2 // left edge of "KOD"
const A_X0 = LOGO_X0 + KOD_W // left edge of "A"
const A_CENTER_X = A_X0 + A_W / 2

const RECESS = 0.06 // how deep the top plate is cut (the groove floor)
const INLAY_DROP = 0.02 // silver letters sit this far below the surface
const INLAY_BEVEL = 0.01 // polished chamfer on the edge of every letter (catches light from every angle)
const GAP = 0.03 // thin groove around every letter (the "A" glows from inside this groove)

/* glyph outlines of K, O, D, A (Space Grotesk Bold) */
const GLYPHS = {"glyphs":{"K":{"ha":626,"o":"m 66 0 l 66 700 l 198 700 l 198 422 l 216 422 l 443 700 l 612 700 l 320 355 l 622 0 l 448 0 l 216 284 l 198 284 l 198 0"},"O":{"ha":676,"o":"m 338 -14 q 128 58 206 -14 q 50 266 50 131 l 50 434 q 128 642 50 569 q 338 714 206 714 q 548 642 470 714 q 626 434 626 569 l 626 266 q 548 58 626 131 q 338 -14 470 -14 m 338 104 q 453 147 412 104 q 494 262 494 190 l 494 438 q 453 553 494 510 q 338 596 412 596 q 224 553 265 596 q 182 438 182 510 l 182 262 q 224 147 182 190 q 338 104 265 104"},"D":{"ha":666,"o":"m 46 0 l 46 116 l 138 116 l 138 584 l 46 584 l 46 700 l 334 700 q 548 628 475 700 q 622 416 622 557 l 622 284 q 548 72 622 143 q 334 0 475 0 m 270 120 l 336 120 q 453 162 416 120 q 490 280 490 204 l 490 420 q 453 538 490 497 q 336 580 416 580 l 270 580"},"A":{"ha":634,"o":"m 18 0 l 202 700 l 432 700 l 616 0 l 480 0 l 442 154 l 192 154 l 154 0 m 223 276 l 411 276 l 326 617 l 308 617"}},"resolution":1000,"underlineThickness":50,"boundingBox":{"yMin":-200,"xMin":0,"yMax":800,"xMax":800},"familyName":"Space Grotesk Bold"}

function roundedRectShape(w: number, h: number, r: number) {
  const s = new THREE.Shape()
  const x = -w / 2
  const y = -h / 2
  s.moveTo(x + r, y)
  s.lineTo(x + w - r, y)
  s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false)
  s.lineTo(x + w, y + h - r)
  s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false)
  s.lineTo(x + r, y + h)
  s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false)
  s.lineTo(x, y + r)
  s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false)
  return s
}

// extrude flat shapes, lay them on the XZ plane and lift them to height y0
// offset < 0 shrinks the outline, offset > 0 grows it
function flat(shapes: THREE.Shape[], depth: number, y0: number, offset = 0, bevel = 0) {
  const geo = new THREE.ExtrudeGeometry(
    shapes,
    offset === 0 && bevel === 0
      ? { depth, bevelEnabled: false, curveSegments: 48 }
      : {
          depth,
          bevelEnabled: true,
          bevelThickness: bevel || 0.0005,
          bevelSize: bevel,
          bevelOffset: offset,
          bevelSegments: bevel ? 6 : 1,
          curveSegments: 48,
        },
  )
  geo.rotateX(-Math.PI / 2) // shape y -> -z, extrusion -> +y
  geo.translate(0, y0, 0)
  return geo
}

// one glyph, moved to its place on the top face (shape space: x = world x, y = -world z)
function glyph(font: Font, ch: 'K' | 'O' | 'D' | 'A', x0: number) {
  const dy = -LOGO_Z - CAP / 2
  const pt = (p: THREE.Vector2) => new THREE.Vector2(p.x + x0, p.y + dy)
  return font.generateShapes(ch, FONT_SIZE).map((s) => {
    const out = new THREE.Shape(s.getPoints(48).map(pt))
    out.holes = s.holes.map((h) => new THREE.Path(h.getPoints(48).map(pt)))
    return out
  })
}

function buildGeometries() {
  const font = new Font(GLYPHS as any) // eslint-disable-line @typescript-eslint/no-explicit-any
  const step = (ch: keyof typeof ADV) => (ADV[ch] + LETTER_SPACING) * FONT_SIZE
  const K = glyph(font, 'K', LOGO_X0)
  const O = glyph(font, 'O', LOGO_X0 + step('K'))
  const D = glyph(font, 'D', LOGO_X0 + step('K') + step('O'))
  const A = glyph(font, 'A', A_X0)
  const kod = [...K, ...O, ...D]
  const all = [...kod, ...A]

  // top plate = rounded slab with the letters cut out (their counters, like the inside of the O, stay)
  const plateShape = roundedRectShape(W, L, R)
  const islands: THREE.Shape[] = []
  for (const s of all) {
    plateShape.holes.push(new THREE.Path(s.getPoints(48)))
    for (const h of s.holes) islands.push(new THREE.Shape(h.getPoints(48)))
  }

  const floorY = TOP - RECESS
  const inlayDepth = RECESS - INLAY_DROP

  return {
    lower: flat([roundedRectShape(W, L, R)], T - RECESS, -T / 2),
    plate: flat([plateShape, ...islands], RECESS, floorY),
    inlayKOD: flat(kod, inlayDepth - 2 * INLAY_BEVEL, floorY + INLAY_BEVEL, -GAP, INLAY_BEVEL),
    inlayA: flat(A, inlayDepth - 2 * INLAY_BEVEL, floorY + INLAY_BEVEL, -GAP, INLAY_BEVEL),
    grooveA: flat(A, 0.002, floorY + 0.001), // the light inside the groove
    haloA: [0.03, 0.065].map((o) => flat(A, 0.0005, TOP + 0.0015, o)), // soft light bleeding onto the surface
  }
}
// </builders>

const RIM_WIDTH = 0.06
const RIM_BEVEL = 0.03
const RIM_DEPTH = 0.02
const RIM_HEIGHT = RIM_DEPTH + 2 * RIM_BEVEL

/* The 12 microphone points (hidden until you hover the "12-microphone array" dot, or the device is on) */
const MICS: [number, number][] = [
  [-2.2, -3.4], [-0.85, -3.4], [0.85, -3.4], [2.2, -3.4], // top row
  [-2.2, -1.15], [2.2, -1.15], // sides
  [-2.2, 1.15], [2.2, 1.15],
  [-2.2, 3.4], [-0.85, 3.4], [0.85, 3.4], [2.2, 3.4], // bottom row
]

/* ---- Hover details. Edit the texts here ---- */
type FeatureId = 'power' | 'usbc' | 'mics' | 'logo' | 'edge'

type V3 = [number, number, number]
const FEATURES: Record<FeatureId, { title: string; text: string; pos: V3; normal: V3 }> = {
  power: {
    title: 'Power button',
    text: 'Press once to start listening, press again to stop. It sits almost flush with the body so it never gets pressed by accident.',
    // pos: [W / 2 + 0.22, 0, -1.2],
    // pos: [W / 2 + 0.32, 0.06, -1.2],
    pos: [W / 2, 1.06, 1.2],
    normal: [1, 0, 0],
  },
  usbc: {
    title: 'USB-C port',
    text: 'Charge KODA and move your recordings with any standard USB-C cable.',
    pos: [0, 0, L / 2 + 0.22],
    normal: [0, 0, 1],
  },
  mics: {
    title: '12-microphone array',
    text: 'Twelve beamforming microphones are hidden in the surface and pick up every voice at the table. When KODA is listening, they pulse softly.',
    pos: [0, TOP + 0.22, -3.4],
    normal: [0, 1, 0],
  },
  logo: {
    title: 'Listening light',
    text: 'The A of the KODA mark lights up from inside its groove while the device is on, so everyone in the room can see it is listening.',
    pos: [A_CENTER_X, TOP + 0.22, 3.02],
    normal: [0, 1, 0],
  },
  edge: {
    title: 'Silver glass edge',
    text: 'A slim chamfered edge of clear glass with a silver shine frames the polished anodized aluminum body.',
    pos: [W / 2 + 0.16, TOP + 0.02, 2.3],
    normal: [1, 0, 0],
  },
}
const FEATURE_IDS = Object.keys(FEATURES) as FeatureId[]

/* ---------- geometry hooks ---------- */

// Clear chamfer ring that runs around the top (and bottom) edge
function useRimGeometry() {
  return useMemo(() => {
    const grow = 0.006 // ring sits 0.003 proud of the body so the two never z-fight
    const ow = W + grow - 2 * RIM_BEVEL
    const ol = L + grow - 2 * RIM_BEVEL
    const outer = roundedRectShape(ow, ol, R - RIM_BEVEL)
    outer.holes.push(roundedRectShape(ow - 2 * RIM_WIDTH, ol - 2 * RIM_WIDTH, R - RIM_BEVEL - RIM_WIDTH))
    const geo = new THREE.ExtrudeGeometry(outer, {
      depth: RIM_DEPTH,
      bevelEnabled: true,
      bevelThickness: RIM_BEVEL,
      bevelSize: RIM_BEVEL,
      bevelSegments: 3,
      curveSegments: 48,
    })
    geo.center()
    geo.rotateX(-Math.PI / 2)
    return geo
  }, [])
}

// USB-C: thin metal shell + dark cavity + center tongue (flat shapes on the front edge)
function usePortGeometries() {
  return useMemo(() => {
    const extrude = (w: number, h: number, depth: number) =>
      new THREE.ExtrudeGeometry(roundedRectShape(w, h, h / 2), { depth, bevelEnabled: false, curveSegments: 32 })
    return {
      shell: extrude(0.66, 0.2, 0.03),
      cavity: extrude(0.58, 0.13, 0.04),
      tongue: new THREE.BoxGeometry(0.4, 0.022, 0.04),
    }
  }, [])
}

/* ---------- textures ---------- */

// Fine grain (anodized aluminum): used for roughness + bump
function useGrain() {
  return useMemo(() => {
    const size = 512
    const c = document.createElement('canvas')
    c.width = c.height = size
    const g = c.getContext('2d')!
    const img = g.createImageData(size, size)
    for (let i = 0; i < img.data.length; i += 4) {
      const v = 185 + Math.random() * 45
      img.data[i] = img.data[i + 1] = img.data[i + 2] = v
      img.data[i + 3] = 255
    }
    g.putImageData(img, 0, 0)
    const t = new THREE.CanvasTexture(c)
    t.wrapS = t.wrapT = THREE.RepeatWrapping
    t.repeat.set(3, 3)
    t.anisotropy = 8
    t.minFilter = THREE.LinearMipmapLinearFilter
    t.magFilter = THREE.LinearFilter
    t.generateMipmaps = true
    return t
  }, [])
}

// Soft radial glow
function useGlowTexture() {
  return useMemo(() => {
    const c = document.createElement('canvas')
    c.width = c.height = 256
    const g = c.getContext('2d')!
    const grad = g.createRadialGradient(128, 128, 0, 128, 128, 128)
    grad.addColorStop(0, 'rgba(255,255,255,1)')
    grad.addColorStop(0.35, 'rgba(255,255,255,0.35)')
    grad.addColorStop(1, 'rgba(255,255,255,0)')
    g.fillStyle = grad
    g.fillRect(0, 0, 256, 256)
    return new THREE.CanvasTexture(c)
  }, [])
}

/* ---------- one microphone point ---------- */
/* Hidden at start. Hover the "12-microphone array" dot and the pinholes fade in (off look).
   When the device is on, the holes light up and sound-wave rings expand from them, one mic after another. */

const RING_GEO = new THREE.RingGeometry(0.9, 1, 48)

function Mic({
  x,
  z,
  index,
  level,
  reveal,
  onSince,
}: {
  x: number
  z: number
  index: number
  level: React.MutableRefObject<number>
  reveal: React.MutableRefObject<number>
  onSince: React.MutableRefObject<number>
}) {
  const ripple = useRef<(THREE.Mesh | null)[]>([])
  const mats = useMemo(
    () => ({
      hole: new THREE.MeshBasicMaterial({ color: '#04070d', transparent: true, opacity: 0, depthWrite: false }),
      ring: new THREE.MeshStandardMaterial({
        color: '#aeb8c8',
        metalness: 1,
        roughness: 0.3,
        transparent: true,
        opacity: 0,
        depthWrite: false,
      }),
      core: new THREE.MeshBasicMaterial({
        color: '#e8f5ff',
        transparent: true,
        opacity: 0,
        depthWrite: false,
        toneMapped: false,
      }),
      waves: [0, 1].map(
        () =>
          new THREE.MeshBasicMaterial({
            color: GLOW,
            transparent: true,
            opacity: 0,
            depthWrite: false,
            toneMapped: false,
            side: THREE.DoubleSide,
          }),
      ),
    }),
    [],
  )

  useFrame((state) => {
    const t = state.clock.elapsedTime
    // each mic wakes up a little after the previous one
    const wake = THREE.MathUtils.clamp((t - onSince.current - index * 0.07) / 0.35, 0, 1)
    const act = level.current * wake
    const vis = Math.max(act, reveal.current)

    mats.hole.opacity = vis * 0.95
    mats.ring.opacity = vis
    mats.core.opacity = Math.min(1, act * (0.7 + 0.3 * Math.sin(t * 3 + index)))
    for (let k = 0; k < 2; k++) {
      const p = (t * 0.55 + index * 0.11 + k * 0.5) % 1
      const mesh = ripple.current[k]
      if (mesh) mesh.scale.setScalar(0.06 + p * 0.42)
      mats.waves[k].opacity = Math.min(1, act * Math.pow(1 - p, 1.6) * 0.6)
    }
  })

  return (
    <group position={[x, TOP, z]}>
      <mesh position={[0, 0.003, 0]} rotation={[-Math.PI / 2, 0, 0]} material={mats.hole}>
        <circleGeometry args={[0.042, 24]} />
      </mesh>
      <mesh position={[0, 0.003, 0]} rotation={[-Math.PI / 2, 0, 0]} material={mats.ring}>
        <ringGeometry args={[0.046, 0.06, 24]} />
      </mesh>
      <mesh position={[0, 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]} material={mats.core}>
        <circleGeometry args={[0.04, 24]} />
      </mesh>
      {[0, 1].map((k) => (
        <mesh
          key={k}
          ref={(m) => {
            ripple.current[k] = m
          }}
          position={[0, 0.006, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          geometry={RING_GEO}
          material={mats.waves[k]}
        />
      ))}
    </group>
  )
}

/* ---------- hover pin (a small dot that follows the device while it rotates) ---------- */

const _pos = new THREE.Vector3()
const _dir = new THREE.Vector3()
const _nrm = new THREE.Vector3()
const _quat = new THREE.Quaternion()

function Pin({
  id,
  active,
  setActive,
  onPress,
}: {
  id: FeatureId
  active: FeatureId | null
  setActive: (id: FeatureId | null) => void
  onPress?: () => void
}) {
  const holder = useRef<THREE.Group>(null)
  const btn = useRef<HTMLButtonElement>(null)

  // fade the dot in when its side of the device faces the camera, out when it turns away
useFrame(({ camera }) => {
    if (!holder.current || !btn.current) return
    holder.current.getWorldPosition(_pos)
    holder.current.getWorldQuaternion(_quat) // <-- add this
    _dir.copy(camera.position).sub(_pos).normalize()
    _nrm.set(...FEATURES[id].normal).applyQuaternion(_quat) // <-- apply _quat
    const o = THREE.MathUtils.clamp((_dir.dot(_nrm) + 0.05) / 0.25, 0, 1)
    btn.current.style.opacity = String(o)
    btn.current.style.pointerEvents = o > 0.25 ? 'auto' : 'none'
  })

return (
    <group ref={holder} position={FEATURES[id].pos}>
      <Html center zIndexRange={[40, 10]}> {/* <-- was [20, 0] */}
        <button
          ref={btn}
          type="button"
          className="koda-pin"
          data-active={active === id}
          data-cursor={id === 'power' ? 'power' : 'hotspot'}
          aria-label={FEATURES[id].title}
          onMouseEnter={() => setActive(id)}
          onMouseLeave={() => setActive(null)}
          onFocus={() => setActive(id)}
          onBlur={() => setActive(null)}
          onClick={(e) => {
            e.stopPropagation() // <-- add this
            setActive(id)
            onPress?.()
          }}
        />
      </Html>
    </group>
  )
}

/* ---------- the device ---------- */

function Koda({
  on,
  onToggle,
  active,
  setActive,
}: {
  on: boolean
  onToggle: () => void
  active: FeatureId | null
  setActive: (id: FeatureId | null) => void
}) {
  const grain = useGrain()
  const glowTex = useGlowTexture()
  const geos = useMemo(buildGeometries, [])
  const rimGeo = useRimGeometry()
  const port = usePortGeometries()

  const group = useRef<THREE.Group>(null)
  const powerBtnRef = useRef<THREE.Mesh>(null) // <-- add this
  const level = useRef(0) // 0 = off, 1 = on (animated)
  const reveal = useRef(0) // 0 = mics hidden, 1 = shown (hovering the mic dot)
  const onSince = useRef(-100) // clock time when it was switched on
  const wasOn = useRef(false)
  const pressImpulse = useRef(0) // <-- add this
  const pressDepth = useRef(0)   // <-- add this
  const floorGlow = useRef<THREE.MeshBasicMaterial>(null)

  // materials we animate
  const mats = useMemo(
    () => ({
      grooveA: new THREE.MeshBasicMaterial({ color: GLOW, transparent: true, opacity: 0, toneMapped: false }),
      halo: [0, 1].map(
        () =>
          new THREE.MeshBasicMaterial({
            color: GLOW,
            transparent: true,
            opacity: 0,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            toneMapped: false,
          }),
      ),
      inlayA: new THREE.MeshPhysicalMaterial({
        color: LETTER,
        metalness: 1,
        roughness: 0.16,
        clearcoat: 0.6,
        clearcoatRoughness: 0.08,
        envMapIntensity: 1.5,
      }),
    }),
    [],
  )
  const cSilver = useMemo(() => new THREE.Color(LETTER), [])
  const cDim = useMemo(() => new THREE.Color('#6f7e99'), [])

  const [hoverCursor, setHoverCursor] = useState(false)
  const triggerPress = () => {
    pressImpulse.current = 1
    onToggle()
  }
  useCursor(hoverCursor)

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime
    if (on !== wasOn.current) {
      if (on) onSince.current = t
      pressImpulse.current = 1 // <-- triggers press even when using bottom "Power on/off" button
    }
    wasOn.current = on

    pressImpulse.current = THREE.MathUtils.damp(pressImpulse.current, 0, 14, dt)
    pressDepth.current = THREE.MathUtils.damp(pressDepth.current, pressImpulse.current * 0.055, 28, dt)
    if (powerBtnRef.current) {
      powerBtnRef.current.position.x = W / 2 + 0.015 - pressDepth.current
    }

    level.current = THREE.MathUtils.damp(level.current, on ? 1 : 0, 5, dt)
    reveal.current = THREE.MathUtils.damp(reveal.current, active === 'mics' ? 1 : 0, 8, dt)
    const l = level.current
    const breathe = 0.85 + 0.15 * Math.sin(t * 2.2)

    // the A: light comes out of the groove around it
    mats.grooveA.opacity = l * breathe
    mats.halo[0].opacity = l * 0.1 * breathe
    mats.halo[1].opacity = l * 0.05 * breathe
    mats.inlayA.color.lerpColors(cSilver, cDim, l * 0.5)

    if (floorGlow.current) floorGlow.current.opacity = l * 0.2 * breathe
    if (group.current) group.current.position.y = Math.sin(t * 0.8) * 0.04 // gentle floating
  })

const press = (e: { stopPropagation: () => void }) => {
    e.stopPropagation()
    triggerPress() // <-- was onToggle()
  }
  const hoverPower = {
    onPointerOver: (e: { stopPropagation: () => void }) => {
      e.stopPropagation()
      setHoverCursor(true)
      setActive('power')
    },
    onPointerOut: () => {
      setHoverCursor(false)
      setActive(null)
    },
  }

  return (
    <>
      <group ref={group}>
        {/* LOWER BODY (the groove floor is its top face) */}
        <mesh geometry={geos.lower}>
          <meshPhysicalMaterial attach="material-0" color="#16223c" metalness={0.5} roughness={0.5} clearcoat={0.3} />
          <meshPhysicalMaterial attach="material-1" color={SIDE} metalness={0.6} roughness={0.34} clearcoat={0.5} clearcoatRoughness={0.25} />
        </mesh>

        {/* TOP PLATE: same navy as before, with a little more polish; letters are cut out of it */}
        <mesh geometry={geos.plate}>
          <meshPhysicalMaterial
  attach="material-0"
  color={NAVY}
  metalness={0.2}          // was 0.75
  roughness={0.5}          // was 0.42
  roughnessMap={grain}
  bumpMap={grain}
  bumpScale={0.04}
  clearcoat={0.25}         // was 0.65
  clearcoatRoughness={0.5} // was 0.22
  emissive={NAVY}          // new
  emissiveIntensity={0.5}  // new: keeps the navy the same from every angle
  envMapIntensity={0.7}    // new
/>
          {/* the walls of the letter grooves (and the plate edge under the glass): polished metal */}
          <meshPhysicalMaterial attach="material-1" color="#7d8ba5" metalness={1} roughness={0.18} clearcoat={0.6} clearcoatRoughness={0.1} />
        </mesh>

        {/* SILVER LETTERS inlaid in the recess (a thin groove runs around each letter) */}
        <mesh geometry={geos.inlayKOD}>
          <meshPhysicalMaterial color={LETTER} metalness={1} roughness={0.16} clearcoat={0.6} clearcoatRoughness={0.08} envMapIntensity={1.5} />
        </mesh>
        <mesh geometry={geos.inlayA} material={mats.inlayA} />

        {/* the A's light: sits at the bottom of its groove, so it glows out of the depth */}
        <mesh geometry={geos.grooveA} material={mats.grooveA} />
        {geos.haloA.map((g, i) => (
          <mesh key={i} geometry={g} material={mats.halo[i]} />
        ))}

        {/* SILVER + TRANSPARENT CHAMFER EDGE: top and bottom */}
        {[1, -1].map((s) => (
          <mesh
            key={s}
            geometry={rimGeo}
            position={[0, s * (TOP + 0.003 - RIM_HEIGHT / 2), 0]}
            rotation={[s === 1 ? 0 : Math.PI, 0, 0]}
          >
            <meshPhysicalMaterial
              color="#e3e9f2"
              metalness={0.4} /* the silver part: higher = more silver, lower = more see-through */
              roughness={0.08}
              transmission={1}
              thickness={0.12}
              ior={1.5}
              clearcoat={1}
              clearcoatRoughness={0.02}
              envMapIntensity={2.4}
            />
          </mesh>
        ))}

        {/* 12 MICROPHONE POINTS (hidden until hovered, listening when on) */}
        {MICS.map(([x, z], i) => (
          <Mic key={i} x={x} z={z} index={i} level={level} reveal={reveal} onSince={onSince} />
        ))}

        {/* USB-C PORT on the short front edge */}
        <group position={[0, 0, L / 2]}>
          <mesh geometry={port.shell} position={[0, 0, -0.018]}>
            <meshStandardMaterial color="#b4bdca" metalness={1} roughness={0.25} />
          </mesh>
          <mesh geometry={port.cavity} position={[0, 0, -0.026]}>
            <meshStandardMaterial color="#020409" roughness={0.8} />
          </mesh>
          <mesh geometry={port.tongue} position={[0, 0, -0.004]}>
            <meshStandardMaterial color="#59627a" metalness={0.9} roughness={0.4} />
          </mesh>
        </group>

        {/* POWER BUTTON on the right long edge */}
        <mesh ref={powerBtnRef} position={[W / 2 + 0.01, 0, -1.2]} rotation={[Math.PI / 2, 0, 0]} onClick={press} {...hoverPower}>
          <capsuleGeometry args={[0.09, 0.7, 6, 16]} />
          <meshStandardMaterial color={SIDE} metalness={0.8} roughness={0.35} />
        </mesh>
        {/* bigger invisible hit area so the small button is easy to click */}
        <mesh position={[W / 2 + 0.06, 0, -1.2]} onClick={press} {...hoverPower}>
          <boxGeometry args={[0.4, 0.5, 1.2]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>

        {/* HOVER PINS */}
        {FEATURE_IDS.map((id) => (
          <Pin
            key={id}
            id={id}
            active={active}
            setActive={setActive}
            onPress={id === 'power' ? triggerPress : undefined}
          />
        ))}
      </group>

      {/* very soft glow on the floor under the device */}
      <mesh position={[0, -0.29, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[11, 11]} />
        <meshBasicMaterial
          ref={floorGlow}
          map={glowTex}
          color={GLOW}
          transparent
          opacity={0}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
    </>
  )
}

function CameraLight() {
  const light = useRef<THREE.DirectionalLight>(null)
  useFrame(({ camera }) => {
    light.current?.position.copy(camera.position)
  })
  return <directionalLight ref={light} intensity={1.5} color="#ffffff" />
}

function ScrollRig({
  scrollProgress = 0,
  children,
}: {
  scrollProgress?: number
  children: React.ReactNode
}) {
  const rig = useRef<THREE.Group>(null)
  useFrame((_, dt) => {
    if (!rig.current) return
    const clamped = THREE.MathUtils.clamp(scrollProgress, 0, 1)
    const targetRotX = clamped * 0.28
    const targetRotY = clamped * 0.45
    rig.current.rotation.x = THREE.MathUtils.damp(rig.current.rotation.x, targetRotX, 6, dt)
    rig.current.rotation.y = THREE.MathUtils.damp(rig.current.rotation.y, targetRotY, 6, dt)
  })
  return <group ref={rig}>{children}</group>
}

export interface KodaViewerProps {
  theme?: 'light' | 'dark'
  interactive?: boolean
  scrollProgress?: number
  listening?: boolean
  onListeningChange?: (next: boolean) => void
  activeFeature?: FeatureId | null
  onActiveFeatureChange?: (id: FeatureId | null) => void
  showOverlay?: boolean
  paused?: boolean
  autoRotate?: boolean
}

/* ---------- the viewer ---------- */

export default function KodaViewer({
  theme = 'dark',
  interactive = true,
  scrollProgress = 0,
  listening,
  onListeningChange,
  activeFeature,
  onActiveFeatureChange,
  showOverlay = true,
  paused = false,
  autoRotate = true,
}: KodaViewerProps = {}) {
  const [internalOn, setInternalOn] = useState(false)
  const [internalActive, setInternalActive] = useState<FeatureId | null>(null)
  const [interacted, setInteracted] = useState(false)
  const reducedMotion = useMemo(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    [],
  )

  const on = listening !== undefined ? listening : internalOn
  const active = activeFeature !== undefined ? activeFeature : internalActive

  const toggle = () => {
    const next = !on
    if (listening === undefined) setInternalOn(next)
    onListeningChange?.(next)
  }

  const setActive = (id: FeatureId | null) => {
    if (activeFeature === undefined) setInternalActive(id)
    onActiveFeatureChange?.(id)
  }

  const info = active ? FEATURES[active] : null
  const infoText =
    active === 'power'
      ? on
        ? 'KODA is listening. Press to stop.'
        : 'Press to start listening. KODA is on standby.'
      : info?.text

  const isLight = theme === 'light'
  const envMult = isLight ? 1.45 : 1

  return (
    <div data-cursor="drag-3d" className="relative h-full w-full">
      <Canvas
        camera={{ position: [5.4, 13.4, 8.8], fov: 38, near: 1, far: 60 }}
        dpr={[1.5, 2.5]}
        frameloop={paused ? 'demand' : 'always'}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.06,
        }}
      >
        <ScrollRig scrollProgress={scrollProgress}>
          <Koda on={on} onToggle={toggle} active={active} setActive={setActive} />
        </ScrollRig>

        <ContactShadows
          position={[0, -0.3, 0]}
          opacity={isLight ? 0.32 : 0.55}
          color={isLight ? '#1B2A4A' : '#000000'}
          blur={isLight ? 2.4 : 2.8}
          scale={14}
          far={3}
        />

        {/* Soft studio softboxes: brighter in light mode, dramatic studio contrast in dark mode */}
        <Environment resolution={1024}>
          <Lightformer form="rect" intensity={1.5 * envMult} position={[0, 6, 0]} scale={[10, 10, 1]} rotation-x={Math.PI / 2} />
          <Lightformer form="rect" intensity={2 * envMult} position={[-6, 2, 3]} scale={[6, 4, 1]} rotation-y={Math.PI / 2} />
          <Lightformer form="rect" intensity={1.5 * envMult} position={[6, 1, -3]} scale={[6, 3, 1]} rotation-y={-Math.PI / 2} />
          <Lightformer form="rect" intensity={1.2 * envMult} position={[0, 2, -7]} scale={[8, 3, 1]} />
          <Lightformer form="rect" intensity={1 * envMult} position={[0, 2, 7]} scale={[8, 3, 1]} rotation-y={Math.PI} />
          <Lightformer form="rect" intensity={1 * envMult} position={[-7, 1.5, -2]} scale={[5, 3, 1]} rotation-y={Math.PI / 2} />
        </Environment>

        <OrbitControls
          enabled={interactive}
          enablePan={false}
          enableZoom={false} /* keeps page scrolling working when the mouse is over the 3D card */
          enableDamping
          autoRotate={autoRotate && !interacted && !active && !reducedMotion && !paused}
          autoRotateSpeed={0.7}
          onStart={() => setInteracted(true)}
        />
      </Canvas>

      {/* styles for the pins + listening bars */}
      <style>{`
        .koda-pin{position:relative;display:block;width:18px;height:18px;padding:0;border-radius:9999px;
          border:1.5px solid rgba(255,255,255,.85);background:rgba(15,20,35,.65);backdrop-filter:blur(4px);
          cursor:pointer;transition:transform .2s ease,background .2s ease,opacity .2s ease}
        .koda-pin::before{content:"";position:absolute;inset:4px;border-radius:9999px;background:#fff}
        .koda-pin::after{content:"";position:absolute;inset:-5px;border-radius:9999px;border:1px solid rgba(255,255,255,.55);
          animation:kodaPin 2.2s ease-out infinite}
        .koda-pin:hover,.koda-pin[data-active="true"]{transform:scale(1.3);background:rgba(143,201,255,.45)}
        @keyframes kodaPin{0%{transform:scale(.8);opacity:.9}100%{transform:scale(1.7);opacity:0}}
        .koda-eq{display:inline-flex;align-items:flex-end;gap:2px;height:12px}
        .koda-eq i{display:block;width:2px;border-radius:2px;background:${GLOW};height:100%;transform-origin:bottom;
          animation:kodaEq 1s ease-in-out infinite}
        .koda-eq i:nth-child(2){animation-delay:.15s}.koda-eq i:nth-child(3){animation-delay:.3s}
        .koda-eq i:nth-child(4){animation-delay:.45s}
        @keyframes kodaEq{0%,100%{transform:scaleY(.25)}50%{transform:scaleY(1)}}
      `}</style>

      {/* UI overlay */}
      {showOverlay && (
        <div className="pointer-events-none absolute inset-0 z-30">
          {/* status: makes it obvious the device is listening */}
          <div className="koda-glass absolute right-2 top-2 flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium text-koda-text shadow-koda-sm">
            {on ? (
              <>
                <span className="koda-eq" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
                Listening
              </>
            ) : (
              <>
                <span className="h-2 w-2 rounded-full bg-koda-muted/50" aria-hidden="true" />
                Standby
              </>
            )}
          </div>

          {/* feature details (appears when you hover a dot) */}
          <div
            className={`koda-glass absolute left-2 top-2 max-w-[260px] rounded-koda-sm px-4 py-3 text-koda-text shadow-koda-md transition-all duration-300 ${
              info ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-1 opacity-0'
            }`}
            aria-live="polite"
          >
            <div className="mb-1 font-display text-sm font-semibold">{info?.title}</div>
            <p className="text-xs leading-snug text-koda-muted">{infoText}</p>
          </div>

          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 p-2">
            <button
              type="button"
              data-cursor="power"
              onClick={toggle}
              aria-pressed={on}
              className="pointer-events-auto koda-glass flex min-h-[36px] items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-koda-text shadow-koda-sm transition-colors duration-200 hover:bg-koda-surface-2"
            >
              <span
                className="h-2 w-2 rounded-full transition-colors duration-300"
                style={{
                  background: on ? GLOW : 'var(--koda-muted)',
                  boxShadow: on ? `0 0 8px ${GLOW}` : 'none',
                }}
              />
              {on ? 'Power off' : 'Power on'}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}