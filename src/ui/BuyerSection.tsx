import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

import { international } from '@/src/data/international'
import { route, type Locale } from '@/src/i18n'
import { BuyerForm } from '@/src/ui/BuyerForm'

const texts = {
  es: {
    title: '¿Estás buscando casa?',
    lead: 'Cuéntanos qué necesitas y te ayudamos a encontrarla, en compra o en alquiler.',
    listings: 'Ver propiedades publicadas'
  },
  en: {
    title: 'Looking for a home?',
    lead: 'Tell us what you need and we will help you find it, whether you want to buy or rent.',
    listings: 'View listed properties'
  }
} as const

/** Texto y formulario de búsqueda: opción «Busco casa» de la home y página propia. */
export function BuyerPanel({ locale = 'es', headingLevel: Heading = 'h2' }: { locale?: Locale; headingLevel?: 'h1' | 'h2' }) {
  const t = texts[locale]
  const abroad = international[locale]
  return (
    <div className="split-grid">
      <div className="split-intro">
        <Heading className="section-title">{t.title}</Heading>
        <p className="lead">{t.lead}</p>
        <Link className="text-link" href={route(locale, 'properties')}>{t.listings} <ArrowRight size={17} aria-hidden="true" /></Link>
        <p className="split-note">
          {abroad.teaser} <Link href={route(locale, 'international')}>{abroad.teaserLink}</Link>
        </p>
      </div>
      <BuyerForm locale={locale} />
    </div>
  )
}

/** Cabecera de la página «Busco casa». */
export function BuyerSection({ locale = 'es' }: { locale?: Locale }) {
  return (
    <section className="section section-alt">
      <div className="container">
        <BuyerPanel locale={locale} headingLevel="h1" />
      </div>
    </section>
  )
}
