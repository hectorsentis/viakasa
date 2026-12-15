import type { Metadata } from 'next'

import { pageMetadata } from '@/src/lib/seo'
export const metadata: Metadata = pageMetadata({ title: 'Legal notice', description: 'Legal notice and terms of use of the Viakasa website.', path: '/en/legal-notice', locale: 'en' })
export default function Page() { return <article className="legal-card"><h1>Legal notice</h1><p>This website belongs to Viakasa Property Advisers. The information published is for guidance only and may be updated without prior notice.</p></article> }
