import type { Metadata } from 'next'
import LegalDocumentPage from '@/components/LegalDocumentPage'
import { privacyPolicyData } from '@/content/legal'

export const metadata: Metadata = {
  title: 'KODA | Privacy Policy',
  description: privacyPolicyData.description,
}

export default function PrivacyPolicyPage() {
  return (
    <LegalDocumentPage
      data={privacyPolicyData}
      alternateLink={{ label: 'Terms of Service', href: '/terms' }}
    />
  )
}
