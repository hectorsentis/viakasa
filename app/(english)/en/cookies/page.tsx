import type { Metadata } from 'next'

import { alternatesFor } from '@/src/lib/seo'
export const metadata: Metadata = { title: 'Cookies', alternates: alternatesFor('/en/cookies', 'en') }
export default function Page() { return <article className="legal-card"><h1>Cookie policy</h1><p>We use technical cookies that are necessary for the website to operate. Any analytics or advertising tools will be configured with the appropriate consent.</p></article> }
