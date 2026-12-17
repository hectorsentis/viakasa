'use client'

import Link from 'next/link'
import { startTransition, useActionState, useEffect, useId, useRef, type FormEvent } from 'react'
import { CircleCheck } from 'lucide-react'

import { submitBuyerSearch } from '@/app/(frontend)/actions'
import { buyerOptions, type BuyerOptionGroup } from '@/src/data/buyerSearch'
import { route, type Locale } from '@/src/i18n'

const texts = {
  es: {
    operation: 'Quiero', zone: 'Zona', purpose: '¿Para qué la quieres?', country: 'País de residencia', countryHint: 'Ej.: Reino Unido',
    budget: 'Presupuesto máximo', budgetHint: 'Ej.: 300.000 €', rooms: 'Habitaciones',
    name: 'Nombre', email: 'Email', phone: 'Teléfono', details: 'Detalles', detailsHint: 'Barrio, terraza, plazos…',
    optional: 'opcional', submit: 'Enviar mi búsqueda', pending: 'Enviando búsqueda', privacy: 'Usamos tus datos solo para atender tu solicitud.',
    privacyLink: 'Política de privacidad', done: 'Hemos recibido tu búsqueda'
  },
  en: {
    operation: 'I want to', zone: 'Area', purpose: 'What is it for?', country: 'Country of residence', countryHint: 'E.g. United Kingdom',
    budget: 'Maximum budget', budgetHint: 'E.g. €300,000', rooms: 'Bedrooms',
    name: 'Name', email: 'Email', phone: 'Phone', details: 'Details', detailsHint: 'Neighbourhood, terrace, timing…',
    optional: 'optional', submit: 'Send my search', pending: 'Sending search', privacy: 'We only use your details to handle your request.',
    privacyLink: 'Privacy policy', done: 'We have received your search'
  }
} as const

function Choices({ group, legend, locale, defaultValue }: { group: BuyerOptionGroup; legend: string; locale: Locale; defaultValue?: string }) {
  return (
    <fieldset className="choice-group">
      <legend>{legend}</legend>
      <div className="choice-options">
        {Object.entries(buyerOptions[group]).map(([value, label]) => (
          <label className="choice" key={value}>
            <input type="radio" name={group} value={value} defaultChecked={value === defaultValue} required />
            <span>{label[locale]}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export function BuyerForm({ locale = 'es', variant = 'default' }: { locale?: Locale; variant?: 'default' | 'international' }) {
  const [state, action, pending] = useActionState(submitBuyerSearch, { ok: false, message: '' })
  const id = useId()
  const doneRef = useRef<HTMLDivElement>(null)
  const t = texts[locale]

  // El formulario desaparece al enviarse: el foco pasa a la confirmación.
  useEffect(() => {
    if (state.ok) doneRef.current?.focus()
  }, [state.ok])

  // React vacía los campos tras ejecutar una acción de formulario, también si
  // falla. Enviándola a mano se conserva lo escrito cuando hay un error.
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    startTransition(() => action(data))
  }

  if (state.ok) {
    return (
      <div className="contact-card buyer-done" role="status" tabIndex={-1} ref={doneRef}>
        <CircleCheck size={36} strokeWidth={1.5} color="var(--gold-600)" aria-hidden="true" />
        <h3>{t.done}</h3>
        <p>{state.message}</p>
      </div>
    )
  }

  return (
    <form action={action} onSubmit={onSubmit} className="contact-card buyer-form">
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="variant" value={variant} />
      <input type="text" name="website" tabIndex={-1} autoComplete="off" style={{ position: 'absolute', left: '-9999px' }} aria-hidden="true" />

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
          <label htmlFor={`${id}-budget`}>{t.budget} <small>({t.optional})</small></label>
          <input id={`${id}-budget`} name="budget" placeholder={t.budgetHint} maxLength={80} />
        </div>
        <div className="field">
          <label htmlFor={`${id}-rooms`}>{t.rooms}</label>
          <select id={`${id}-rooms`} name="rooms" defaultValue="any">
            {Object.entries(buyerOptions.rooms).map(([value, label]) => <option key={value} value={value}>{label[locale]}</option>)}
          </select>
        </div>
      </div>

      <div className="field">
        <label htmlFor={`${id}-name`}>{t.name}</label>
        <input id={`${id}-name`} name="name" autoComplete="name" maxLength={120} required />
      </div>
      <div className="field-row">
        <div className="field">
          <label htmlFor={`${id}-email`}>{t.email}</label>
          <input id={`${id}-email`} name="email" type="email" autoComplete="email" maxLength={160} required />
        </div>
        <div className="field">
          <label htmlFor={`${id}-phone`}>{t.phone} <small>({t.optional})</small></label>
          <input id={`${id}-phone`} name="phone" type="tel" autoComplete="tel" maxLength={40} />
        </div>
      </div>
      <div className="field">
        <label htmlFor={`${id}-details`}>{t.details} <small>({t.optional})</small></label>
        <textarea id={`${id}-details`} name="details" placeholder={t.detailsHint} maxLength={2000} rows={3} />
      </div>

      <button className="button button-accent" type="submit" disabled={pending}>{pending ? t.pending : t.submit}</button>
      <p className="form-message" role="alert">{state.message}</p>
      <p className="form-note">{t.privacy} <Link href={route(locale, 'privacy')}>{t.privacyLink}</Link></p>
    </form>
  )
}
