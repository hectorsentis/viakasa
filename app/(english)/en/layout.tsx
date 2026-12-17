import type { Metadata } from 'next'
import '../../(frontend)/globals.css'

import { Footer } from '@/src/ui/Footer'
import { Header } from '@/src/ui/Header'
import { getSiteSettings } from '@/src/lib/content'
import { alternatesFor, defaultShareImage, jsonLdScript, organizationJsonLd, siteUrl, siteVerification, websiteJsonLd } from '@/src/lib/seo'
import { WhatsAppButton } from '@/src/ui/WhatsAppButton'
import { fontVariables } from '@/src/ui/fonts'
import { Analytics } from '@/src/ui/Analytics'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'Viakasa · Property advisers in Madrid and Tenerife', template: '%s · Viakasa' },
  description: 'Complete property advisory for buying, selling and managing homes in Madrid and Tenerife.',
  alternates: alternatesFor('/en', 'en'),
  verification: siteVerification(),
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 }
  },
  icons: { icon: '/brand/viakasa-icon.png', apple: '/brand/viakasa-apple-icon.png' },
  openGraph: { locale: 'en_GB', alternateLocale: ['es_ES'], siteName: 'Viakasa', type: 'website', images: [{ ...defaultShareImage, alt: 'Viakasa' }] },
  twitter: { card: 'summary_large_image', images: [defaultShareImage.url] }
}

export default async function EnglishLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSiteSettings('en')
  return (
    <html lang="en" className={fontVariables}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(organizationJsonLd(settings))} />
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(websiteJsonLd())} />
        <Header settings={settings} locale="en" />
        <main>{children}</main>
        <Footer settings={settings} locale="en" />
        <WhatsAppButton phone={settings.phone} locale="en" />
        <Analytics locale="en" />
      </body>
    </html>
  )
}
