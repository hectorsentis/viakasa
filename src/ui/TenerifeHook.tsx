import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

import { international } from '@/src/data/international'
import { route, type Locale } from '@/src/i18n'
import { whatsappUrl } from '@/src/lib/format'
import { WhatsAppIcon } from '@/src/ui/WhatsAppButton'

type Props = {
  phone?: string | null
  locale?: Locale
  /** Ancla del formulario: se usa como portada de la página internacional. */
  formHref?: string
}

/** Franja para compradores internacionales (foto de Los Gigantes, CC0, Wikimedia Commons). */
export function TenerifeHook({ phone, locale = 'es', formHref }: Props) {
  const t = international[locale]
  const Heading = formHref ? 'h1' : 'h2'
  const whatsapp = whatsappUrl(phone, t.whatsappMessage)
  return (
    <section className="tenerife-hook">
      <Image
        className="tenerife-hook-image"
        src="/assets/tenerife-los-gigantes.webp"
        alt={t.imageAlt}
        width={2000}
        height={1200}
        sizes="100vw"
        priority={Boolean(formHref)}
      />
      <div className="container tenerife-hook-content">
        <Heading>{t.title}</Heading>
        <p>{t.text}</p>
        <div className="hook-actions">
          <Link className="button button-accent" href={formHref || route(locale, 'international')}>
            {t.primaryCta} <ArrowRight size={17} aria-hidden="true" />
          </Link>
          {whatsapp ? (
            <a className="button button-on-dark" href={whatsapp} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={18} /> {t.whatsappCta}
            </a>
          ) : null}
        </div>
      </div>
    </section>
  )
}
