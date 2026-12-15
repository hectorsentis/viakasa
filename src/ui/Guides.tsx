import Image from 'next/image'
import Link from 'next/link'
import { RichText } from '@payloadcms/richtext-lexical/react'

import { route, type Locale } from '@/src/i18n'
import type { PublicGuide } from '@/src/lib/content'
import { articleJsonLd, breadcrumbJsonLd, jsonLdScript } from '@/src/lib/seo'

const labels = {
  es: {
    home: 'Inicio',
    guides: 'Guías',
    heading: 'Guías para comprar, vender y alquilar',
    intro: 'Explicamos con claridad los pasos, documentos y costes de cada operación inmobiliaria en Madrid y Tenerife.',
    empty: 'Muy pronto publicaremos aquí nuestras primeras guías.',
    read: 'Leer guía',
    published: 'Publicado el'
  },
  en: {
    home: 'Home',
    guides: 'Guides',
    heading: 'Guides to buying, selling and renting',
    intro: 'Clear explanations of the steps, paperwork and costs involved in property transactions in Madrid and Tenerife.',
    empty: 'Our first guides will be published here soon.',
    read: 'Read guide',
    published: 'Published on'
  }
} as const

function formatDate(value: string | null | undefined, locale: Locale) {
  if (!value) return null
  return new Intl.DateTimeFormat(locale === 'en' ? 'en-GB' : 'es-ES', { dateStyle: 'long' }).format(new Date(value))
}

export function GuideIndex({ guides, locale }: { guides: PublicGuide[]; locale: Locale }) {
  const t = labels[locale]
  const base = route(locale, 'guides')
  return (
    <section className="section section-alt">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(breadcrumbJsonLd([{ name: t.home, path: route(locale, 'home') }, { name: t.guides, path: base }]))}
      />
      <div className="container">
        <span className="eyebrow">{t.guides}</span>
        <h1 className="section-title">{t.heading}</h1>
        <p className="section-intro">{t.intro}</p>
        {guides.length ? (
          <div className="grid-3">
            {guides.map((guide) => (
              <Link className="property-card" href={`${base}/${guide.slug}`} key={guide.id}>
                {guide.coverImageUrl ? (
                  <div className="property-image">
                    <Image src={guide.coverImageUrl} alt={guide.coverImageAlt || guide.title} width={820} height={560} />
                  </div>
                ) : null}
                <div className="property-body">
                  {guide.publishedAt ? <div className="property-location">{formatDate(guide.publishedAt, locale)}</div> : null}
                  <h2 style={{ fontSize: '1.2rem' }}>{guide.title}</h2>
                  <p>{guide.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p className="section-intro" style={{ marginTop: 28 }}>{t.empty}</p>
        )}
      </div>
    </section>
  )
}

export function GuideArticle({ guide, locale }: { guide: PublicGuide; locale: Locale }) {
  const t = labels[locale]
  const base = route(locale, 'guides')
  const path = `${base}/${guide.slug}`
  return (
    <section className="section">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(articleJsonLd(guide, locale))} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(
          breadcrumbJsonLd([
            { name: t.home, path: route(locale, 'home') },
            { name: t.guides, path: base },
            { name: guide.title, path }
          ])
        )}
      />
      <article className="legal-card">
        <span className="eyebrow">{t.guides}</span>
        <h1>{guide.title}</h1>
        {guide.publishedAt ? (
          <p className="property-location">
            {t.published} <time dateTime={guide.publishedAt}>{formatDate(guide.publishedAt, locale)}</time>
          </p>
        ) : null}
        {guide.coverImageUrl ? (
          <Image
            src={guide.coverImageUrl}
            alt={guide.coverImageAlt || guide.title}
            width={1200}
            height={675}
            priority
            style={{ width: '100%', height: 'auto', borderRadius: 10, margin: '18px 0' }}
          />
        ) : null}
        {guide.content ? <RichText data={guide.content} /> : <p>{guide.excerpt}</p>}
      </article>
    </section>
  )
}
