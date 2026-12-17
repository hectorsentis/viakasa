import Link from 'next/link'
import { ArrowRight, Plus } from 'lucide-react'

import { faq, type FaqItem } from '@/src/data/faq'
import { route, type Locale } from '@/src/i18n'
import { faqJsonLd, jsonLdScript } from '@/src/lib/seo'

/** Los enlaces con ancla van en <a>: next/link no emite `hashchange` (ver IntentSection). */
function AnswerLink({ label, href }: NonNullable<FaqItem['link']>) {
  const content = <>{label} <ArrowRight size={17} aria-hidden="true" /></>
  return href.includes('#') ? <a className="text-link" href={href}>{content}</a> : <Link className="text-link" href={href}>{content}</Link>
}

/** Desplegables nativos: el texto está en el HTML y funcionan sin JavaScript. */
export function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="faq-list">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(faqJsonLd(items))} />
      {items.map((item, index) => (
        <details key={item.question} open={index === 0}>
          <summary>
            <h3>{item.question}</h3>
            <Plus size={20} aria-hidden="true" />
          </summary>
          <div className="faq-answer">
            <p>{item.answer}</p>
            {item.link ? <AnswerLink {...item.link} /> : null}
          </div>
        </details>
      ))}
    </div>
  )
}

export function FaqSection({ locale = 'es' }: { locale?: Locale }) {
  const content = faq[locale]
  return (
    <section className="section section-alt" id={content.id}>
      <div className="container split-grid">
        <div className="split-intro">
          <h2 className="section-title">{content.title}</h2>
          <p className="lead">{content.lead}</p>
          <Link className="button button-outline" href={route(locale, 'contact')}>{content.cta}</Link>
        </div>
        <FaqList items={content.items} />
      </div>
    </section>
  )
}
