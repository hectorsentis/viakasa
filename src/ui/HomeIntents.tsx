import { Scale } from 'lucide-react'

import { copy, intentHref, type Locale } from '@/src/i18n'
import { BuyerPanel } from '@/src/ui/BuyerSection'
import { IntentSection } from '@/src/ui/IntentSection'
import { SellerForm } from '@/src/ui/SellerForm'

const texts = {
  es: {
    title: '¿Quieres vender tu casa?',
    lead: 'Te decimos cuánto puede valer, gratis y sin compromiso, y nos ocupamos de todo hasta la firma.',
    legal: 'Nuestro despacho de abogados revisa la documentación y el contrato antes de que firmes.',
    closing: '¿Hablamos de tu casa?',
    closingText: 'La que buscas o la que quieres vender. Cuéntanos tu caso y un asesor te contactará en menos de 24 horas.'
  },
  en: {
    title: 'Thinking of selling your home?',
    lead: 'We tell you what it could be worth, free and with no obligation, and handle everything through to signing.',
    legal: 'Our law firm reviews the paperwork and the contract before you sign.',
    closing: 'Shall we talk about your home?',
    closingText: 'The one you are looking for or the one you want to sell. Tell us about it and an adviser will contact you within 24 hours.'
  }
} as const

/** Sección de la home con los dos caminos: comprar o vender. */
export function HomeIntents({ locale = 'es' }: { locale?: Locale }) {
  const t = texts[locale]
  return (
    <IntentSection
      locale={locale}
      buy={<BuyerPanel locale={locale} />}
      sell={
        <div className="split-grid">
          <div className="split-intro">
            <h2 className="section-title">{t.title}</h2>
            <p className="lead">{t.lead}</p>
            <p className="split-note intent-legal"><Scale size={22} strokeWidth={1.5} color="var(--gold-600)" aria-hidden="true" /> {t.legal}</p>
          </div>
          <SellerForm locale={locale} />
        </div>
      }
    />
  )
}

/** Los dos botones de igual peso (portada y cierre). Son <a> para emitir `hashchange`. */
export function IntentButtons({ locale = 'es' }: { locale?: Locale }) {
  const t = copy[locale].intent
  return (
    <div className="hook-actions">
      <a className="button button-accent" href={intentHref(locale, 'buy')}>{t.buy}</a>
      <a className="button button-light" href={intentHref(locale, 'sell')}>{t.sell}</a>
    </div>
  )
}

/** Cierre de la home: devuelve a los formularios en lugar de repetirlos. */
export function HomeClosing({ locale = 'es' }: { locale?: Locale }) {
  const t = texts[locale]
  return (
    <section className="section home-closing">
      <div className="container">
        <h2 className="section-title">{t.closing}</h2>
        <p>{t.closingText}</p>
        <IntentButtons locale={locale} />
      </div>
    </section>
  )
}
