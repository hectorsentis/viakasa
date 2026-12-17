import { copy, route, type Locale } from '@/src/i18n'
import { getProperties } from '@/src/lib/content'
import { breadcrumbJsonLd, jsonLdScript } from '@/src/lib/seo'
import { BuyerSection } from '@/src/ui/BuyerSection'
import { PropertyCard } from '@/src/ui/PropertyCard'

/** Página «Busco casa»: el formulario de búsqueda y, si las hay, las destacadas. */
export async function SearchPage({ locale }: { locale: Locale }) {
  const properties = await getProperties({ featuredOnly: true, locale })
  const en = locale === 'en'
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(
          breadcrumbJsonLd([
            { name: en ? 'Home' : 'Inicio', path: route(locale, 'home') },
            { name: copy[locale].nav.search, path: route(locale, 'search') }
          ])
        )}
      />
      <BuyerSection locale={locale} headingLevel="h1" />
      {properties.length ? (
        <section className="section">
          <div className="container">
            <h2 className="section-title">{en ? 'Featured properties' : 'Propiedades destacadas'}</h2>
            <div className="grid-3">
              {properties.map((property) => <PropertyCard key={property.id} property={property} locale={locale} />)}
            </div>
          </div>
        </section>
      ) : null}
    </>
  )
}
