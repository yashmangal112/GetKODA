import { kodaContent } from '@/content/koda'
import KodaLoader from '@/components/KodaLoader'
import ParticleBackground from '@/components/ParticleBackground'
import Navbar from '@/components/Navbar'
import Hero from '@/components/sections/Hero'
import FilmSection from '@/components/sections/FilmSection'
import DeviceComparison from '@/components/sections/DeviceComparison'
import RealLifeScenes from '@/components/sections/RealLifeScenes'
import Walkthrough from '@/components/sections/Walkthrough'
import Integrations from '@/components/sections/Integrations'
import Privacy from '@/components/sections/Privacy'
import Faq from '@/components/sections/Faq'
import FinalCta from '@/components/sections/FinalCta'
import Footer from '@/components/sections/Footer'

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: kodaContent.faq.items.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <KodaLoader />
      <ParticleBackground />
      <Navbar />
      <main id="main-content" className="relative z-10">
        <Hero />
        <FilmSection />
        <DeviceComparison />
        <RealLifeScenes />
        <Walkthrough />
        <Integrations />
        <Privacy />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  )
}
