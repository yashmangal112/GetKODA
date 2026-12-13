'use client'

import { useState } from 'react'
import { kodaContent, type FaqCategory } from '@/content/koda'
import { Section } from '@/components/ui/Section'
import { Container } from '@/components/ui/Container'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Card } from '@/components/ui/Card'
import { Reveal } from '@/components/ui/Reveal'
import { Accordion } from '@/components/ui/Accordion'

export default function Faq() {
  const [activeCategory, setActiveCategory] = useState<FaqCategory>(
    kodaContent.faq.categories[0],
  )

  const filteredItems = kodaContent.faq.items
    .filter((item) => item.category === activeCategory)
    .map((item) => ({
      id: item.id,
      title: item.question,
      content: item.answer,
      badge: item.isPlaceholder ? 'placeholder' : undefined,
    }))

  return (
    <Section id="faq" tone="dark-elevated">
      <Container>
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Heading + Direct email card */}
          <div className="space-y-6 lg:sticky lg:top-28 lg:col-span-5">
            <Reveal>
              <div className="space-y-3">
                <Eyebrow>{kodaContent.faq.eyebrow}</Eyebrow>
                <h2 className="font-display text-koda-h2 text-koda-text">
                  {kodaContent.faq.title}
                </h2>
                <p className="max-w-md text-sm leading-relaxed text-koda-muted sm:text-base">
                  {kodaContent.faq.subtitle}
                </p>
              </div>
            </Reveal>

            <Card surface="navy" className="hidden overflow-hidden p-5 lg:block">
              <div className="flex items-center gap-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/koda-device-live.png"
                  alt="KODA hardware device"
                  className="h-16 w-auto shrink-0 rounded-lg object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.45)]"
                />
                <div className="space-y-1.5">
                  <div className="font-display text-sm font-bold text-white">
                    Still have a question?
                  </div>
                  <a
                    href={`mailto:${kodaContent.faq.supportEmail}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-koda-primary hover:underline"
                  >
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      mail
                    </span>
                    <span>{kodaContent.faq.supportEmail}</span>
                  </a>
                </div>
              </div>
            </Card>
          </div>

          {/* Right Column: Horizontal scrollbar-hidden pills above Accordion */}
          <div className="min-w-0 lg:col-span-7">
            <div
              role="tablist"
              aria-label="FAQ categories"
              className="mb-4 flex flex-nowrap gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {kodaContent.faq.categories.map((cat) => {
                const selected = cat === activeCategory
                return (
                  <button
                    key={cat}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    onClick={() => setActiveCategory(cat)}
                    className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                      selected
                        ? 'bg-koda-primary text-koda-on-primary shadow-koda-sm'
                        : 'border border-koda-border bg-koda-surface text-koda-muted hover:bg-koda-surface-2 hover:text-koda-text'
                    }`}
                  >
                    {cat}
                  </button>
                )
              })}
            </div>

            <div role="tabpanel" aria-label={activeCategory}>
              <Accordion
                key={activeCategory}
                items={filteredItems}
                defaultOpenId={filteredItems[0]?.id}
              />
            </div>

            <Card surface="navy" className="mt-5 p-4 lg:hidden">
              <div className="flex items-center justify-between gap-4">
                <div className="font-display text-sm font-bold text-white">
                  Still have a question?
                </div>
                <a
                  href={`mailto:${kodaContent.faq.supportEmail}`}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-koda-primary px-4 py-2 text-xs font-semibold text-koda-on-primary"
                >
                  <span>{kodaContent.faq.supportEmail}</span>
                </a>
              </div>
            </Card>
          </div>
        </div>
      </Container>
    </Section>
  )
}
