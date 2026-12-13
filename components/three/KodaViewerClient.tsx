'use client'

import dynamic from 'next/dynamic'
import { Component, type ReactNode, useEffect, useRef, useState } from 'react'
import type { KodaViewerProps } from './KodaViewer'

function PosterFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-koda-md bg-koda-surface-2/60">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt="KODA hardware 3D preview poster"
        className="h-full w-full object-contain"
        src="/assets/koda-device-live.png"
      />
    </div>
  )
}

class ViewerErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) return <PosterFallback />
    return this.props.children
  }
}

const KodaViewer = dynamic(() => import('./KodaViewer'), {
  ssr: false,
  loading: () => <PosterFallback />,
})

/**
 * Lazy-mounted 3D viewer wrapper:
 * - Mounts once near viewport and pauses via frameloop="demand" when off-screen
 * - Falls back gracefully to static poster on reduced-data, missing WebGL, or WebGL errors
 */
export default function KodaViewerClient(props: KodaViewerProps) {
  const hostRef = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  const [hasEntered, setHasEntered] = useState(false)
  const [lowPowerFallback, setLowPowerFallback] = useState(false)

  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    const reducedData = Boolean(conn?.saveData)
    const verySmall = window.innerWidth < 340

    let webglOk = true
    try {
      const testCanvas = document.createElement('canvas')
      webglOk = Boolean(
        testCanvas.getContext('webgl2') ||
          testCanvas.getContext('webgl') ||
          testCanvas.getContext('experimental-webgl'),
      )
    } catch {
      webglOk = false
    }

    if (reducedData || verySmall || !webglOk) {
      setLowPowerFallback(true)
      return
    }

    const el = hostRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (!entry) return
        setInView(entry.isIntersecting)
        if (entry.isIntersecting) setHasEntered(true)
      },
      { rootMargin: '200px 0px' },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={hostRef} className="relative h-full w-full">
      {lowPowerFallback || !hasEntered ? (
        <PosterFallback />
      ) : (
        <ViewerErrorBoundary>
          <KodaViewer theme={props.theme ?? 'dark'} paused={!inView} {...props} />
        </ViewerErrorBoundary>
      )}
    </div>
  )
}
