'use client'

import { useState, type FormEvent } from 'react'
import Link from 'next/link'
import { kodaContent } from '@/content/koda'
import { contactPageData, SUPPORT_EMAIL } from '@/content/legal'

export default function ContactClient() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(contactPageData.faqs[0].id)
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [topic, setTopic] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<'idle' | 'error' | 'sent'>('idle')
  const [errorText, setErrorText] = useState('')

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const trimmedEmail = email.trim()
    const trimmedMessage = message.trim()

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail) || trimmedMessage.length === 0) {
      setStatus('error')
      setErrorText('Please enter a valid email address and message before sending.')
      return
    }

    setStatus('sent')
    setErrorText('')
  }

  return (
    <main id="main-content" className="min-h-screen bg-[#0D0D0D] px-6 pb-28 pt-16 text-[#e5e2e1] sm:pt-20">
      <div className="mx-auto max-w-[720px]">
        <Link
          href="/"
          className="koda-wordmark mb-14 inline-block font-display text-[32px] font-bold text-white transition-opacity hover:opacity-90"
          aria-label="Back to KODA home"
        >
          KOD<span className="accent">A</span>
        </Link>

        <h1 className="font-display text-[36px] font-bold leading-[1.1] tracking-[-0.03em] text-white sm:text-[42px]">
          {contactPageData.title}
        </h1>
        <p className="mt-3 text-[15px] leading-relaxed text-[#8E8480]">
          {contactPageData.subtitle}
        </p>

        <div className="my-12 h-[2px] w-10 bg-koda-primary" aria-hidden="true" />

        {/* Single Direct Email Contact Card */}
        <a
          href={`mailto:${contactPageData.emailCard.email}`}
          className="group mb-14 flex flex-col gap-4 rounded-2xl border border-white/[0.08] bg-[#16161A] p-6 transition-colors hover:border-koda-primary/45 hover:bg-koda-primary/[0.05] sm:flex-row sm:items-center sm:justify-between sm:p-7"
        >
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[11px] bg-koda-primary/15 text-koda-primary">
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                mail
              </span>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-koda-primary">
                {contactPageData.emailCard.label}
              </p>
              <p className="mt-1 font-display text-lg font-bold text-white">
                {contactPageData.emailCard.email}
              </p>
              <p className="mt-1 text-[13px] text-[#8E8480]">
                {contactPageData.emailCard.subtitle}
              </p>
            </div>
          </div>

          <span className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-white transition-colors group-hover:border-koda-primary/40 group-hover:text-koda-primary sm:self-center">
            <span>Email us</span>
            <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
              arrow_outward
            </span>
          </span>
        </a>

        {/* FAQ Accordion */}
        <section aria-labelledby="contact-faq-heading" className="mb-16">
          <h2
            id="contact-faq-heading"
            className="mb-5 font-display text-[20px] font-bold tracking-[-0.01em] text-white"
          >
            Frequently Asked Questions
          </h2>

          <div className="border-t border-white/[0.08]">
            {contactPageData.faqs.map((item) => {
              const isOpen = openFaqId === item.id
              return (
                <div key={item.id} className="border-b border-white/[0.08]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left text-[15px] font-medium text-[#e5e2e1] transition-colors hover:text-white"
                  >
                    <span>{item.question}</span>
                    <span
                      aria-hidden="true"
                      className={`material-symbols-outlined shrink-0 text-[20px] text-koda-primary transition-transform duration-300 ${
                        isOpen ? 'rotate-45' : ''
                      }`}
                    >
                      add
                    </span>
                  </button>
                  {isOpen && (
                    <div className="pb-5 pr-8 text-[14px] leading-[1.8] text-[#A7A3A0]">
                      {item.answer}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </section>

        {/* Contact Form */}
        <section aria-labelledby="contact-form-heading" className="mb-16">
          <h2
            id="contact-form-heading"
            className="mb-5 font-display text-[20px] font-bold tracking-[-0.01em] text-white"
          >
            Send us a message
          </h2>

          {status === 'sent' ? (
            <div
              role="status"
              className="rounded-2xl border border-emerald-400/30 bg-emerald-400/10 p-6 text-sm text-[#e5e2e1]"
            >
              <p className="font-display text-base font-bold text-emerald-300">
                Message prepared for {SUPPORT_EMAIL}
              </p>
              <p className="mt-1.5 text-[#A7A3A0]">
                Thank you{firstName ? `, ${firstName}` : ''}. You can also email us directly at{' '}
                <a href={`mailto:${SUPPORT_EMAIL}`} className="text-koda-primary hover:underline">
                  {SUPPORT_EMAIL}
                </a>
                .
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(
                    topic ? `[KODA] ${topic}` : '[KODA] Support inquiry',
                  )}&body=${encodeURIComponent(
                    `Name: ${[firstName, lastName].filter(Boolean).join(' ') || 'N/A'}\nEmail: ${email.trim()}\n\n${message.trim()}`,
                  )}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-koda-primary px-4 py-1.5 text-xs font-semibold text-koda-on-primary hover:opacity-90"
                >
                  <span>Open in email app</span>
                  <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                    open_in_new
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setStatus('idle')
                    setFirstName('')
                    setLastName('')
                    setEmail('')
                    setTopic('')
                    setMessage('')
                  }}
                  className="rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold text-white hover:bg-white/10"
                >
                  Send another message
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <label
                    htmlFor="contact-fname"
                    className="block text-[12px] uppercase tracking-[0.05em] text-[#8E8480]"
                  >
                    First name
                  </label>
                  <input
                    id="contact-fname"
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Alex"
                    className="w-full rounded-xl border border-white/[0.08] bg-white/[0.04] px-4 py-3.5 text-sm text-[#e5e2e1] placeholder:text-[#5E5552] focus:border-koda-primary/60 focus:ring-0"
                  />
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="contact-lname"
                    className="block text-[12px] uppercase tracking-[0.05em] text-[#8E8480]"
                  >
                    Last name
                  </label>
                  <input
                    id="contact-lname"
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Morgan"
                    className="w-full rounded-xl border border-white/[0.08] bg-white/[0.04] px-4 py-3.5 text-sm text-[#e5e2e1] placeholder:text-[#5E5552] focus:border-koda-primary/60 focus:ring-0"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="contact-email"
                  className="block text-[12px] uppercase tracking-[0.05em] text-[#8E8480]"
                >
                  Email address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (status === 'error') setStatus('idle')
                  }}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-white/[0.08] bg-white/[0.04] px-4 py-3.5 text-sm text-[#e5e2e1] placeholder:text-[#5E5552] focus:border-koda-primary/60 focus:ring-0"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="contact-topic"
                  className="block text-[12px] uppercase tracking-[0.05em] text-[#8E8480]"
                >
                  Topic
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full rounded-xl border border-white/[0.08] bg-[#16161A] px-4 py-3.5 text-sm text-[#e5e2e1] focus:border-koda-primary/60 focus:ring-0"
                >
                  <option value="" disabled>
                    Select a topic
                  </option>
                  {contactPageData.topics.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="contact-msg"
                  className="block text-[12px] uppercase tracking-[0.05em] text-[#8E8480]"
                >
                  Message
                </label>
                <textarea
                  id="contact-msg"
                  required
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value)
                    if (status === 'error') setStatus('idle')
                  }}
                  placeholder="Describe your issue or question in detail..."
                  className="min-h-[130px] w-full resize-y rounded-xl border border-white/[0.08] bg-white/[0.04] px-4 py-3.5 text-sm text-[#e5e2e1] placeholder:text-[#5E5552] focus:border-koda-primary/60 focus:ring-0"
                />
              </div>

              {status === 'error' && errorText && (
                <p role="alert" className="text-xs font-medium text-koda-primary-text">
                  {errorText}
                </p>
              )}

              <button
                type="submit"
                className="mt-2 inline-flex min-h-[48px] items-center justify-center rounded-full bg-koda-primary px-9 py-3.5 font-display text-[15px] font-bold text-koda-on-primary transition-opacity hover:opacity-90 active:scale-[0.98]"
              >
                Send Message
              </button>
            </form>
          )}

          <div className="mt-5 flex items-center gap-2 text-[13px] text-[#78716E]">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" aria-hidden="true" />
            <span>We typically respond within 24 hours on business days.</span>
          </div>
        </section>

        <footer className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-8 text-[13px] text-[#78716E]">
          <span>{kodaContent.brand.copyright}</span>
          <div className="flex flex-wrap gap-6">
            <Link href="/privacy-policy" className="transition-colors hover:text-koda-primary">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-koda-primary">
              Terms of Service
            </Link>
            <Link href="/" className="transition-colors hover:text-koda-primary">
              Home
            </Link>
          </div>
        </footer>
      </div>
    </main>
  )
}
