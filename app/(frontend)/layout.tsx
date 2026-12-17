import type { Metadata } from 'next'
import './globals.css'

import { Footer } from '@/src/ui/Footer'
import { Header } from '@/src/ui/Header'
import { getSiteSettings } from '@/src/lib/content'
import { alternatesFor, defaultSeo, defaultShareImage, jsonLdScript, organizationJsonLd, siteUrl, siteVerification, websiteJsonLd } from '@/src/lib/seo'
import { WhatsAppButton } from '@/src/ui/WhatsAppButton'
import { fontVariables } from '@/src/ui/fonts'
import { Analytics } from '@/src/ui/Analytics'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultSeo.title,
    template: '%s · Viakasa'
  },
  description: defaultSeo.description,
  keywords: defaultSeo.keywords,
  applicationName: 'Viakasa',
  authors: [{ name: 'Viakasa' }],
  creator: 'Viakasa',
  publisher: 'Viakasa',
  category: 'Real estate',
  alternates: alternatesFor('/', 'es'),
  verification: siteVerification(),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1
    }
  },
  icons: {
    icon: '/brand/viakasa-icon.png',
    apple: '/brand/viakasa-apple-icon.png'
  },
  openGraph: {
    title: defaultSeo.title,
    description: defaultSeo.description,
    url: siteUrl,
    siteName: 'Viakasa',
    locale: 'es_ES',
    alternateLocale: ['en_GB'],
    type: 'website',
    images: [{ ...defaultShareImage, alt: 'Viakasa' }]
  },
  twitter: {
    card: 'summary_large_image',
    title: defaultSeo.title,
    description: defaultSeo.description,
    images: [defaultShareImage.url]
  }
}

export default async function FrontendLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSiteSettings()
  return (
    <html lang="es" className={fontVariables}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(organizationJsonLd(settings))} />
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(websiteJsonLd())} />
        <Header settings={settings} />
        <main>{children}</main>
        <Footer settings={settings} />
        <WhatsAppButton phone={settings.phone} />
        <Analytics />
      </body>
    </html>
  )
}
