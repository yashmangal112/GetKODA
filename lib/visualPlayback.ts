export interface PlaybackController {
  setActive: (next: boolean) => void
  sleep: (ms: number) => Promise<void>
  cancel: () => void
  isCancelled: () => boolean
  isActive: () => boolean
}

/**
 * Pausable async playback helper for scripted mobile UI demos.
 * Suspends mid-animation when `active` becomes false and resumes from the exact point on re-entry.
 */
export function createPlaybackController(initialActive: boolean): PlaybackController {
  let active = initialActive
  let cancelled = false
  let resumeResolvers: Array<() => void> = []

  const setActive = (next: boolean) => {
    active = next
    if (next && resumeResolvers.length > 0) {
      const pending = resumeResolvers
      resumeResolvers = []
      pending.forEach((resolve) => resolve())
    }
  }

  const waitUntilActive = (): Promise<void> => {
    if (active || cancelled) return Promise.resolve()
    return new Promise<void>((resolve) => {
      resumeResolvers.push(resolve)
    })
  }

  const sleep = async (ms: number): Promise<void> => {
    let remaining = ms
    while (remaining > 0 && !cancelled) {
      if (!active) {
        await waitUntilActive()
        if (cancelled) return
      }
      const chunk = Math.min(remaining, 75)
      await new Promise<void>((resolve) => {
        window.setTimeout(resolve, chunk)
      })
      if (active) remaining -= chunk
    }
  }

  const cancel = () => {
    cancelled = true
    const pending = resumeResolvers
    resumeResolvers = []
    pending.forEach((resolve) => resolve())
  }

  return {
    setActive,
    sleep,
    cancel,
    isCancelled: () => cancelled,
    isActive: () => active,
  }
}
