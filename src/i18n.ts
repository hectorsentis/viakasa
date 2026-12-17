export type Locale = 'es' | 'en'

export const copy = {
  es: {
    nav: { properties: 'Propiedades', services: 'Servicios', about: 'Nosotros', contact: 'Contacto', guides: 'Guías', search: 'Busco casa' },
    intent: { buy: 'Busco casa', sell: 'Quiero vender mi casa', label: '¿Qué necesitas?' },
    menu: { open: 'Abrir menú', close: 'Cerrar menú', label: 'Menú principal' },
    footer: { company: 'Empresa', legal: 'Legal', legalNotice: 'Aviso legal', privacy: 'Privacidad', cookies: 'Cookies', cookiePreferences: 'Preferencias de cookies', faq: 'Preguntas frecuentes', international: 'Comprar en Tenerife desde el extranjero', contact: 'Contacto', rights: 'Todos los derechos reservados.' },
    language: 'Idioma'
  },
  en: {
    nav: { properties: 'Properties', services: 'Services', about: 'About us', contact: 'Contact', guides: 'Guides', search: 'Find a home' },
    intent: { buy: 'Find a home', sell: 'Sell my home', label: 'What do you need?' },
    menu: { open: 'Open menu', close: 'Close menu', label: 'Main menu' },
    footer: { company: 'Company', legal: 'Legal', legalNotice: 'Legal notice', privacy: 'Privacy', cookies: 'Cookies', cookiePreferences: 'Cookie preferences', faq: 'FAQ', international: 'Buying in Tenerife from abroad', contact: 'Contact', rights: 'All rights reserved.' },
    language: 'Language'
  }
} as const

const routeMap: Record<Locale, Record<string, string>> = {
  es: { home: '/', properties: '/propiedades', services: '/servicios', about: '/nosotros', contact: '/contacto', legal: '/aviso-legal', privacy: '/privacidad', cookies: '/cookies', guides: '/guias', homes: '/inmuebles', search: '/busco-casa', international: '/comprar-en-tenerife' },
  en: { home: '/en', properties: '/en/properties', services: '/en/services', about: '/en/about', contact: '/en/contact', legal: '/en/legal-notice', privacy: '/en/privacy', cookies: '/en/cookies', guides: '/en/guides', homes: '/en/homes', search: '/en/find-a-home', international: '/en/buying-in-tenerife' }
}

export function route(locale: Locale, key: keyof (typeof routeMap)['es']) {
  return routeMap[locale][key]
}

// ── Selector comprar / vender de la home ────────────────────────────────

export type Intent = 'buy' | 'sell'

export const intentAnchors: Record<Locale, Record<Intent, string>> = {
  es: { buy: 'busco-casa', sell: 'vender-casa' },
  en: { buy: 'find-a-home', sell: 'sell-my-home' }
}

/** Abre la home con esa opción activada. Usar con <a>, no con next/link (ver IntentSection). */
export function intentHref(locale: Locale, intent: Intent) {
  return `${route(locale, 'home')}#${intentAnchors[locale][intent]}`
}

// ── Páginas de zona (landing pages por ciudad y operación) ──────────────

/** Ciudades con página propia: slug de URL → valor del campo «Ciudad». */
export const landingCities = { madrid: 'Madrid', tenerife: 'Tenerife' } as const
export type LandingCity = keyof typeof landingCities

/** Segmento de URL de cada operación en cada idioma. */
export const operationSegments: Record<Locale, Record<'sale' | 'rent', string>> = {
  es: { sale: 'venta', rent: 'alquiler' },
  en: { sale: 'for-sale', rent: 'to-rent' }
}

export function cityToSlug(city?: string | null): LandingCity | null {
  const entry = Object.entries(landingCities).find(([, value]) => value === city)
  return entry ? (entry[0] as LandingCity) : null
}

export function segmentToOperation(segment: string, locale: Locale): 'sale' | 'rent' | null {
  const entry = Object.entries(operationSegments[locale]).find(([, value]) => value === segment)
  return entry ? (entry[0] as 'sale' | 'rent') : null
}

export function landingPath(locale: Locale, city: LandingCity, operation?: 'sale' | 'rent' | null) {
  const base = `${route(locale, 'homes')}/${city}`
  return operation ? `${base}/${operationSegments[locale][operation]}` : base
}

export function translatePath(pathname: string, target: Locale) {
  const propertyMatch = pathname.match(/^\/(?:en\/properties|propiedades)\/([^/]+)$/)
  if (propertyMatch) return `${route(target, 'properties')}/${propertyMatch[1]}`

  const guideMatch = pathname.match(/^\/(?:en\/guides|guias)\/([^/]+)$/)
  if (guideMatch) return `${route(target, 'guides')}/${guideMatch[1]}`

  const landingMatch = pathname.match(/^\/(en\/homes|inmuebles)\/([^/]+)(?:\/([^/]+))?$/)
  if (landingMatch && landingMatch[2] in landingCities) {
    const source: Locale = landingMatch[1] === 'inmuebles' ? 'es' : 'en'
    const operation = landingMatch[3] ? segmentToOperation(landingMatch[3], source) : null
    return landingPath(target, landingMatch[2] as LandingCity, operation)
  }

  for (const key of Object.keys(routeMap.es) as Array<keyof (typeof routeMap)['es']>) {
    if (pathname === routeMap.es[key] || pathname === routeMap.en[key]) return routeMap[target][key]
  }
  return route(target, 'home')
}

export function localized<T extends Record<string, unknown>>(doc: T, locale: Locale): T {
  if (locale === 'es') return doc
  const result = { ...doc }
  for (const key of Object.keys(doc)) {
    if (!key.endsWith('En')) continue
    const base = key.slice(0, -2)
    const value = doc[key]
    if (value != null && value !== '') (result as Record<string, unknown>)[base] = value
  }
  return result
}
