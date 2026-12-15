import type { Metadata } from 'next'
import { notFound, permanentRedirect } from 'next/navigation'

import { getProperty, getRetiredPropertyTarget } from '@/src/lib/content'
import {
  breadcrumbJsonLd,
  isIndexableProperty,
  jsonLdScript,
  metaDescription,
  pageMetadata,
  propertyPath,
  propertyShareImage,
  realEstateListingJsonLd
} from '@/src/lib/seo'
import { PropertyDetail } from '@/src/ui/PropertyDetail'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const property = await getProperty(slug, 'en')
  // Missing or not public: 404 (or redirect, see below) and never indexed.
  if (!property) return { robots: { index: false, follow: false } }
  const translated = isIndexableProperty(property, 'en')
  return pageMetadata({
    title: property.seo?.title || property.title,
    description: metaDescription(property.seo?.description || property.description),
    path: propertyPath(property.slug, 'en'),
    image: propertyShareImage(property),
    locale: 'en',
    hasEnglish: translated,
    // Untranslated listings would duplicate the Spanish page: kept out of the index.
    noIndex: !translated
  })
}

export default async function PropertyDetailPage({ params }: Props) {
  const { slug } = await params
  const property = await getProperty(slug, 'en')
  if (!property) {
    // Unpublished or archived: 301 to its area page to keep links and rankings.
    const target = await getRetiredPropertyTarget(slug, 'en')
    if (target) permanentRedirect(target)
    notFound()
  }
  return (
    <section className="detail-hero">
      {property.hasEnglish ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(realEstateListingJsonLd(property, 'en'))} />
      ) : null}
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
