import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { getProperty } from '@/src/lib/content'
import { breadcrumbJsonLd, jsonLdScript, pageMetadata, propertyPath, realEstateListingJsonLd } from '@/src/lib/seo'
import { PropertyDetail } from '@/src/ui/PropertyDetail'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const property = await getProperty(slug, 'en')
  // Missing, draft or unpublished: the page returns 404 and is not indexed.
  if (!property) return { robots: { index: false, follow: false } }
  const metadata = pageMetadata({
    title: property.seo?.title || property.title,
    description: property.seo?.description || property.description,
    path: propertyPath(property.slug, 'en'),
    image: property.mainImageUrl,
    locale: 'en'
  })
  return property.seo?.noIndex ? { ...metadata, robots: { index: false, follow: true } } : metadata
}

export default async function PropertyDetailPage({ params }: Props) {
  const { slug } = await params
  const property = await getProperty(slug, 'en')
  if (!property) notFound()
  return (
    <section className="detail-hero">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(realEstateListingJsonLd(property, 'en'))} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(
          breadcrumbJsonLd([
            { name: 'Home', path: '/en' },
            { name: 'Properties', path: '/en/properties' },
            { name: property.title, path: propertyPath(property.slug, 'en') }
          ])
        )}
      />
      <PropertyDetail property={property} locale="en" />
    </section>
  )
}
