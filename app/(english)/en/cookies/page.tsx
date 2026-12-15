import type { Metadata } from 'next'

import { pageMetadata } from '@/src/lib/seo'
export const metadata: Metadata = pageMetadata({ title: 'Cookies', description: 'Cookie policy of the Viakasa website: which cookies we use and how to manage your consent.', path: '/en/cookies', locale: 'en' })
export default function Page() { return <article className="legal-card"><h1>Cookie policy</h1><p>We use technical cookies that are necessary for the website to operate. Any analytics or advertising tools will be configured with the appropriate consent.</p></article> }
