'use client'

import { useEffect, useRef, useState } from 'react'
import { kodaContent } from '@/content/koda'
import { Button } from '@/components/ui/Button'
import { StoreBadges } from '@/components/ui/StoreBadges'

export default function Navbar() {
  const [compact, setCompact] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [appMenuOpen, setAppMenuOpen] = useState(false)
  const appMenuRef = useRef<HTMLDivElement>(null)
  const mobileCloseRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (appMenuRef.current && !appMenuRef.current.contains(e.target as Node)) {
        setAppMenuOpen(false)
      }
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setAppMenuOpen(false)
        setMobileOpen(false)
      }
    }
    document.addEventListener('mousedown', onDocClick)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onDocClick)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  useEffect(() => {
    if (mobileOpen) {
      mobileCloseRef.current?.focus()
    }
  }, [mobileOpen])

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:px-6 sm:pt-4">
        <nav
          aria-label="Primary"
          className={`pointer-events-auto flex w-full items-center justify-between rounded-full border border-white/10 bg-[#131316]/85 text-[#F5F3F1] backdrop-blur-xl transition-all duration-300 ease-koda ${
            compact
              ? 'max-w-[980px] px-4 py-2 shadow-koda-md'
              : 'max-w-[1280px] px-4 py-2.5 sm:px-6 shadow-koda-sm'
          }`}
        >
          {/* Left: Wordmark */}
          <a
            href="#overview"
            className="koda-wordmark inline-flex items-center gap-0.5 rounded-full px-2 py-1 text-xl font-bold tracking-tight text-[#F5F3F1]"
            aria-label="KODA Home"
          >
            KOD<span className="accent">A</span>
          </a>

          {/* Center: Section Anchors */}
          <ul className="hidden items-center gap-1 lg:flex">
            {kodaContent.nav.links.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="inline-flex min-h-[36px] items-center rounded-full px-3.5 py-1.5 text-sm font-medium text-[#A7A3A0] transition-colors duration-200 hover:bg-white/10 hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right: App Menu + Primary CTA */}
          <div className="flex items-center gap-2">
            <div ref={appMenuRef} className="relative hidden md:block">
              <button
                type="button"
                aria-expanded={appMenuOpen}
                aria-haspopup="true"
                onClick={() => setAppMenuOpen((v) => !v)}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-[#F5F3F1] transition-colors hover:bg-white/10"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  smartphone
                </span>
                <span>{kodaContent.nav.appButtonLabel}</span>
                <span
                  className={`material-symbols-outlined text-[16px] transition-transform duration-200 ${
                    appMenuOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                >
                  expand_more
                </span>
              </button>

              {appMenuOpen && (
                <div className="absolute right-0 mt-2 w-64 rounded-koda-md border border-white/10 bg-[#1A1A1F] p-3 text-[#F5F3F1] shadow-koda-lg">
                  <p className="mb-2 px-1 text-xs font-medium text-[#A7A3A0]">
                    Companion app (iOS &amp; Android)
                  </p>
                  <StoreBadges compact className="flex-col items-stretch" />
                </div>
              )}
            </div>

            <Button href="#reserve" size="sm" magnetic className="hidden sm:inline-flex">
              {kodaContent.nav.ctaLabel}
            </Button>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#F5F3F1] transition-colors hover:bg-white/10 lg:hidden"
            >
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                menu
              </span>
            </button>
          </div>
        </nav>
      </header>

      {/* Full-screen Mobile Navigation Sheet */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-[60] flex flex-col justify-between bg-[#0B0B0D]/95 p-6 text-[#F5F3F1] backdrop-blur-2xl lg:hidden"
        >
          <div className="flex items-center justify-between">
            <span className="koda-wordmark text-2xl font-bold text-white">
              KOD<span className="accent">A</span>
            </span>
            <button
              ref={mobileCloseRef}
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white"
            >
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                close
              </span>
            </button>
          </div>

          <ul className="my-auto flex flex-col gap-2 py-6">
            {kodaContent.nav.links.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[48px] items-center justify-between rounded-koda-sm px-3 py-2 font-display text-2xl font-bold text-white transition-colors hover:bg-white/10"
                >
                  <span>{item.label}</span>
                  <span className="material-symbols-outlined text-[#A7A3A0]" aria-hidden="true">
                    arrow_forward
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="space-y-4 border-t border-white/10 pt-5">
            <Button
              href="#reserve"
              size="lg"
              className="w-full"
              onClick={() => setMobileOpen(false)}
            >
              {kodaContent.nav.ctaLabel}
            </Button>
            <StoreBadges compact />
          </div>
        </div>
      )}
    </>
  )
}
