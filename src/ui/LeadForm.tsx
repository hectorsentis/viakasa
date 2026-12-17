'use client'

import Link from 'next/link'
import { startTransition, useActionState, useEffect, useId, useRef, type FormEvent, type ReactNode } from 'react'
import { CircleCheck } from 'lucide-react'

import { leadOptions, type LeadOptionGroup } from '@/src/data/leadOptions'
import { route, type Locale } from '@/src/i18n'

type LeadState = { ok: boolean; message: string }
type LeadAction = (state: LeadState, data: FormData) => Promise<LeadState>

const texts = {
  es: {
    name: 'Nombre', email: 'Email', phone: 'Teléfono', details: 'Detalles', optional: 'opcional',
    privacy: 'Usamos tus datos solo para atender tu solicitud.', privacyLink: 'Política de privacidad'
  },
  en: {
    name: 'Name', email: 'Email', phone: 'Phone', details: 'Details', optional: 'optional',
    privacy: 'We only use your details to handle your request.', privacyLink: 'Privacy policy'
  }
} as const

export function Choices({ group, legend, locale, defaultValue }: { group: LeadOptionGroup; legend: string; locale: Locale; defaultValue?: string }) {
  return (
    <fieldset className="choice-group">
      <legend>{legend}</legend>
      <div className="choice-options">
        {Object.entries(leadOptions[group]).map(([value, label]) => (
          <label className="choice" key={value}>
            <input type="radio" name={group} value={value} defaultChecked={value === defaultValue} required />
            <span>{label[locale]}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export function OptionalMark({ locale }: { locale: Locale }) {
  return <small>({texts[locale].optional})</small>
}

type Props = {
  action: LeadAction
  locale: Locale
  submitLabel: string
  pendingLabel: string
  doneTitle: string
  detailsHint: string
  /** Campos propios de cada formulario; los de contacto son comunes. */
  children: ReactNode
}

/** Base de los formularios de compra y venta: envío, errores, confirmación y datos de contacto. */
export function LeadForm({ action: submit, locale, submitLabel, pendingLabel, doneTitle, detailsHint, children }: Props) {
  const [state, action, pending] = useActionState(submit, { ok: false, message: '' })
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
      <div className="contact-card lead-done" role="status" tabIndex={-1} ref={doneRef}>
        <CircleCheck size={36} strokeWidth={1.5} color="var(--gold-600)" aria-hidden="true" />
        <h3>{doneTitle}</h3>
        <p>{state.message}</p>
      </div>
    )
  }

  return (
    <form action={action} onSubmit={onSubmit} className="contact-card lead-form">
      <input type="hidden" name="locale" value={locale} />
      <input type="text" name="website" tabIndex={-1} autoComplete="off" style={{ position: 'absolute', left: '-9999px' }} aria-hidden="true" />

      {children}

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
          <label htmlFor={`${id}-phone`}>{t.phone} <OptionalMark locale={locale} /></label>
          <input id={`${id}-phone`} name="phone" type="tel" autoComplete="tel" maxLength={40} />
        </div>
      </div>
      <div className="field">
        <label htmlFor={`${id}-details`}>{t.details} <OptionalMark locale={locale} /></label>
        <textarea id={`${id}-details`} name="details" placeholder={detailsHint} maxLength={2000} rows={3} />
      </div>

      <button className="button button-accent" type="submit" disabled={pending}>{pending ? pendingLabel : submitLabel}</button>
      <p className="form-message" role="alert">{state.message}</p>
      <p className="form-note">{t.privacy} <Link href={route(locale, 'privacy')}>{t.privacyLink}</Link></p>
    </form>
  )
}
