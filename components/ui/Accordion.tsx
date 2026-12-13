'use client'

import { useId, useState } from 'react'

export interface AccordionItem {
  id: string
  title: string
  content: string
  badge?: string
}

interface AccordionProps {
  items: readonly AccordionItem[]
  defaultOpenId?: string
  allowMultiple?: boolean
}

export function Accordion({ items, defaultOpenId, allowMultiple = false }: AccordionProps) {
  const baseId = useId()
  const [openIds, setOpenIds] = useState<string[]>(defaultOpenId ? [defaultOpenId] : [])

  const toggle = (id: string) => {
    setOpenIds((prev) => {
      const isOpen = prev.includes(id)
      if (isOpen) return prev.filter((item) => item !== id)
      return allowMultiple ? [...prev, id] : [id]
    })
  }

  return (
    <div className="divide-y divide-koda-border rounded-koda-md border border-koda-border bg-koda-surface">
      {items.map((item) => {
        const isOpen = openIds.includes(item.id)
        const triggerId = `${baseId}-trigger-${item.id}`
        const panelId = `${baseId}-panel-${item.id}`

        return (
          <div key={item.id}>
            <h3>
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
                className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-semibold text-koda-text transition-colors hover:bg-koda-surface-2/60 sm:px-6 sm:text-[17px]"
              >
                <span className="flex flex-wrap items-center gap-2.5">
                  <span>{item.title}</span>
                  {item.badge && process.env.NODE_ENV === 'development' && (
                    <span className="rounded-full border border-koda-primary/35 bg-koda-primary-soft px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-koda-primary-text">
                      {item.badge}
                    </span>
                  )}
                </span>
                <span
                  className={`material-symbols-outlined shrink-0 text-[20px] text-koda-muted transition-transform duration-300 ease-koda ${
                    isOpen ? 'rotate-180 text-koda-primary-text' : ''
                  }`}
                  aria-hidden="true"
                >
                  expand_more
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              hidden={!isOpen}
              className="px-5 pb-5 text-sm leading-relaxed text-koda-muted sm:px-6"
            >
              {item.content}
            </div>
          </div>
        )
      })}
    </div>
  )
}
