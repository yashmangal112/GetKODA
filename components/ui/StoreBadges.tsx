'use client'

import { useEffect, useId, useState } from 'react'

export interface StoreConfig {
  appStoreUrl: string
  playStoreUrl: string
}

let cachedConfig: StoreConfig | null = null
let pendingPromise: Promise<StoreConfig> | null = null

export function useStoreConfig(): StoreConfig {
  const [config, setConfig] = useState<StoreConfig>(
    cachedConfig ?? { appStoreUrl: '#', playStoreUrl: '#' },
  )

  useEffect(() => {
    if (cachedConfig) {
      setConfig(cachedConfig)
      return
    }
    if (!pendingPromise) {
      pendingPromise = fetch('/api/config')
        .then((r) => r.json())
        .then((c) => {
          cachedConfig = {
            appStoreUrl: c.apkUrlAppStore ?? '#',
            playStoreUrl: c.apkUrlPlayStore ?? '#',
          }
          return cachedConfig
        })
        .catch(() => ({ appStoreUrl: '#', playStoreUrl: '#' }))
    }
    pendingPromise.then((res) => setConfig(res))
  }, [])

  return config
}

export function StoreBadges({
  compact = false,
  className = '',
}: {
  compact?: boolean
  className?: string
}) {
  const { appStoreUrl, playStoreUrl } = useStoreConfig()
  const gradPrefix = useId().replace(/:/g, '')

  const badgeClass = compact
    ? 'flex items-center gap-2 rounded-koda-sm border border-koda-border bg-koda-surface px-3.5 py-2 text-koda-text transition-colors hover:bg-koda-surface-2'
    : 'flex items-center gap-2.5 rounded-koda-sm border border-koda-border bg-koda-surface px-4 py-2.5 text-koda-text shadow-koda-sm transition-colors hover:bg-koda-surface-2'

  return (
    <div className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      <a href={appStoreUrl} className={badgeClass}>
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-5 w-5 shrink-0 fill-current"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
        </svg>
        <span className="block text-left">
          <span className="block text-[10px] leading-none text-koda-muted">Download on the</span>
          <span className="block text-[13px] font-semibold leading-tight">App Store</span>
        </span>
      </a>

      <a href={playStoreUrl} className={badgeClass}>
        <svg
          aria-hidden="true"
          viewBox="0 -2 35 44"
          className="h-5 w-5 shrink-0"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient
              id={`${gradPrefix}_1`}
              gradientUnits="userSpaceOnUse"
              x1="21.8"
              y1="33.29"
              x2="5.017"
              y2="16.508"
              gradientTransform="matrix(1 0 0 -1 0 42)"
            >
              <stop offset="0" stopColor="#00a0ff" />
              <stop offset=".26" stopColor="#00beff" />
              <stop offset=".512" stopColor="#00d2ff" />
              <stop offset="1" stopColor="#00e3ff" />
            </linearGradient>
            <linearGradient
              id={`${gradPrefix}_2`}
              gradientUnits="userSpaceOnUse"
              x1="33.834"
              y1="21.999"
              x2="9.637"
              y2="21.999"
              gradientTransform="matrix(1 0 0 -1 0 42)"
            >
              <stop offset="0" stopColor="#ffe000" />
              <stop offset=".409" stopColor="#ffbd00" />
              <stop offset="1" stopColor="#ff9c00" />
            </linearGradient>
            <linearGradient
              id={`${gradPrefix}_3`}
              gradientUnits="userSpaceOnUse"
              x1="24.827"
              y1="19.704"
              x2="2.069"
              y2="-3.054"
              gradientTransform="matrix(1 0 0 -1 0 42)"
            >
              <stop offset="0" stopColor="#ff3a44" />
              <stop offset="1" stopColor="#c31162" />
            </linearGradient>
            <linearGradient
              id={`${gradPrefix}_4`}
              gradientUnits="userSpaceOnUse"
              x1="7.297"
              y1="41.824"
              x2="17.46"
              y2="31.661"
              gradientTransform="matrix(1 0 0 -1 0 42)"
            >
              <stop offset="0" stopColor="#32a071" />
              <stop offset=".476" stopColor="#15cf74" />
              <stop offset="1" stopColor="#00f076" />
            </linearGradient>
          </defs>
          <path fill={`url(#${gradPrefix}_1)`} d="M10.4 7.5c-.3.3-.4.8-.4 1.4V31c0 .6.2 1.1.5 1.4l.1.1L23 20.1v-.2L10.4 7.5z" />
          <path fill={`url(#${gradPrefix}_2)`} d="M27 24.3l-4.1-4.1V19.9l4.1-4.1.1.1 4.9 2.8c1.4.8 1.4 2.1 0 2.9l-5 2.7z" />
          <path fill={`url(#${gradPrefix}_3)`} d="M27.1 24.2L22.9 20 10.4 32.5c.5.5 1.2.5 2.1.1l14.6-8.4" />
          <path fill={`url(#${gradPrefix}_4)`} d="M27.1 15.8L12.5 7.5c-.9-.5-1.6-.4-2.1.1L22.9 20l4.2-4.2z" />
        </svg>
        <span className="block text-left">
          <span className="block text-[10px] leading-none text-koda-muted">Get it on</span>
          <span className="block text-[13px] font-semibold leading-tight">Google Play</span>
        </span>
      </a>
    </div>
  )
}
