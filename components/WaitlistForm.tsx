'use client'

import { useId, useState, type FormEvent } from 'react'
import { Waitlist } from 'waitlist-kit'
import { kodaContent } from '@/content/koda'

type Status = 'idle' | 'submitting' | 'success' | 'error'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function createWaitlistClient(): Waitlist | null {
  const key = process.env.NEXT_PUBLIC_WAITLIST_KEY?.trim() ?? ''
  if (!key) return null
  return new Waitlist({ key })
}

export default function WaitlistForm() {
  const inputId = useId()
  const hintId = useId()
  const errorId = useId()

  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [errorMessage, setErrorMessage] = useState('')
  const [submittedEmail, setSubmittedEmail] = useState('')
  const [alreadyJoined, setAlreadyJoined] = useState(false)

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const trimmed = email.trim()

    if (!EMAIL_RE.test(trimmed)) {
      setStatus('error')
      setErrorMessage(kodaContent.waitlist.errorInvalidEmail)
      return
    }

    const waitlist = createWaitlistClient()
    if (!waitlist) {
      setStatus('error')
      setErrorMessage(kodaContent.waitlist.errorNotConfigured)
      return
    }

    setStatus('submitting')
    setErrorMessage('')

    try {
      const result = await waitlist.join(trimmed)
      setAlreadyJoined(result.alreadyJoined)
      setSubmittedEmail(trimmed)
      setStatus('success')
      setEmail('')
    } catch (err) {
      const message =
        err instanceof Error && err.message.trim().length > 0
          ? err.message
          : kodaContent.waitlist.errorGeneric
      setStatus('error')
      setErrorMessage(message)
    }
  }

  const handleReset = () => {
    setStatus('idle')
    setErrorMessage('')
    setAlreadyJoined(false)
  }

  if (status === 'success') {
    const headline = alreadyJoined
      ? kodaContent.waitlist.alreadyJoinedTitle
      : kodaContent.waitlist.successTitle
    const detail = alreadyJoined
      ? kodaContent.waitlist.alreadyJoinedDetail
      : kodaContent.waitlist.successDetail

    return (
      <div
        role="status"
        aria-live="polite"
        className="w-full rounded-koda-md border border-koda-primary/40 bg-koda-primary-soft p-4 text-left"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-2.5">
            <span
              className="material-symbols-outlined mt-0.5 text-[20px] text-koda-primary-text"
              aria-hidden="true"
            >
              check_circle
            </span>

            <div>
              <p className="font-display text-sm font-bold text-koda-text">{headline}</p>
              <p className="mt-1 text-xs text-koda-muted">
                Reserved for <strong>{submittedEmail}</strong>. {detail}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="shrink-0 self-start rounded-full border border-koda-border bg-koda-surface px-3 py-1 text-xs font-medium text-koda-text hover:bg-koda-surface-2 sm:self-center"
          >
            {kodaContent.waitlist.resetLabel}
          </button>
        </div>
      </div>
    )
  }

  const hasError = status === 'error' && Boolean(errorMessage)

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full space-y-2.5">
      <label htmlFor={inputId} className="block text-xs font-semibold text-koda-text">
        {kodaContent.waitlist.emailLabel}
      </label>
      <span id={hintId} className="block text-xs text-koda-muted">
        {kodaContent.waitlist.hint}
      </span>

      <div className="flex flex-col gap-2.5 sm:flex-row">
        <input
          id={inputId}
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            if (hasError) {
              setStatus('idle')
              setErrorMessage('')
            }
          }}
          aria-invalid={hasError ? 'true' : undefined}
          aria-describedby={hasError ? `${hintId} ${errorId}` : hintId}
          placeholder={kodaContent.waitlist.emailPlaceholder}
          className="min-h-[48px] flex-1 rounded-full border border-koda-border-strong bg-koda-surface px-5 py-3 text-sm text-koda-text placeholder:text-koda-muted/70 focus:border-koda-primary focus:ring-0"
        />
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-koda-primary px-7 py-3 text-sm font-semibold text-koda-on-primary shadow-koda-glow transition-all duration-200 hover:bg-koda-primary-hover active:scale-[0.98] disabled:opacity-70"
        >
          {status === 'submitting'
            ? kodaContent.waitlist.submittingLabel
            : kodaContent.waitlist.submitLabel}
        </button>
      </div>

      {hasError && (
        <p id={errorId} role="alert" className="flex items-center gap-1.5 text-xs font-medium text-koda-primary-text">
          <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
            error
          </span>
          <span>{errorMessage}</span>
        </p>
      )}
    </form>
  )
}
