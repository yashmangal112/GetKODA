import { kodaContent } from '@/content/koda'
import { Section } from '@/components/ui/Section'
import { Container } from '@/components/ui/Container'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Card } from '@/components/ui/Card'
import { StoreBadges } from '@/components/ui/StoreBadges'
import { PlaceholderBadge } from '@/components/ui/PlaceholderBadge'
import WaitlistForm from '@/components/WaitlistForm'

export default function FinalCta() {
  return (
    <Section id="reserve" tone="dark" className="border-t border-white/10">
      <Container className="max-w-3xl">
        <Card surface="glass" className="relative overflow-hidden p-7 text-center sm:p-11">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-koda-primary to-transparent"
          />

          <div className="mx-auto max-w-lg space-y-5">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <Eyebrow>{kodaContent.finalCta.eyebrow}</Eyebrow>
              <PlaceholderBadge show={kodaContent.finalCta.shipPlaceholder} label="ship date TODO(confirm)" />
            </div>

            <div className="koda-wordmark font-display text-3xl font-bold text-koda-text">
              KOD<span className="accent">A</span>
            </div>

            <h2 className="font-display text-koda-h2 text-koda-text">
              {kodaContent.finalCta.title}
            </h2>

            <p className="text-sm text-koda-muted sm:text-base">
              {kodaContent.finalCta.subtitle}
            </p>

            <div className="pt-2 text-left">
              <WaitlistForm />
            </div>

            <p className="text-xs font-medium text-koda-muted">
              {kodaContent.brand.firstDropLimit}
            </p>

            <div className="pt-2">
              <StoreBadges className="justify-center" />
            </div>
          </div>
        </Card>
      </Container>
    </Section>
  )
}
