'use client'

import { useId } from 'react'

import { submitBuyerSearch } from '@/app/(frontend)/actions'
import { leadOptions } from '@/src/data/leadOptions'
import type { Locale } from '@/src/i18n'
import { Choices, LeadForm, OptionalMark } from '@/src/ui/LeadForm'

const texts = {
  es: {
    operation: 'Quiero', zone: 'Zona', purpose: '¿Para qué la quieres?', country: 'País de residencia', countryHint: 'Ej.: Reino Unido',
    budget: 'Presupuesto máximo', budgetHint: 'Ej.: 300.000 €', rooms: 'Habitaciones', detailsHint: 'Barrio, terraza, plazos…',
    submit: 'Enviar mi búsqueda', pending: 'Enviando búsqueda', done: 'Hemos recibido tu búsqueda'
  },
  en: {
    operation: 'I want to', zone: 'Area', purpose: 'What is it for?', country: 'Country of residence', countryHint: 'E.g. United Kingdom',
    budget: 'Maximum budget', budgetHint: 'E.g. €300,000', rooms: 'Bedrooms', detailsHint: 'Neighbourhood, terrace, timing…',
    submit: 'Send my search', pending: 'Sending search', done: 'We have received your search'
  }
} as const

export function BuyerForm({ locale = 'es', variant = 'default' }: { locale?: Locale; variant?: 'default' | 'international' }) {
  const id = useId()
  const t = texts[locale]
  return (
    <LeadForm action={submitBuyerSearch} locale={locale} submitLabel={t.submit} pendingLabel={t.pending} doneTitle={t.done} detailsHint={t.detailsHint}>
      <input type="hidden" name="variant" value={variant} />
      {variant === 'international' ? (
        <>
          <Choices group="purpose" legend={t.purpose} locale={locale} defaultValue="move" />
          <div className="field">
            <label htmlFor={`${id}-country`}>{t.country}</label>
            <input id={`${id}-country`} name="country" autoComplete="country-name" placeholder={t.countryHint} maxLength={80} required />
          </div>
        </>
      ) : (
        <>
          <Choices group="operation" legend={t.operation} locale={locale} defaultValue="buy" />
          <Choices group="zone" legend={t.zone} locale={locale} />
        </>
      )}
      <div className="field-row">
        <div className="field">
          <label htmlFor={`${id}-budget`}>{t.budget} <OptionalMark locale={locale} /></label>
          <input id={`${id}-budget`} name="budget" placeholder={t.budgetHint} maxLength={80} />
        </div>
        <div className="field">
          <label htmlFor={`${id}-rooms`}>{t.rooms}</label>
          <select id={`${id}-rooms`} name="rooms" defaultValue="any">
            {Object.entries(leadOptions.rooms).map(([value, label]) => <option key={value} value={value}>{label[locale]}</option>)}
          </select>
        </div>
      </div>
    </LeadForm>
  )
}
