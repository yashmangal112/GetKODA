import { kodaContent } from '@/content/koda'
import { Section } from '@/components/ui/Section'
import { Container } from '@/components/ui/Container'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Reveal } from '@/components/ui/Reveal'
import { StoreBadges } from '@/components/ui/StoreBadges'
import WaitlistForm from '@/components/WaitlistForm'

export default function FinalCta() {
  const { eyebrow, title, subtitle, highlights } = kodaContent.finalCta

  return (
    <Section id="reserve" tone="dark">
      <Container className="max-w-3xl">
        <Reveal>
          <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#131316]/90 p-8 text-center shadow-koda-lg backdrop-blur-xl sm:p-12">
            {/* Top gradient border accent */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-koda-primary to-transparent"
            />

            <div className="relative z-10 mx-auto max-w-lg space-y-5">
              <Eyebrow>{eyebrow}</Eyebrow>

              <div className="koda-wordmark text-3xl font-bold text-koda-text">
                KOD<span className="accent">A</span>
              </div>

              <h2 className="font-display text-koda-h2 text-koda-text">{title}</h2>

              <p className="mx-auto mt-20 max-w-md text-sm leading-relaxed text-koda-muted sm:text-base">
                {/* {subtitle} */}
              </p>

              <div className="pt-2 text-left">
                <WaitlistForm />
              </div>

              <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 pt-1 text-xs font-medium text-koda-muted">
                {highlights.map((item) => (
                  <li key={item.label} className="inline-flex items-center gap-1.5">
                    <span
                      className="material-symbols-outlined text-[15px] text-koda-primary-text"
                      aria-hidden="true"
                    >
                      {item.icon}
                    </span>
                    <span>{item.label}</span>
                  </li>
                ))}
              </ul>

              <div className="border-t border-white/[0.08] pt-6">
                <StoreBadges className="justify-center" />
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  )
}
