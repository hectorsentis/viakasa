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
  const property = await getProperty(slug)
  // Inexistente o no pública: 404 (o redirección, ver abajo) y sin indexar.
  if (!property) return { robots: { index: false, follow: false } }
  return pageMetadata({
    title: property.seo?.title || property.title,
    description: metaDescription(property.seo?.description || property.description),
    path: propertyPath(property.slug, 'es'),
    image: propertyShareImage(property),
    hasEnglish: isIndexableProperty(property, 'en'),
    noIndex: !isIndexableProperty(property, 'es')
  })
}

export default async function PropertyDetailPage({ params }: Props) {
  const { slug } = await params
  const property = await getProperty(slug)
  if (!property) {
    // Despublicada o archivada: 301 a la página de su zona para conservar enlaces y posicionamiento.
    const target = await getRetiredPropertyTarget(slug, 'es')
    if (target) permanentRedirect(target)
    notFound()
  }

  return (
    <section className="detail-hero">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(realEstateListingJsonLd(property, 'es'))} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(
          breadcrumbJsonLd([
            { name: 'Inicio', path: '/' },
            { name: 'Propiedades', path: '/propiedades' },
            { name: property.title, path: propertyPath(property.slug, 'es') }
          ])
        )}
      />
      <PropertyDetail property={property} />
    </section>
  )
}
