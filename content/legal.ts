export interface LegalSection {
  readonly id: string
  readonly heading: string
  readonly paragraphs?: readonly string[]
  readonly bullets?: readonly string[]
  readonly contactLine?: {
    readonly before: string
    readonly email: string
    readonly after?: string
  }
}

export interface LegalPageData {
  readonly title: string
  readonly description: string
  readonly lastUpdated: string
  readonly sections: readonly LegalSection[]
}

export const SUPPORT_EMAIL = 'care@getkoda.com'

export const privacyPolicyData: LegalPageData = {
  title: 'Privacy Policy',
  description:
    'How KODA collects, protects, encrypts, and stores your meeting recordings, transcripts, and account information.',
  lastUpdated: 'Last updated — December 2026',
  sections: [
    {
      id: 'overview',
      heading: 'Overview',
      paragraphs: [
        'KODA ("we", "our", "us") is committed to protecting your privacy. This policy explains what data we collect, why we collect it, and how it is used when you use the KODA device, companion app, or website.',
        'By using any KODA product, you agree to the practices described in this policy.',
      ],
    },
    {
      id: 'information-collected',
      heading: 'Information We Collect',
      bullets: [
        'Audio recordings captured by your KODA device during active recording sessions',
        'Transcripts and AI-generated summaries derived from your recordings',
        'Account information such as name, email address, and password',
        'Device identifiers and firmware version of your KODA hardware',
        'Usage data including session frequency, feature interactions, and app crash reports',
        'Calendar metadata if you choose to connect a calendar integration',
      ],
    },
    {
      id: 'how-we-use-data',
      heading: 'How We Use Your Data',
      bullets: [
        'To transcribe, summarize, and extract action items from your meeting recordings',
        'To sync your data across your devices and integrations (Slack, Notion, Jira, Calendar, etc.)',
        'To improve our AI transcription accuracy and product features',
        'To send transactional emails such as account verification and order confirmations',
        'To diagnose hardware and software issues and provide support',
        'To comply with legal obligations where required',
      ],
    },
    {
      id: 'storage-security',
      heading: 'Data Storage & Security',
      bullets: [
        'All recordings and transcripts are encrypted in transit using TLS 1.3',
        'Data at rest is encrypted using AES-256',
        'Your KODA device stores recordings locally on 32GB flash storage until synced',
        'We do not sell your personal data or recordings to third parties',
        'AI processing may be performed on secure third-party infrastructure under strict data processing agreements',
      ],
    },
    {
      id: 'data-retention',
      heading: 'Data Retention',
      bullets: [
        'Recordings and transcripts are retained for as long as your account is active',
        'You may delete individual recordings or your entire account at any time from the app',
        'Upon account deletion, your data is permanently purged within 30 days',
        'Anonymised, aggregated usage statistics may be retained indefinitely',
      ],
    },
    {
      id: 'third-party-integrations',
      heading: 'Third-Party Integrations',
      bullets: [
        'Connecting Slack, Notion, Jira, or Calendar shares only the data necessary for that integration',
        'Third-party services are governed by their own privacy policies',
        'You can disconnect any integration at any time from the app settings',
      ],
    },
    {
      id: 'your-rights',
      heading: 'Your Rights',
      bullets: [
        'Access a copy of all personal data we hold about you',
        'Request correction of inaccurate data',
        'Request deletion of your account and associated data',
        'Opt out of non-essential communications at any time',
        'Lodge a complaint with your local data protection authority',
      ],
    },
    {
      id: 'childrens-privacy',
      heading: "Children's Privacy",
      paragraphs: [
        'KODA is not intended for users under the age of 16. We do not knowingly collect data from children. If you believe a child has provided us with personal data, please contact us immediately.',
      ],
    },
    {
      id: 'changes',
      heading: 'Changes to This Policy',
      paragraphs: [
        'We may update this policy from time to time. When we do, we will update the date at the top of this page and notify you via email if changes are material. Continued use of KODA after changes constitutes acceptance.',
      ],
    },
    {
      id: 'contact',
      heading: 'Contact',
      contactLine: {
        before: 'For any privacy-related questions or requests, reach us at ',
        email: SUPPORT_EMAIL,
      },
    },
  ],
}

export const termsOfServiceData: LegalPageData = {
  title: 'Terms of Service',
  description:
    'Terms governing KODA hardware purchases, waitlist reservations, companion app usage, and meeting data ownership.',
  lastUpdated: 'Last updated — December 2026',
  sections: [
    {
      id: 'acceptance',
      heading: 'Acceptance of Terms',
      paragraphs: [
        'By purchasing a KODA device, creating an account, or using the KODA app or website, you agree to be bound by these Terms of Service. If you do not agree, please do not use our products.',
        'These terms apply to all users including waitlist members, hardware purchasers, and app users.',
      ],
    },
    {
      id: 'use-of-product',
      heading: 'Use of the Product',
      bullets: [
        'KODA is intended for personal and professional meeting intelligence use only',
        'You must be at least 16 years of age to create an account and use KODA',
        'You are responsible for ensuring all meeting participants are aware they are being recorded, in accordance with local laws',
        'You may not use KODA to record conversations without the knowledge or consent of participants where required by law',
        'One account may be used across multiple KODA devices owned by you',
      ],
    },
    {
      id: 'account-responsibilities',
      heading: 'Account Responsibilities',
      bullets: [
        'You are responsible for maintaining the confidentiality of your account credentials',
        `You must notify us immediately at ${SUPPORT_EMAIL} if you suspect unauthorised access`,
        'You are responsible for all activity that occurs under your account',
        'You may not share, sell, or transfer your account to another person',
      ],
    },
    {
      id: 'hardware-orders',
      heading: 'Hardware & Orders',
      bullets: [
        'All hardware orders are subject to availability and manufacturing timelines',
        'Orders ship within 7 days of order placement where stock is allocated; dispatch tracking is shared via email',
        'A full refund is available if you cancel before your order ships',
        'Post-shipment returns are accepted within 30 days for unused, undamaged devices',
        'Hardware warranty covers manufacturing defects for 12 months from delivery date',
        'Physical damage, water damage, and unauthorised modifications are not covered under warranty',
      ],
    },
    {
      id: 'intellectual-property',
      heading: 'Intellectual Property',
      bullets: [
        'All KODA software, branding, UI design, and AI models are owned by KODA',
        'You retain full ownership of all recordings, transcripts, and data generated from your meetings',
        'You grant KODA a limited licence to process your recordings solely for the purpose of providing the service',
        'You may not reverse-engineer, decompile, or attempt to extract source code from any KODA software',
      ],
    },
    {
      id: 'prohibited-uses',
      heading: 'Prohibited Uses',
      bullets: [
        'Recording conversations in jurisdictions where all-party consent is required without obtaining such consent',
        'Using KODA for surveillance, stalking, or any form of harassment',
        "Attempting to circumvent security measures or access other users' data",
        'Reselling, sublicensing, or commercially redistributing KODA software or data',
        'Using KODA to record classified, privileged, or legally protected communications in violation of applicable law',
      ],
    },
    {
      id: 'service-availability',
      heading: 'Service Availability',
      bullets: [
        'We aim for 99.9% uptime but do not guarantee uninterrupted service',
        'Scheduled maintenance will be communicated in advance where possible',
        'We reserve the right to modify, suspend, or discontinue features with reasonable notice',
        'Core offline functionality of the KODA device is not dependent on server availability',
      ],
    },
    {
      id: 'limitation-of-liability',
      heading: 'Limitation of Liability',
      paragraphs: [
        'To the maximum extent permitted by law, KODA shall not be liable for any indirect, incidental, or consequential damages arising from your use of the product, including loss of data, missed action items, or inaccurate transcriptions.',
        'Our total liability in any circumstance shall not exceed the amount you paid for the product in the 12 months preceding the claim.',
      ],
    },
    {
      id: 'termination',
      heading: 'Termination',
      bullets: [
        'You may terminate your account at any time from the app settings',
        'We reserve the right to suspend or terminate accounts that violate these terms',
        'Upon termination, your data will be deleted in accordance with our Privacy Policy',
        'Provisions that by their nature should survive termination will remain in effect',
      ],
    },
    {
      id: 'changes',
      heading: 'Changes to Terms',
      paragraphs: [
        'We may update these terms periodically. We will notify you via email for material changes. Continued use of KODA after the effective date of changes constitutes acceptance of the updated terms.',
      ],
    },
    {
      id: 'governing-law',
      heading: 'Governing Law',
      paragraphs: [
        'These terms are governed by the laws of England and Wales. Any disputes shall be subject to the exclusive jurisdiction of the courts of England and Wales.',
      ],
    },
    {
      id: 'contact',
      heading: 'Contact',
      contactLine: {
        before: 'For any questions regarding these terms, contact us at ',
        email: SUPPORT_EMAIL,
      },
    },
  ],
}

export interface ContactFaqItem {
  readonly id: string
  readonly question: string
  readonly answer: string
}

export const contactPageData = {
  title: 'Contact & Support',
  description:
    'Get in touch with KODA at care@getkoda.com for product questions, Batch 01 orders, warranty support, and privacy inquiries.',
  subtitle:
    "We're here to help. Reach us directly at care@getkoda.com or send a message below.",
  emailCard: {
    label: 'Direct Email',
    email: SUPPORT_EMAIL,
    subtitle: 'Support, hardware warranty, Batch 01 orders & privacy requests',
  },
  topics: [
    'Order & Shipping',
    'Hardware Issue',
    'App & Software',
    'Billing & Refunds',
    'Privacy & Data',
    'Partnership & Press',
    'Other',
  ] as const,
  faqs: [
    {
      id: 'ship',
      question: 'When will my KODA device ship?',
      answer:
        'Orders ship within 7 days of order placement. You will receive an email with tracking details as soon as your Batch 01 package dispatches.',
    },
    {
      id: 'setup',
      question: 'How do I set up my KODA device for the first time?',
      answer:
        'Place your KODA on any flat surface, press the power button on the right edge, and open the KODA companion app on iOS or Android to pair in minutes.',
    },
    {
      id: 'offline',
      question: 'Does KODA require an internet connection to record?',
      answer:
        'No. KODA captures and stores audio locally on its 32GB onboard storage. An internet connection is only needed to sync transcripts, summaries, and action items to the companion app and your workspace tools.',
    },
    {
      id: 'privacy',
      question: 'Is my meeting data private and secure?',
      answer:
        'Yes. All recordings and transcripts are encrypted in transit with TLS 1.3 and at rest with AES-256. We never sell your recordings or transcripts, and you can delete data any time.',
    },
    {
      id: 'refund',
      question: 'Can I get a refund if I change my mind?',
      answer: `Orders can be cancelled any time before shipment for a full refund. Post-shipment returns are accepted within 30 days for unused, undamaged devices. Contact ${SUPPORT_EMAIL} to initiate a return.`,
    },
    {
      id: 'integrations',
      question: 'What integrations does KODA support?',
      answer:
        'KODA connects to Calendar, Docs, Tasks, Slack, Jira, and Notion—and is expanding to Outlook, Apple Notes, Linear, Asana, and Microsoft Teams.',
    },
    {
      id: 'warranty',
      question: 'What is covered under the hardware warranty?',
      answer:
        'KODA hardware is covered against manufacturing defects for 12 months from the date of delivery. This does not cover physical damage, liquid damage, or unauthorised modifications.',
    },
  ] satisfies readonly ContactFaqItem[],
} as const
