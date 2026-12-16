import Link from 'next/link'
import { kodaContent } from '@/content/koda'
import { SUPPORT_EMAIL, type LegalPageData } from '@/content/legal'

function renderInlineEmail(text: string) {
  if (!text.includes(SUPPORT_EMAIL)) return text
  const parts = text.split(SUPPORT_EMAIL)
  return (
    <>
      {parts[0]}
      <a href={`mailto:${SUPPORT_EMAIL}`} className="text-koda-primary hover:underline">
        {SUPPORT_EMAIL}
      </a>
      {parts[1]}
    </>
  )
}

interface LegalDocumentPageProps {
  data: LegalPageData
  alternateLink: {
    readonly label: string
    readonly href: string
  }
}

export default function LegalDocumentPage({ data, alternateLink }: LegalDocumentPageProps) {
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
          {data.title}
        </h1>
        <p className="mt-3 text-[13px] uppercase tracking-[0.04em] text-[#8E8480]">
          {data.lastUpdated}
        </p>

        <div className="my-12 h-[2px] w-10 bg-koda-primary" aria-hidden="true" />

        <div className="space-y-12">
          {data.sections.map((section) => (
            <section key={section.id} aria-labelledby={section.id}>
              <h2
                id={section.id}
                className="mb-4 font-display text-[18px] font-bold tracking-[-0.01em] text-white"
              >
                {section.heading}
              </h2>

              {section.paragraphs?.map((paragraph, index) => (
                <p key={index} className="mb-3 text-[15px] leading-[1.8] text-[#A7A3A0]">
                  {renderInlineEmail(paragraph)}
                </p>
              ))}

              {section.bullets && (
                <ul className="divide-y divide-white/[0.06]">
                  {section.bullets.map((bullet, index) => (
                    <li
                      key={index}
                      className="relative py-2.5 pl-5 text-[15px] leading-[1.8] text-[#A7A3A0]"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-[20px] h-1.5 w-1.5 rounded-full bg-koda-primary/75"
                      />
                      {renderInlineEmail(bullet)}
                    </li>
                  ))}
                </ul>
              )}

              {section.contactLine && (
                <p className="text-[15px] leading-[1.8] text-[#A7A3A0]">
                  {section.contactLine.before}
                  <a
                    href={`mailto:${section.contactLine.email}`}
                    className="text-koda-primary hover:underline"
                  >
                    {section.contactLine.email}
                  </a>
                  {section.contactLine.after ?? ''}
                </p>
              )}
            </section>
          ))}
        </div>

        <footer className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-8 text-[13px] text-[#78716E]">
          <span>{kodaContent.brand.copyright}</span>
          <div className="flex flex-wrap gap-6">
            <Link href={alternateLink.href} className="transition-colors hover:text-koda-primary">
              {alternateLink.label}
            </Link>
            <Link href="/contact" className="transition-colors hover:text-koda-primary">
              Contact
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
