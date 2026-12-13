import Link from 'next/link'
import { kodaContent } from '@/content/koda'
import { Container } from '@/components/ui/Container'
import { StoreBadges } from '@/components/ui/StoreBadges'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#0B0B0D] pt-14 pb-16 text-[#F5F3F1]">
      <Container className="relative z-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-3">
            <div className="koda-wordmark text-xl font-bold">
              KOD<span className="accent">A</span>
            </div>
            <p className="max-w-xs text-sm text-[#A7A3A0]">{kodaContent.brand.tagline}</p>
            <StoreBadges compact />
          </div>

          <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-[#A7A3A0]">
            {kodaContent.footer.links.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="transition-colors duration-200 hover:text-koda-primary-text"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            {kodaContent.footer.socials.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors duration-200 hover:text-koda-primary-text"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-[#A7A3A0] sm:flex-row sm:items-center sm:justify-between">
          <p>{kodaContent.brand.copyright}</p>
          <p>{kodaContent.brand.flow}</p>
        </div>
      </Container>

      {/* Restored half-clipped giant KODA AI wordmark at the very bottom edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 select-none opacity-[0.045]"
      >
        <span className="koda-wordmark whitespace-nowrap font-display text-[clamp(110px,22vw,300px)] font-black tracking-tighter text-white">
          KOD<span className="accent">A</span> AI
        </span>
      </div>
    </footer>
  )
}
