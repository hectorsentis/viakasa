'use client'

import { useId } from 'react'

import { submitSellerRequest } from '@/app/(frontend)/actions'
import { leadOptions } from '@/src/data/leadOptions'
import type { Locale } from '@/src/i18n'
import { Choices, LeadForm, OptionalMark } from '@/src/ui/LeadForm'

const texts = {
  es: {
    type: 'Quiero vender', zone: 'Zona', address: 'Dirección o barrio', area: 'Superficie en m²', areaHint: 'Ej.: 90', timing: '¿Cuándo quieres vender?',
    detailsHint: 'Estado, reformas, garaje…', submit: 'Pedir valoración gratuita', pending: 'Enviando solicitud', done: 'Hemos recibido tu solicitud'
  },
  en: {
    type: 'I want to sell', zone: 'Area', address: 'Address or area', area: 'Size in m²', areaHint: 'E.g. 90', timing: 'When do you want to sell?',
    detailsHint: 'Condition, renovations, garage…', submit: 'Request a free valuation', pending: 'Sending request', done: 'We have received your request'
  }
} as const

export function SellerForm({ locale = 'es' }: { locale?: Locale }) {
  const id = useId()
  const t = texts[locale]
  return (
    <LeadForm action={submitSellerRequest} locale={locale} submitLabel={t.submit} pendingLabel={t.pending} doneTitle={t.done} detailsHint={t.detailsHint}>
      <Choices group="homeType" legend={t.type} locale={locale} />
      <Choices group="zone" legend={t.zone} locale={locale} />
      <div className="field-row">
        <div className="field">
          <label htmlFor={`${id}-address`}>{t.address} <OptionalMark locale={locale} /></label>
          <input id={`${id}-address`} name="address" autoComplete="street-address" maxLength={160} />
        </div>
        <div className="field">
          <label htmlFor={`${id}-area`}>{t.area} <OptionalMark locale={locale} /></label>
          <input id={`${id}-area`} name="area" inputMode="numeric" placeholder={t.areaHint} maxLength={20} />
        </div>
      </div>
      <div className="field">
        <label htmlFor={`${id}-timing`}>{t.timing}</label>
        <select id={`${id}-timing`} name="timing" defaultValue="soon">
          {Object.entries(leadOptions.timing).map(([value, label]) => <option key={value} value={value}>{label[locale]}</option>)}
        </select>
      </div>
    </LeadForm>
  )
}
