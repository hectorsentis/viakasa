'use client'

import Script from 'next/script'
import { useEffect, useState } from 'react'

import type { Locale } from '@/src/i18n'

/**
 * Google Analytics 4 con Consent Mode v2.
 *
 * Sólo se activa si existe NEXT_PUBLIC_GA_MEASUREMENT_ID. Por defecto todo el
 * almacenamiento está denegado: GA no guarda cookies hasta que el visitante
 * acepta en el aviso. La elección se recuerda en localStorage y puede cambiarse
 * desde el enlace «Preferencias de cookies» del pie.
 */
const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID
const STORAGE_KEY = 'viakasa-cookie-consent'
export const OPEN_CONSENT_EVENT = 'viakasa:open-cookie-consent'

type Choice = 'granted' | 'denied'

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

const texts = {
  es: {
    message: 'Usamos cookies analíticas para entender cómo se usa la web y mejorarla. Sólo se activan si las aceptas.',
    accept: 'Aceptar',
    reject: 'Rechazar',
    more: 'Más información',
    policy: '/cookies'
  },
  en: {
    message: 'We use analytics cookies to understand how the website is used and improve it. They are only enabled if you accept them.',
    accept: 'Accept',
    reject: 'Reject',
    more: 'Learn more',
    policy: '/en/cookies'
  }
} as const

function readChoice(): Choice | null {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY)
    return value === 'granted' || value === 'denied' ? value : null
  } catch {
    return null
  }
}

function applyChoice(choice: Choice) {
  window.gtag?.('consent', 'update', { analytics_storage: choice })
}

export function Analytics({ locale = 'es' }: { locale?: Locale }) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!GA_ID) return
    const reopen = () => setOpen(true)
    const stored = readChoice()
    // El aviso se muestra tras la hidratación (localStorage no existe en el servidor).
    const timer = stored ? undefined : window.setTimeout(reopen, 0)
    if (stored) applyChoice(stored)
    window.addEventListener(OPEN_CONSENT_EVENT, reopen)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener(OPEN_CONSENT_EVENT, reopen)
    }
  }, [])

  if (!GA_ID) return null

  const t = texts[locale]
  const decide = (choice: Choice) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, choice)
    } catch {
      // Sin almacenamiento: la elección vale sólo para esta visita.
    }
    applyChoice(choice)
    setOpen(false)
  }

  return (
    <>
      <Script id="ga-consent-default" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});
gtag('js',new Date());gtag('config','${GA_ID}');`}
      </Script>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      {open ? (
        <div
          role="dialog"
          aria-live="polite"
          aria-label={locale === 'en' ? 'Cookie consent' : 'Consentimiento de cookies'}
          style={{
            position: 'fixed', insetInline: 16, bottom: 16, zIndex: 60, maxWidth: 560, marginInline: 'auto',
            background: 'var(--navy-900)', color: '#fff', border: '1px solid var(--gold-600)', borderRadius: 12,
            padding: '16px 18px', boxShadow: '0 12px 32px rgba(0,0,0,0.25)'
          }}
        >
          <p style={{ margin: 0, lineHeight: 1.5 }}>
            {t.message}{' '}
            <a href={t.policy} style={{ color: 'var(--gold-400)' }}>{t.more}</a>
          </p>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 12 }}>
            <button type="button" className="button button-accent" onClick={() => decide('granted')}>{t.accept}</button>
            <button
              type="button"
              className="button button-outline"
              style={{ color: '#fff', borderColor: 'rgba(255,255,255,0.5)' }}
              onClick={() => decide('denied')}
            >
              {t.reject}
            </button>
          </div>
        </div>
      ) : null}
    </>
  )
}

/** Enlace del pie para volver a abrir el aviso (sólo si la analítica está activa). */
export function CookiePreferencesLink({ label }: { label: string }) {
  if (!GA_ID) return null
  return (
    <li>
      <button
        type="button"
        onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))}
        style={{ background: 'none', border: 0, color: 'inherit', font: 'inherit', padding: 0, cursor: 'pointer' }}
      >
        {label}
      </button>
    </li>
  )
}
