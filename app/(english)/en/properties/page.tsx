import type { Metadata } from 'next'
import Link from 'next/link'

import { cityToSlug, landingPath, route } from '@/src/i18n'
import { getProperties } from '@/src/lib/content'
import { breadcrumbJsonLd, itemListJsonLd, jsonLdScript, pageMetadata } from '@/src/lib/seo'
import { PropertyCard } from '@/src/ui/PropertyCard'

export const metadata: Metadata = pageMetadata({
  title: 'Properties in Madrid and Tenerife',
  description: 'Explore homes selected by Viakasa with legal and financial guidance included.',
  path: '/en/properties',
  locale: 'en'
})

export default async function PropertiesPage() {
  const properties = await getProperties({ locale: 'en' })
  const cities = ['All', ...Array.from(new Set(properties.map((property) => property.city).filter(Boolean)))] as string[]
  return (
    <section className="section section-alt">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(
          breadcrumbJsonLd([
            { name: 'Home', path: '/en' },
            { name: 'Properties', path: '/en/properties' }
          ])
        )}
      />
      {properties.length ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={jsonLdScript(itemListJsonLd(properties, { name: 'Properties in Madrid and Tenerife', path: '/en/properties', locale: 'en' }))}
        />
      ) : null}
      <div className="container">
        <span className="eyebrow">Properties</span>
        <h1 className="section-title">Homes selected with care</h1>
        <p className="section-intro">We maintain a carefully chosen portfolio so every viewing is worthwhile. If you cannot find what you need, <Link className="inline-link" href={route('en', 'search')}>tell us and we will help</Link>.</p>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 28 }}>
          {cities.map((city) => {
            const slug = cityToSlug(city)
            return slug ? (
              <Link className="button button-outline" href={landingPath('en', slug)} key={city}>{city}</Link>
            ) : (
              <span className="button button-outline" key={city}>{city}</span>
            )
          })}
        </div>
        <div className="grid-3">{properties.map((property) => <PropertyCard key={property.id} property={property} locale="en" />)}</div>
      </div>
    </section>
  )
}
