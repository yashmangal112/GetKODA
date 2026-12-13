# KODA website (Next.js + Tailwind)

## Setup
```bash
npm install
cp .env.example .env.local      # then put your real store links inside
npm run dev
```
Open http://localhost:3000

## Copy your images here (same names as the old index.html)
```
public/assets/favicon.png
public/assets/koda_main.png
public/assets/koda_remove.png
public/assets/Companion.png
```

## Where things live
| Old index.html part | Now |
|---|---|
| Tailwind config | `tailwind.config.ts` |
| `<style>` blocks (glass-card, fade-up, loader animation) | `app/globals.css` |
| Google fonts (Inter, Space Grotesk) | `app/layout.tsx` (next/font) |
| Material Symbols icons | `<link>` in `app/layout.tsx` |
| Loader animation | `components/KodaLoader.tsx` |
| Three.js particles | `components/ParticleBackground.tsx` |
| Hero WebGL glow | `components/HeroShader.tsx` |
| Fade-up + hero parallax script | `components/ScrollEffects.tsx` |
| `fetch("/api/config")` | `app/api/config/route.ts` (reads `.env.local`) |
| Sections | `components/sections/*` |

## Later: 3D device
In `components/sections/DeviceShowcase.tsx` replace the `<img>` (marked with a TODO)
with your 3D viewer. `@react-three/fiber`, `@react-three/drei` and `three` are already installed.
