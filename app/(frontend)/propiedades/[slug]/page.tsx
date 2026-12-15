import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { getProperty } from '@/src/lib/content'
import { breadcrumbJsonLd, jsonLdScript, pageMetadata, propertyPath, realEstateListingJsonLd } from '@/src/lib/seo'
import { PropertyDetail } from '@/src/ui/PropertyDetail'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const property = await getProperty(slug)
  // Inexistente, borrador o despublicada: la página responde 404 y no se indexa.
  if (!property) return { robots: { index: false, follow: false } }
  const metadata = pageMetadata({
    title: property.seo?.title || property.title,
    description: property.seo?.description || property.description,
    path: propertyPath(property.slug, 'es'),
    image: property.mainImageUrl
  })
  return property.seo?.noIndex ? { ...metadata, robots: { index: false, follow: true } } : metadata
}

export default async function PropertyDetailPage({ params }: Props) {
  const { slug } = await params
  const property = await getProperty(slug)
  if (!property) notFound()

  return (
    <section className="detail-hero">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(realEstateListingJsonLd(property, 'es'))} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(
          breadcrumbJsonLd([
            { name: 'Inicio', path: '/' },
            { name: 'Propiedades', path: '/propiedades' },
            { name: property.title, path: `/propiedades/${property.slug}` }
          ])
        )}
      />
      <PropertyDetail property={property} />
    </section>
  )
}
