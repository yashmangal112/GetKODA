import type { Metadata } from 'next'
import ContactClient from '@/components/ContactClient'
import { contactPageData } from '@/content/legal'

export const metadata: Metadata = {
  title: 'KODA | Contact & Support',
  description: contactPageData.description,
}

export default function ContactPage() {
  return <ContactClient />
}
