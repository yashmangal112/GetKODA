import type { Metadata } from 'next'
import LegalDocumentPage from '@/components/LegalDocumentPage'
import { termsOfServiceData } from '@/content/legal'

export const metadata: Metadata = {
  title: 'KODA | Terms of Service',
  description: termsOfServiceData.description,
}

export default function TermsPage() {
  return (
    <LegalDocumentPage
      data={termsOfServiceData}
      alternateLink={{ label: 'Privacy Policy', href: '/privacy-policy' }}
    />
  )
}
