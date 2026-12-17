import type { Metadata } from 'next'

import { international } from '@/src/data/international'
import { route, type Locale } from '@/src/i18n'
import { getProperties, getSiteSettings } from '@/src/lib/content'
import { landingProperties } from '@/src/lib/landings'
import { breadcrumbJsonLd, jsonLdScript, pageMetadata } from '@/src/lib/seo'
import { BuyerForm } from '@/src/ui/BuyerForm'
import { FaqList } from '@/src/ui/FaqSection'
import { PropertyCard } from '@/src/ui/PropertyCard'
import { TenerifeHook } from '@/src/ui/TenerifeHook'

const formAnchor: Record<Locale, string> = { es: 'mi-compra', en: 'my-purchase' }

export function internationalMetadata(locale: Locale): Metadata {
  const t = international[locale]
  return pageMetadata({ title: t.metaTitle, description: t.metaDescription, path: route(locale, 'international'), locale })
}

export async function InternationalPage({ locale }: { locale: Locale }) {
  const t = international[locale]
  const [settings, allProperties] = await Promise.all([getSiteSettings(locale), getProperties({ locale })])
  const properties = landingProperties(allProperties, 'tenerife', 'sale').slice(0, 6)
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(
          breadcrumbJsonLd([
            { name: locale === 'en' ? 'Home' : 'Inicio', path: route(locale, 'home') },
            { name: t.breadcrumb, path: route(locale, 'international') }
          ])
        )}
      />
      <TenerifeHook phone={settings.phone} locale={locale} formHref={`#${formAnchor[locale]}`} />

      <section className="section">
        <div className="container">
          <h2 className="section-title">{t.stepsTitle}</h2>
          <ol className="steps">
            {t.steps.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section-alt" id={formAnchor[locale]}>
        <div className="container split-grid">
          <div className="split-intro">
            <h2 className="section-title">{t.formTitle}</h2>
            <p className="lead">{t.formText}</p>
          </div>
          <BuyerForm locale={locale} variant="international" />
        </div>
      </section>

      <section className="section">
        <div className="container split-grid">
          <div className="split-intro">
            <h2 className="section-title">{t.faqTitle}</h2>
            <p className="lead">{t.faqLead}</p>
          </div>
          <FaqList items={t.faq} />
        </div>
      </section>

      {properties.length ? (
        <section className="section section-alt">
          <div className="container">
            <h2 className="section-title">{t.homesTitle}</h2>
            <div className="grid-3">
              {properties.map((property) => <PropertyCard key={property.id} property={property} locale={locale} />)}
            </div>
          </div>
        </section>
      ) : null}
    </>
  )
}
