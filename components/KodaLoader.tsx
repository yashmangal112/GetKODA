'use client'

import { useEffect, useRef, useState } from 'react'

declare global {
  interface Window {
    __kodaIntroDone?: boolean
  }
}

/**
 * Full-screen KODA starting animation mounted at root layout:
 * plays once on initial site entry (regardless of landing route), locks scroll
 * until the 5s animation completes, fades out (0.6s), and stays dismissed across
 * client-side navigation between Home, Privacy, Terms, and Contact.
 */
export default function KodaLoader() {
  const ref = useRef<HTMLDivElement>(null)
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (done) return

    document.body.style.overflow = 'hidden'
    let hideTimer: ReturnType<typeof setTimeout>
    let removeTimer: ReturnType<typeof setTimeout>

    const start = () => {
      hideTimer = setTimeout(() => {
        if (ref.current) ref.current.style.opacity = '0'
        document.body.style.overflow = ''
        window.__kodaIntroDone = true
        window.dispatchEvent(new CustomEvent('koda:intro-ready'))
        removeTimer = setTimeout(() => {
          setDone(true)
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
  }, [done])

  if (done) return null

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
