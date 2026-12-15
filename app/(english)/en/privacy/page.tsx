import type { Metadata } from 'next'

import { pageMetadata } from '@/src/lib/seo'
export const metadata: Metadata = pageMetadata({ title: 'Privacy', description: 'How Viakasa processes the personal data you share with us and how to exercise your rights.', path: '/en/privacy', locale: 'en' })
export default function Page() { return <article className="legal-card"><h1>Privacy policy</h1><p>We process the information you provide solely to handle your property request and answer your enquiries. You may request access, correction or deletion by contacting Viakasa.</p></article> }
