import type { Metadata } from 'next'
import '../../(frontend)/globals.css'

import { Footer } from '@/src/ui/Footer'
import { Header } from '@/src/ui/Header'
import { getSiteSettings } from '@/src/lib/content'
import { alternatesFor, jsonLdScript, organizationJsonLd, siteUrl, websiteJsonLd } from '@/src/lib/seo'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'Viakasa · Property advisers in Madrid and Tenerife', template: '%s · Viakasa' },
  description: 'Complete property advisory for buying, selling and managing homes in Madrid and Tenerife.',
  alternates: alternatesFor('/en', 'en'),
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 }
  },
  openGraph: { locale: 'en_GB', alternateLocale: ['es_ES'], siteName: 'Viakasa', type: 'website' }
}

export default async function EnglishLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSiteSettings('en')
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(organizationJsonLd(settings))} />
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(websiteJsonLd())} />
        <Header settings={settings} locale="en" />
        <main>{children}</main>
        <Footer settings={settings} locale="en" />
      </body>
    </html>
  )
}
