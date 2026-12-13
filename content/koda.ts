/**
 * Single typed source of truth for all KODA home page copy, specs, placeholders, and links.
 * Any unconfirmed claim, metric, date, or media slot sets `isPlaceholder: true` + `TODO(confirm)`.
 */

export interface PlaceholderMeta {
  readonly isPlaceholder?: boolean
  readonly todoNote?: string
}

export interface NavLinkItem {
  readonly label: string
  readonly href: string
}

export interface TrustChip extends PlaceholderMeta {
  readonly id: string
  readonly icon: string
  readonly label: string
}

export type ComparisonMiniKind =
  | 'speakers'
  | 'transcript'
  | 'actions'
  | 'privacy'
  | 'button'
  | 'devices'

export interface DeviceComparisonCard {
  readonly id: number
  readonly column: 'left' | 'right'
  readonly title: string
  readonly otherLabel: string
  readonly kodaLabel: string
  readonly miniKind: ComparisonMiniKind
}

export interface ComparisonBubbleItem {
  readonly badge: string
  readonly speaker: string
  readonly color: string
  readonly line: string
}

export interface SceneItem extends PlaceholderMeta {
  readonly id: string
  readonly title: string
  readonly subtitle: string
  readonly tag: string
  readonly image: string
  readonly alt: string
  readonly size: 'wide' | 'standard'
}

export interface WalkthroughStep {
  readonly id: 'place' | 'transcript' | 'summary' | 'ask'
  readonly stepNumber: string
  readonly title: string
  readonly subtitle: string
  readonly description: string
  readonly mockTitle: string
  readonly mockBadge: string
}

export interface IntegrationNode extends PlaceholderMeta {
  readonly id: string
  readonly name: string
  readonly category: string
  readonly icon: string
  readonly syncExample: string
}

export interface PrivacyCardItem extends PlaceholderMeta {
  readonly id: string
  readonly icon: string
  readonly title: string
  readonly description: string
  readonly badge: string
}

export type FaqCategory =
  | 'Using KODA'
  | 'Compatibility'
  | 'Security'
  | 'Orders'
  | 'Enterprise'

export interface FaqItem extends PlaceholderMeta {
  readonly id: string
  readonly category: FaqCategory
  readonly question: string
  readonly answer: string
}

export const kodaContent = {
  seo: {
    title: 'KODA | Your meetings, finally useful.',
    description:
      'KODA is a credit-card-sized AI meeting device and companion app. Place it, talk, and sync summaries and action items to Calendar, Docs, Tasks, Slack, Jira, and Notion.',
    ogImage: '/assets/placeholders/koda-device-poster.svg',
  },
  brand: {
    name: 'KODA',
    tagline: 'Your meetings, finally useful.',
    flow: 'Place it. Talk. Done.',
    firstDropLimit: 'Limited to 2,500 units in the first drop.',
    copyright: '© 2026 KODA AI. All rights reserved.',
  },
  nav: {
    links: [
      { label: 'Overview', href: '#overview' },
      { label: 'How it works', href: '#how-it-works' },
      { label: 'AI', href: '#walkthrough' },
      { label: 'Privacy', href: '#privacy' },
      { label: 'FAQ', href: '#faq' },
      { label: 'Reserve', href: '#reserve' },
    ] satisfies readonly NavLinkItem[],
    ctaLabel: 'Reserve yours',
    appButtonLabel: 'Get the app',
  },
  hero: {
    eyebrow: 'Meet KODA',
    headlineLine1: 'Your meetings,',
    headlineSuffix: 'finally useful.',
    subhead: 'Pocket-sized AI hardware. Place it, talk naturally, leave with actions.',
    primaryCta: 'Reserve yours',
    secondaryCta: 'Watch the film',
    scrollCue: 'Scroll to explore',
    trustChips: [
      {
        id: 'drop',
        icon: 'inventory_2',
        label: 'First drop: 2,500 units',
        isPlaceholder: false,
      },
      {
        id: 'mics',
        icon: 'graphic_eq',
        label: '12-mic array',
        isPlaceholder: false,
      },
      {
        id: 'storage',
        icon: 'sd_storage',
        label: '32GB onboard storage',
        isPlaceholder: false,
      },
      {
        id: 'size',
        icon: 'credit_card',
        label: '75 × 52 × 5.5 mm',
        // TODO(confirm): legacy index.html lists 88 x 42 x 11 mm while 3D model uses 75 x 52 x 5.5 mm
        isPlaceholder: true,
        todoNote: 'TODO(confirm): Reconcile 75x52x5.5mm (3D) vs 88x42x11mm (legacy HTML).',
      },
    ] satisfies readonly TrustChip[],
    orbitChips: [
      { id: 'place', label: '01 · Place it', detail: 'One press on the edge' },
      { id: 'transcribe', label: '02 · Transcribe', detail: '12 hidden microphones' },
      { id: 'actions', label: '03 · Actions', detail: 'Synced to your tools' },
    ],
  },
  film: {
    eyebrow: 'Launch film',
    title: 'Introducing KODA',
    subtitle: 'Close your laptop and stay in the conversation.',
    posterSrc: '/assets/placeholders/film-poster.svg',
    posterAlt: 'KODA launch film preview poster showing the navy aluminum hardware',
    durationLabel: '01:45 · Preview',
    videoTitle: 'Introducing KODA',
    videoPlaceholderNotice:
      'Launch film video slot. Drop an MP4/WebM or embedded stream URL into content/koda.ts once final footage is ready.',
    isPlaceholder: true, // TODO(confirm): replace placeholder film slot with final launch video
  },
  deviceComparison: {
    eyebrow: 'A new kind of device',
    title: 'Not just another recording device.',
    subtitle:
      'Phones, laptops and tablets were built for everything else. Koda is built for the conversation.',
    deviceImage: '/assets/koda-device-live.png',
    deviceAlt: 'Koda hardware',
    statusLabel: 'Listening',
    bubbles: [
      {
        badge: 'A',
        speaker: 'Speaker A',
        color: '#f0733a',
        line: "Let's look at the Q4 roadmap first.",
      },
      {
        badge: 'B',
        speaker: 'Speaker B',
        color: '#4f83f5',
        line: 'Sarah, can you reach out to hardware?',
      },
      {
        badge: 'C',
        speaker: 'Speaker C',
        color: '#3fbf8a',
        line: "I'll send the update by Friday.",
      },
      {
        badge: 'D',
        speaker: 'Speaker D',
        color: '#b07af0',
        line: 'Can we lock the supplier timeline?',
      },
    ] satisfies readonly ComparisonBubbleItem[],
    cards: [
      {
        id: 0,
        column: 'left',
        title: 'Knows who said what',
        otherLabel: 'Other recorders: one long blur of audio.',
        kodaLabel: 'Koda: tells every voice apart.',
        miniKind: 'speakers',
      },
      {
        id: 1,
        column: 'left',
        title: 'Your phone stays free',
        otherLabel: 'Other recorders: need the app open and the screen awake.',
        kodaLabel: 'Koda: records on its own, words appear live.',
        miniKind: 'transcript',
      },
      {
        id: 2,
        column: 'left',
        title: 'Notes done for you',
        otherLabel: 'Other recorders: hand you a file to listen back to.',
        kodaLabel: 'Koda: hands you the action items.',
        miniKind: 'actions',
      },
      {
        id: 3,
        column: 'right',
        title: 'Private by design',
        otherLabel: 'Other recorders: your audio scattered across apps and files.',
        kodaLabel: 'Koda: encrypted in transit and at rest.',
        miniKind: 'privacy',
      },
      {
        id: 4,
        column: 'right',
        title: 'Built for one job',
        otherLabel: 'Other recorders: calls, alerts and permission prompts get in the way.',
        kodaLabel: 'Koda: press once, nothing interrupts.',
        miniKind: 'button',
      },
      {
        id: 5,
        column: 'right',
        title: 'Made for the table',
        otherLabel: 'Laptops and tablets: put a screen between people.',
        kodaLabel: 'Koda: flat, quiet and out of the way.',
        miniKind: 'devices',
      },
    ] satisfies readonly DeviceComparisonCard[],
  },
  realLifeScenes: {
    eyebrow: 'See KODA in real life',
    title: 'Made for every room.',
    subtitle: 'From boardrooms to quick 1:1s, KODA blends onto any table.',
    scenes: [
      {
        id: 'board',
        title: 'Boardroom',
        subtitle: 'Multi-voice decisions with laptops closed.',
        tag: 'Team sync',
        image: '',
        alt: 'Animated illustration of KODA on a boardroom conference table',
        size: 'wide',
        isPlaceholder: false,
      },
      {
        id: 'coffee',
        title: '1:1 Coffee',
        subtitle: 'Keep eye contact during catch-ups.',
        tag: 'In person',
        image: '',
        alt: 'Animated illustration of KODA at a 1:1 coffee table',
        size: 'standard',
        isPlaceholder: false,
      },
      {
        id: 'field',
        title: 'Field Visit',
        subtitle: 'Pocket-sized capture on site.',
        tag: 'On location',
        image: '',
        alt: 'Animated illustration of KODA during an on-site field visit',
        size: 'standard',
        isPlaceholder: false,
      },
      {
        id: 'class',
        title: 'Classroom',
        subtitle: 'Every question and answer, captured.',
        tag: 'Seminar',
        image: '',
        alt: 'Animated illustration of KODA in a seminar classroom',
        size: 'standard',
        isPlaceholder: false,
      },
      {
        id: 'interview',
        title: 'Interview',
        subtitle: 'Stay in the conversation, not your notes.',
        tag: 'Hiring',
        image: '',
        alt: 'Animated illustration of KODA in an interview room',
        size: 'standard',
        isPlaceholder: false,
      },
      {
        id: 'home',
        title: 'Home Office',
        subtitle: 'Quiet capture for calls and deep work.',
        tag: 'Desk',
        image: '',
        alt: 'Animated illustration of KODA on a home office desk',
        size: 'wide',
        isPlaceholder: false,
      },
    ] satisfies readonly SceneItem[],
  },
  walkthrough: {
    eyebrow: 'Simple outside. Genius inside.',
    title: "AI that's more than smart. It's genius.",
    subtitle: 'KODA is model-agnostic, always using the best tool for the thought.',
    steps: [
      {
        id: 'place',
        stepNumber: '01',
        title: 'Live transcript + device',
        subtitle: 'Real-time speaker capture',
        description:
          'Place KODA on the table and tap once. Words stream live with speaker separation and highlighted commitments.',
        mockTitle: 'Product roadmap sync',
        mockBadge: 'Live · 24m',
      },
      {
        id: 'transcript',
        stepNumber: '02',
        title: 'Model-agnostic routing',
        subtitle: 'Best model per task',
        description:
          'KODA never locks you into one model—routing transcription, speaker labels, and reasoning to the best tool for each job.',
        mockTitle: 'Transcript · 4–5 Voices',
        mockBadge: '12 mics',
      },
      {
        id: 'summary',
        stepNumber: '03',
        title: 'Summaries & action items',
        subtitle: 'Owners & deadlines',
        description:
          'Key decisions and highlighted follow-ups are extracted automatically and queued for Jira, Slack, Notion, Docs, Tasks, and Calendar.',
        mockTitle: 'Launch Readiness',
        mockBadge: '3 actions',
      },
      {
        id: 'ask',
        stepNumber: '04',
        title: 'Ask KODA',
        subtitle: 'Cross-meeting memory',
        description:
          'Ask plain questions across weeks of conversations and jump straight to the exact decision and timestamp.',
        mockTitle: 'Ask KODA',
        mockBadge: 'Memory',
      },
    ] satisfies readonly WalkthroughStep[],
  },
  integrations: {
    eyebrow: 'Connected stack',
    title: 'One meeting. Every tool updated.',
    subtitle: 'Sync summaries, tasks, and follow-ups straight into your entire workflow.',
    deviceImage: '/assets/koda-device-live.png',
    deviceAlt: 'KODA hardware device syncing notes and tasks to your tools',
    nodes: [
      {
        id: 'calendar',
        name: 'Calendar',
        category: 'Scheduling',
        icon: 'calendar_month',
        syncExample: 'Follow-up booked for Thu 2:00 PM',
        isPlaceholder: false,
      },
      {
        id: 'docs',
        name: 'Docs',
        category: 'Documents',
        icon: 'article',
        syncExample: 'Brief appended to Q4 Spec',
        isPlaceholder: false,
      },
      {
        id: 'tasks',
        name: 'Tasks',
        category: 'Checklists',
        icon: 'checklist',
        syncExample: '3 personal tasks queued',
        isPlaceholder: false,
      },
      {
        id: 'slack',
        name: 'Slack',
        category: 'Messaging',
        icon: 'forum',
        syncExample: 'Recap posted to #hardware-launch',
        isPlaceholder: false,
      },
      {
        id: 'jira',
        name: 'Jira',
        category: 'Engineering',
        icon: 'task_alt',
        syncExample: 'KODA-142 created with notes',
        isPlaceholder: false,
      },
      {
        id: 'notion',
        name: 'Notion',
        category: 'Knowledge',
        icon: 'description',
        syncExample: 'Synced to Weekly Decisions',
        isPlaceholder: false,
      },
    ] satisfies readonly IntegrationNode[],
    moreStack: [
      'Outlook',
      'Apple Notes',
      'Linear',
      'Asana',
      'Microsoft Teams',
      '+ more coming',
    ],
  },
  privacy: {
    eyebrow: 'Privacy & security',
    title: 'Guarding the conversations that matter most.',
    subtitle: "Privacy isn't a setting in KODA. It's how the whole product is built.",
    cards: [
      {
        id: 'never-sold',
        icon: 'shield_lock',
        title: 'Never sold',
        description:
          'Your audio and transcripts belong to you—never sold or shared. Not to advertisers, not to data brokers, not to anyone.',
        badge: 'Your data',
        isPlaceholder: false,
      },
      {
        id: 'encrypted',
        icon: 'enhanced_encryption',
        title: 'Encrypted end-to-end',
        description:
          'Encrypted in transit and at rest between hardware and companion app, with least-privilege access.',
        badge: 'Your notes',
        isPlaceholder: false,
      },
      {
        id: 'controls',
        icon: 'admin_panel_settings',
        title: 'Team controls',
        description:
          'Retention policies, access controls, and instant deletion built for teams.',
        badge: 'Workspace governance',
        isPlaceholder: false,
      },
      {
        id: 'storage',
        icon: 'sd_storage',
        title: '32GB onboard storage',
        description:
          'Store hours of meetings locally on the device—nothing leaves the table until you choose to sync.',
        badge: 'Local hardware memory',
        isPlaceholder: false,
      },
    ] satisfies readonly PrivacyCardItem[],
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Questions, answered.',
    subtitle: 'Everything you need to know about the KODA device, app, privacy, and Batch 01.',
    supportEmail: 'care@getkoda.com',
    categories: [
      'Using KODA',
      'Compatibility',
      'Security',
      'Orders',
      'Enterprise',
    ] as readonly FaqCategory[],
    items: [
      // Using KODA (4)
      {
        id: 'use-start',
        category: 'Using KODA',
        question: 'How do I start and stop a recording on KODA?',
        answer:
          'Press the flush power button on the right edge once to start listening, and press it again to stop. It sits nearly level with the navy aluminum frame so it never triggers accidentally in your pocket.',
        isPlaceholder: false,
      },
      {
        id: 'use-light',
        category: 'Using KODA',
        question: 'How do people at the table know KODA is listening?',
        answer:
          'While KODA is recording, the "A" in the inlaid silver KODA lettering glows softly from inside its recessed groove, giving everyone in the room a clear, unmistakable visual indicator.',
        isPlaceholder: false,
      },
      {
        id: 'use-mics',
        category: 'Using KODA',
        question: 'How well does KODA pick up voices across a conference table?',
        answer:
          'KODA houses 12 hidden beamforming microphones arranged under its top plate to capture speakers around the table cleanly without needing to hold or pass a microphone.',
        isPlaceholder: false,
      },
      {
        id: 'use-storage',
        category: 'Using KODA',
        question: 'Can I record meetings offline without my phone nearby?',
        answer:
          'Yes. With 32GB of onboard storage, KODA captures hours of meetings locally on the device and syncs once you connect to the companion app or transfer via USB-C.',
        isPlaceholder: false,
      },

      // Compatibility (4)
      {
        id: 'compat-phones',
        category: 'Compatibility',
        question: 'Which phones work with the KODA companion app?',
        answer:
          'The KODA companion app is designed for both iOS (App Store) and Android (Google Play). Store links in the navigation and footer pull directly from your deployment configuration.',
        isPlaceholder: false,
      },
      {
        id: 'compat-tools',
        category: 'Compatibility',
        question: 'Which workspace tools does KODA sync with?',
        answer:
          'KODA connects to Calendar, Docs, Tasks, Slack, Jira, and Notion—and is expanding to tools like Outlook, Apple Notes, Linear, Asana, and Microsoft Teams.',
        isPlaceholder: false,
      },
      {
        id: 'compat-usbc',
        category: 'Compatibility',
        question: 'What cable does KODA use for charging and file transfer?',
        answer:
          'KODA includes a standard USB-C port on the short edge so you can charge it and move recordings using any standard USB-C cable.',
        isPlaceholder: false,
      },
      {
        id: 'compat-models',
        category: 'Compatibility',
        question: 'What does it mean that KODA is model-agnostic?',
        answer:
          'Instead of locking your workflow to a single AI provider, KODA routes transcription, speaker separation, summaries, and action extraction to the strongest model for each step.',
        isPlaceholder: false,
      },

      // Security (5)
      {
        id: 'sec-sold',
        category: 'Security',
        question: 'Is my meeting audio or transcript data ever sold?',
        answer:
          'Never. Your audio and transcripts belong strictly to you—never sold or shared with advertisers, data brokers, or any third party.',
        isPlaceholder: false,
      },
      {
        id: 'sec-enc',
        category: 'Security',
        question: 'How is my data protected during sync and storage?',
        answer:
          'Notes and recordings are encrypted in transit and at rest between your KODA hardware and the companion app, with least-privilege access controls.',
        isPlaceholder: false,
      },
      {
        id: 'sec-local',
        category: 'Security',
        question: 'Where are recordings stored before I sync them?',
        answer:
          'Recordings stay locally on KODA’s 32GB onboard flash storage until you sync them to the companion app or move them over USB-C.',
        isPlaceholder: false,
      },
      {
        id: 'sec-delete',
        category: 'Security',
        question: 'Can I delete recordings and transcripts permanently?',
        answer:
          'Yes. Instant deletion and workspace retention controls let individuals and admins remove recordings, transcripts, and derived summaries on demand.',
        isPlaceholder: false,
      },
      {
        id: 'sec-compliance',
        category: 'Security',
        question: 'Will KODA publish formal security audit documentation?',
        answer:
          'Detailed compliance certifications and security whitepaper documentation will be published ahead of first-batch hardware shipments.',
        isPlaceholder: true, // TODO(confirm): exact audit certifications timeline
      },

      // Orders (4)
      {
        id: 'ord-drop',
        category: 'Orders',
        question: 'How limited is the first production run?',
        answer:
          'The first hardware drop is limited to 2,500 units. Joining the waitlist secures priority notification before public allocation opens.',
        isPlaceholder: false,
      },
      {
        id: 'ord-ship',
        category: 'Orders',
        question: 'When is hardware targeted to ship?',
        answer:
          'Hardware is currently targeted for Winter 2026. Exact dispatch windows and tracking details will go to waitlist members first.',
        isPlaceholder: true, // TODO(confirm): confirm Winter 2026 ship date
      },
      {
        id: 'ord-price',
        category: 'Orders',
        question: 'Do I need to pay today to join the waitlist?',
        answer:
          'No. Joining the waitlist only reserves your place in line for the 2,500-unit Batch 01 drop with zero upfront payment.',
        isPlaceholder: false,
      },
      {
        id: 'ord-box',
        category: 'Orders',
        question: 'What is included with the KODA device?',
        answer:
          'Each Batch 01 unit includes the navy anodized aluminum KODA device with silver-glass chamfered edge, USB-C charging/data support, and companion app access. Final inbox accessories will be confirmed prior to checkout.',
        isPlaceholder: true, // TODO(confirm): confirm exact in-box accessories
      },

      // Enterprise (4)
      {
        id: 'ent-controls',
        category: 'Enterprise',
        question: 'What controls are built for teams and organizations?',
        answer:
          'KODA includes team retention policies, role-based access controls, and instant deletion so security and IT teams stay in full control of company conversations.',
        isPlaceholder: false,
      },
      {
        id: 'ent-bulk',
        category: 'Enterprise',
        question: 'Can companies reserve multiple units for leadership or sales teams?',
        answer:
          'Yes. Reach out to care@getkoda.com for multi-unit team reservations ahead of the 2,500-unit Batch 01 allocation.',
        isPlaceholder: false,
      },
      {
        id: 'ent-stack',
        category: 'Enterprise',
        question: 'Does KODA fit into existing enterprise project workflows?',
        answer:
          'Yes. Action items and structured recaps sync directly to Jira, Slack, Notion, Docs, Tasks, and Calendar—with Outlook, Linear, Asana, and Microsoft Teams connectors on the way.',
        isPlaceholder: false,
      },
      {
        id: 'ent-billing',
        category: 'Enterprise',
        question: 'Are enterprise volume plans and SSO supported?',
        answer:
          'Dedicated enterprise deployment options, custom retention terms, and centralized team billing details will be finalized alongside general team rollout.',
        isPlaceholder: true, // TODO(confirm): confirm Enterprise SSO & volume pricing details
      },
    ] satisfies readonly FaqItem[],
  },
  finalCta: {
    eyebrow: 'First production run',
    title: 'Reserve yours today.',
    subtitle: 'Join the waitlist for the first 2,500-unit drop. Hardware targeted Winter 2026.',
    shipPlaceholder: true, // TODO(confirm): confirm Winter 2026 ship window
  },
  footer: {
    links: [
      { label: 'Privacy Policy', href: '/privacy-policy' },
      { label: 'Terms of Service', href: '/terms' },
      { label: 'Contact', href: '/contact' },
    ],
    socials: [
      { label: 'Instagram', href: 'https://instagram.com/koda' },
      { label: 'LinkedIn', href: 'https://linkedin.com/company/koda' },
    ],
  },
  waitlist: {
    emailLabel: 'Work or personal email',
    hint: 'We will notify you when the 2,500-unit first drop opens.',
    emailPlaceholder: 'you@company.com',
    submitLabel: 'Join waitlist',
    submittingLabel: 'Joining...',
    successTitle: "You're on the Batch 01 waitlist.",
    alreadyJoinedTitle: "You're already on the Batch 01 waitlist.",
    successDetail: "We'll notify you before the 2,500-unit first drop opens.",
    alreadyJoinedDetail: 'Your spot is already saved ahead of Batch 01.',
    resetLabel: 'Add another',
    errorInvalidEmail: 'Please enter a valid email address.',
    errorNotConfigured:
      'Waitlist key is not configured yet. Run npx waitlist-kit init to add NEXT_PUBLIC_WAITLIST_KEY.',
    errorGeneric: 'Unable to join the waitlist right now. Please try again.',
  },
} as const
