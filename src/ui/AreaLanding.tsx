import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { international } from '@/src/data/international'
import { landingCities, landingPath, operationSegments, route, segmentToOperation, type LandingCity, type Locale } from '@/src/i18n'
import { getProperties } from '@/src/lib/content'
import { isLandingCity, landingCopy, landingProperties } from '@/src/lib/landings'
import { breadcrumbJsonLd, itemListJsonLd, jsonLdScript, pageMetadata } from '@/src/lib/seo'
import { PropertyCard } from '@/src/ui/PropertyCard'

type Operation = 'sale' | 'rent'

/** Valida los segmentos de URL; fuera de la lista, 404. */
export function resolveLanding(locale: Locale, citySegment: string, operationSegment?: string) {
  if (!isLandingCity(citySegment)) notFound()
  const operation = operationSegment ? segmentToOperation(operationSegment, locale) : null
  if (operationSegment && !operation) notFound()
  return { city: citySegment as LandingCity, operation }
}

export function landingStaticParams(locale: Locale, withOperation: boolean): Array<{ city: string; operation?: string }> {
  const cities = Object.keys(landingCities)
  if (!withOperation) return cities.map((city) => ({ city }))
  return cities.flatMap((city) => Object.values(operationSegments[locale]).map((operation) => ({ city, operation })))
}

export async function landingMetadata(locale: Locale, city: LandingCity, operation: Operation | null): Promise<Metadata> {
  const text = landingCopy(locale, city, operation)
  const properties = landingProperties(await getProperties({ locale }), city, operation)
  return pageMetadata({
    title: text.title,
    description: text.description,
    path: landingPath(locale, city, operation),
    locale,
    // Sin fichas vigentes la página sería contenido escaso: no se indexa.
    noIndex: properties.length === 0
  })
}

const labels = {
  es: { home: 'Inicio', properties: 'Propiedades', all: 'Todas', sale: 'En venta', rent: 'En alquiler', empty: 'Ahora mismo no hay viviendas publicadas en esta zona. Cuéntanos qué buscas y te avisamos.', search: 'Contar qué busco', allProperties: 'Ver todas las propiedades' },
  en: { home: 'Home', properties: 'Properties', all: 'All', sale: 'For sale', rent: 'To rent', empty: 'There are no homes listed in this area right now. Tell us what you are looking for and we will let you know.', search: 'Tell us what you need', allProperties: 'View all properties' }
} as const

export async function AreaLanding({ locale, city, operation }: { locale: Locale; city: LandingCity; operation: Operation | null }) {
  const t = labels[locale]
  const text = landingCopy(locale, city, operation)
  const properties = landingProperties(await getProperties({ locale }), city, operation)
  const path = landingPath(locale, city, operation)
  const cityName = landingCities[city]

  const crumbs = [
    { name: t.home, path: route(locale, 'home') },
    { name: t.properties, path: route(locale, 'properties') },
    { name: cityName, path: landingPath(locale, city) },
    ...(operation ? [{ name: t[operation], path }] : [])
  ]

  const filters: Array<{ label: string; href: string; active: boolean }> = [
    { label: t.all, href: landingPath(locale, city), active: !operation },
    { label: t.sale, href: landingPath(locale, city, 'sale'), active: operation === 'sale' },
    { label: t.rent, href: landingPath(locale, city, 'rent'), active: operation === 'rent' }
  ]

  return (
    <section className="section section-alt">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(breadcrumbJsonLd(crumbs))} />
      {properties.length ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(itemListJsonLd(properties, { name: text.heading, path, locale }))} />
      ) : null}
      <div className="container">
        <span className="eyebrow">{cityName}</span>
        <h1 className="section-title">{text.heading}</h1>
        {text.intro.map((paragraph) => (
          <p className="section-intro" key={paragraph}>{paragraph}</p>
        ))}
        {city === 'tenerife' && operation !== 'rent' ? (
          <p className="section-intro" style={{ marginTop: 14 }}>
            {international[locale].teaser}{' '}
            <Link className="inline-link" href={route(locale, 'international')}>{international[locale].teaserLink}</Link>
          </p>
        ) : null}
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 28 }}>
          {filters.map((filter) => (
            <Link
              className={filter.active ? 'button button-accent' : 'button button-outline'}
              href={filter.href}
              key={filter.href}
              aria-current={filter.active ? 'page' : undefined}
            >
              {filter.label}
            </Link>
          ))}
        </div>
        {properties.length ? (
          <div className="grid-3">
            {properties.map((property) => <PropertyCard key={property.id} property={property} locale={locale} />)}
          </div>
        ) : (
          <div style={{ marginTop: 28 }}>
            <p className="section-intro">{t.empty}</p>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginTop: 18 }}>
              <Link className="button button-accent" href={route(locale, 'search')}>{t.search}</Link>
              <Link className="button button-outline" href={route(locale, 'properties')}>{t.allProperties}</Link>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
