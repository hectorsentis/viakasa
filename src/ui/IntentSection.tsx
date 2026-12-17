'use client'

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'

import { copy, intentAnchors, type Intent, type Locale } from '@/src/i18n'

const intents: Intent[] = ['buy', 'sell']

/**
 * Selector «Busco casa / Quiero vender mi casa». Los dos paneles siguen
 * montados para conservar lo escrito; el inactivo queda oculto e `inert`.
 * La opción activa sigue el ancla de la URL, así que cualquier enlace puede
 * abrir una u otra. Esos enlaces deben ser <a>: next/link no emite `hashchange`.
 */
export function IntentSection({ locale = 'es', buy, sell }: { locale?: Locale; buy: ReactNode; sell: ReactNode }) {
  const [active, setActive] = useState<Intent>('buy')
  const tabs = useRef<Partial<Record<Intent, HTMLButtonElement | null>>>({})
  const anchors = intentAnchors[locale]
  const t = copy[locale].intent
  const panels: Record<Intent, ReactNode> = { buy, sell }

  useEffect(() => {
    const sync = () => {
      const match = intents.find((intent) => window.location.hash === `#${intentAnchors[locale][intent]}`)
      if (match) setActive(match)
    }
    const frame = window.requestAnimationFrame(sync)
    window.addEventListener('hashchange', sync)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('hashchange', sync)
    }
  }, [locale])

  const select = (intent: Intent) => {
    setActive(intent)
    // Mantiene la URL al día para que el enlace contrario vuelva a emitir `hashchange`.
    window.history.replaceState(window.history.state, '', `#${anchors[intent]}`)
  }

  const onKeyDown = (event: KeyboardEvent) => {
    const next: Intent | undefined = ({ ArrowRight: 'sell', End: 'sell', ArrowLeft: 'buy', Home: 'buy' } as Record<string, Intent>)[event.key]
    if (!next) return
    event.preventDefault()
    select(next)
    tabs.current[next]?.focus()
  }

  return (
    <section className="section section-alt intent-section" data-active={active}>
      {intents.map((intent) => <span className="intent-anchor" id={anchors[intent]} key={intent} />)}
      <div className="container">
        <div className="intent-tabs" role="tablist" aria-label={t.label} onKeyDown={onKeyDown}>
          {intents.map((intent) => (
            <button
              key={intent}
              type="button"
              role="tab"
              id={`intent-tab-${intent}`}
              aria-controls={`intent-panel-${intent}`}
              aria-selected={active === intent}
              tabIndex={active === intent ? 0 : -1}
              ref={(element) => { tabs.current[intent] = element }}
              onClick={() => select(intent)}
            >
              {t[intent]}
            </button>
          ))}
        </div>
        <div className="intent-panels">
          {intents.map((intent) => (
            <div
              key={intent}
              className={`intent-panel intent-panel-${intent}`}
              role="tabpanel"
              id={`intent-panel-${intent}`}
              aria-labelledby={`intent-tab-${intent}`}
              inert={active !== intent}
            >
              {panels[intent]}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
