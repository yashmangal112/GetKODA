'use client'

import { useEffect, useRef } from 'react'

/**
 * Original full-screen KODA starting animation:
 * plays one complete 5s animation cycle after visit before fading out (0.6s)
 * and unlocking page scroll so the landing page only opens after loading completes.
 */
export default function KodaLoader() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    let hideTimer: ReturnType<typeof setTimeout>
    let removeTimer: ReturnType<typeof setTimeout>

    const start = () => {
      hideTimer = setTimeout(() => {
        if (ref.current) ref.current.style.opacity = '0'
        document.body.style.overflow = ''
        removeTimer = setTimeout(() => {
          if (ref.current) ref.current.style.display = 'none'
        }, 600)
      }, 5000)
    }

    if (document.readyState === 'complete') start()
    else window.addEventListener('load', start, { once: true })

    return () => {
      clearTimeout(hideTimer)
      clearTimeout(removeTimer)
      window.removeEventListener('load', start)
      document.body.style.overflow = ''
    }
  }, [])

  return (
    <div
      id="koda-loader"
      ref={ref}
      style={{
        position: 'fixed',
        inset: 0,
        background: '#0B0B0D',
        zIndex: 9999,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        transition: 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      <div className="container">
        <div className="wordmark">
          <span className="letter k">K</span>
          <span className="letter o">O</span>
          <span className="letter d">D</span>
          <div className="relative inline-block">
            <span className="letter a">A</span>
            <div className="underline-container">
              <div className="underline" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
