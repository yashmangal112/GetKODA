import { kodaContent } from '@/content/koda'
import { Section } from '@/components/ui/Section'
import { Container } from '@/components/ui/Container'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Card } from '@/components/ui/Card'
import { Reveal } from '@/components/ui/Reveal'
import EncryptionLoopVisual from '@/components/EncryptionLoopVisual'

export default function Privacy() {
  return (
    <Section id="privacy" tone="dark">
      <Container>
        {/* Top Row: Balanced intro on left + Encryption scanner loop on right */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-4 lg:col-span-5">
            <Reveal>
              <div className="space-y-3">
                <Eyebrow>{kodaContent.privacy.eyebrow}</Eyebrow>
                <h2 className="font-display text-koda-h2 text-koda-text">
                  {kodaContent.privacy.title}
                </h2>
                <p className="text-sm leading-relaxed text-koda-muted sm:text-base">
                  {kodaContent.privacy.subtitle}
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delayMs={80}>
              <EncryptionLoopVisual />
            </Reveal>
          </div>
        </div>

        {/* Bottom Row: 4 equal privacy & hardware-storage pillars across full container width */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {kodaContent.privacy.cards.map((card, idx) => (
            <Reveal key={card.id} delayMs={idx * 60} className="h-full">
              <Card spotlight className="flex h-full flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-koda-sm bg-koda-primary-soft text-koda-primary-text">
                      <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                        {card.icon}
                      </span>
                    </span>
                    <span className="text-[11px] font-medium text-koda-muted">
                      {card.badge}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-koda-text">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-koda-muted">
                    {card.description}
                  </p>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  )
}
