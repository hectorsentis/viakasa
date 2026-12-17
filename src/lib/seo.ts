import type { Metadata } from 'next'

import { PROPERTY_PLACEHOLDER_IMAGE, type OfficeLocation, type PublicGuide, type PublicProperty, type PublicSettings } from '@/src/lib/content'
import { isNoLongerAvailable } from '@/src/lib/format'
import { route, translatePath, type Locale } from '@/src/i18n'

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.viakasa.es').replace(/\/$/, '')

export const defaultSeo = {
  title: 'Viakasa · Asesoría inmobiliaria en Madrid y Tenerife',
  description:
    'Asesoría inmobiliaria integral para comprar, vender y gestionar viviendas en Madrid y Tenerife con respaldo legal y financiero.',
  keywords: [
    'Viakasa',
    'asesoría inmobiliaria',
    'inmobiliaria Madrid',
    'inmobiliaria Tenerife',
    'comprar vivienda Madrid',
    'comprar vivienda Tenerife',
    'vender vivienda',
    'valoración inmobiliaria',
    'asesoría legal inmobiliaria',
    'financiación hipotecaria'
  ]
}

export function absoluteUrl(path = '/') {
  return `${siteUrl}${path.startsWith('/') ? path : `/${path}`}`
}

/** Imagen para compartir en redes (1200×630). */
export const defaultShareImage = { url: '/brand/viakasa-og.jpg', width: 1200, height: 630 }

/** Logotipo con fondo transparente (para datos estructurados). */
const logoUrl = '/brand/viakasa-logo.png'

/**
 * canonical + hreflang de una ruta (en cualquiera de los dos idiomas).
 * La versión española es la x-default. Con `hasEnglish: false` (contenido aún
 * sin traducir) no se declara la alternativa inglesa.
 */
export function alternatesFor(
  path: string,
  locale: Locale = 'es',
  { hasEnglish = true }: { hasEnglish?: boolean } = {}
): NonNullable<Metadata['alternates']> {
  const es = absoluteUrl(translatePath(path, 'es'))
  const en = absoluteUrl(translatePath(path, 'en'))
  return {
    canonical: locale === 'en' ? en : es,
    languages: hasEnglish ? { 'es-ES': es, 'en-GB': en, 'x-default': es } : { 'es-ES': es, 'x-default': es }
  }
}

type ShareImage = { url: string; width?: number; height?: number }

export function pageMetadata({
  title,
  description,
  path = '/',
  image = defaultShareImage,
  type = 'website',
  locale = 'es',
  hasEnglish = true,
  noIndex = false
}: {
  title: string
  description: string
  path?: string
  /** URL o imagen con sus medidas reales; sin medidas no se declaran. */
  image?: string | ShareImage
  type?: 'website' | 'article'
  locale?: Locale
  hasEnglish?: boolean
  noIndex?: boolean
}): Metadata {
  const alternates = alternatesFor(path, locale, { hasEnglish })
  const url = alternates.canonical as string
  const share = typeof image === 'string' ? { url: image } : image
  return {
    title,
    description,
    ...(locale === 'es' ? { keywords: defaultSeo.keywords } : {}),
    alternates,
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      title,
      description,
      url,
      siteName: 'Viakasa',
      locale: locale === 'en' ? 'en_GB' : 'es_ES',
      alternateLocale: locale === 'en' ? ['es_ES'] : hasEnglish ? ['en_GB'] : [],
      type,
      images: [{ ...share, alt: title }]
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [share.url]
    }
  }
}

/** Verificación de Search Console y Bing Webmaster (sólo si hay variables de entorno). */
export function siteVerification(): Metadata['verification'] {
  const google = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
  const bing = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
  if (!google && !bing) return undefined
  return {
    ...(google ? { google } : {}),
    ...(bing ? { other: { 'msvalidate.01': bing } } : {})
  }
}

function postalAddress(office: OfficeLocation) {
  return compact({
    '@type': 'PostalAddress',
    streetAddress: office.streetAddress,
    postalCode: office.postalCode,
    addressLocality: office.locality,
    addressRegion: office.region,
    addressCountry: 'ES'
  })
}

/**
 * Empresa. Con oficinas dadas de alta en Ajustes del sitio se publica cada una
 * como establecimiento (`department`) con su dirección, horario y coordenadas;
 * si no, sólo las ciudades. Nunca se añaden reseñas ni valoraciones.
 */
export function organizationJsonLd(settings: PublicSettings) {
  const offices = (settings.officeLocations || []).filter((office) => office?.name && office?.locality)
  const sameAs = [
    ...(settings.socialLinks || []).map((link) => link?.url),
    ...offices.map((office) => office.googleBusinessUrl)
  ].filter((url): url is string => typeof url === 'string' && /^https?:\/\//.test(url))

  return compact({
    '@context': 'https://schema.org',
    '@type': ['RealEstateAgent', 'LocalBusiness'],
    '@id': absoluteUrl('/#organization'),
    name: settings.siteName,
    alternateName: 'Viakasa Asesoría Inmobiliaria',
    url: siteUrl,
    logo: absoluteUrl(logoUrl),
    image: absoluteUrl(defaultShareImage.url),
    slogan: settings.tagline,
    description: defaultSeo.description,
    telephone: settings.phone,
    email: settings.email,
    areaServed: [
      { '@type': 'City', name: 'Madrid' },
      { '@type': 'AdministrativeArea', name: 'Tenerife' }
    ],
    address: offices.length
      ? offices.map(postalAddress)
      : [
          { '@type': 'PostalAddress', addressLocality: 'Madrid', addressCountry: 'ES' },
          { '@type': 'PostalAddress', addressLocality: 'Santa Cruz de Tenerife', addressCountry: 'ES' }
        ],
    department: offices.map((office, index) =>
      compact({
        '@type': 'RealEstateAgent',
        '@id': absoluteUrl(`/#office-${index + 1}`),
        name: office.name,
        url: siteUrl,
        image: absoluteUrl(defaultShareImage.url),
        telephone: office.telephone || settings.phone,
        email: settings.email,
        address: postalAddress(office),
        geo:
          office.latitude != null && office.longitude != null
            ? { '@type': 'GeoCoordinates', latitude: office.latitude, longitude: office.longitude }
            : undefined,
        openingHours: office.openingHours
          ? office.openingHours.split(';').map((value) => value.trim()).filter(Boolean)
          : undefined,
        hasMap: office.googleBusinessUrl || undefined,
        parentOrganization: { '@id': absoluteUrl('/#organization') }
      })
    ),
    sameAs: Array.from(new Set(sameAs)),
    knowsAbout: [
      'compraventa inmobiliaria',
      'valoración de viviendas',
      'asesoría legal inmobiliaria',
      'financiación hipotecaria',
      'gestión de inmuebles'
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: settings.phone,
      email: settings.email,
      contactType: 'customer service',
      areaServed: 'ES',
      availableLanguage: ['es', 'en']
    }
  })
}

// Sin SearchAction: el listado de propiedades no admite búsqueda por `?q=` y
// declarar un buscador inexistente es marcado inválido.
export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': absoluteUrl('/#website'),
    url: siteUrl,
    name: 'Viakasa',
    inLanguage: ['es-ES', 'en-GB'],
    publisher: { '@id': absoluteUrl('/#organization') }
  }
}

/** Listado de fichas (páginas de listado y de zona). */
export function itemListJsonLd(properties: PublicProperty[], { name, path, locale = 'es' }: { name: string; path: string; locale?: Locale }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': `${absoluteUrl(path)}#list`,
    name,
    url: absoluteUrl(path),
    numberOfItems: properties.length,
    itemListElement: properties.map((property, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      url: absoluteUrl(propertyPath(property.slug, locale)),
      name: property.title
    }))
  }
}

/** Artículo del blog de guías. */
export function articleJsonLd(guide: PublicGuide, locale: Locale = 'es') {
  const url = absoluteUrl(`${route(locale, 'guides')}/${guide.slug}`)
  const cover = toAbsolute(guide.coverImageUrl)
  return compact({
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${url}#article`,
    mainEntityOfPage: url,
    url,
    headline: guide.title,
    description: guide.seo?.description || guide.excerpt,
    inLanguage: locale === 'en' ? 'en-GB' : 'es-ES',
    image: [cover || absoluteUrl(defaultShareImage.url)],
    datePublished: guide.publishedAt || undefined,
    dateModified: guide.updatedAt || guide.publishedAt || undefined,
    author: { '@id': absoluteUrl('/#organization') },
    publisher: { '@id': absoluteUrl('/#organization') }
  })
}

/** Preguntas frecuentes: mismo texto que se ve en la página. */
export function faqJsonLd(items: Array<{ question: string; answer: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer }
    }))
  }
}

/**
 * ¿Debe indexarse esta ficha en este idioma?
 * - No, si está marcada como noindex.
 * - No, si ya está vendida o alquilada: la página sigue visible (con «Vendido»)
 *   para quien llegue por un enlace, pero sale de Google y del sitemap.
 * - En inglés, sólo si tiene título y descripción traducidos (sin traducción
 *   sería un duplicado de la ficha española).
 */
export function isIndexableProperty(property: PublicProperty, locale: Locale = 'es') {
  if (property.seo?.noIndex) return false
  if (isNoLongerAvailable(property.commercialStatus)) return false
  if (locale === 'en' && !property.hasEnglish) return false
  return true
}

/** Imagen para compartir una ficha: su foto principal con medidas reales, o la de marca. */
export function propertyShareImage(property: PublicProperty): ShareImage {
  if (!property.mainImageUrl || property.mainImageUrl === PROPERTY_PLACEHOLDER_IMAGE) return defaultShareImage
  return { url: property.mainImageUrl, width: property.mainImageWidth, height: property.mainImageHeight }
}

/** Recorta un texto a ~160 caracteres por palabra completa para la meta description. */
export function metaDescription(text?: string | null, max = 160) {
  const clean = (text || '').replace(/\s+/g, ' ').trim()
  if (clean.length <= max) return clean
  const cut = clean.slice(0, max - 1)
  return `${cut.slice(0, cut.lastIndexOf(' ') > 80 ? cut.lastIndexOf(' ') : cut.length).replace(/[,.;:]$/, '')}…`
}

/** Ruta pública de una ficha en el idioma indicado. */
export function propertyPath(slug: string, locale: Locale = 'es') {
  return locale === 'en' ? `/en/properties/${slug}` : `/propiedades/${slug}`
}

/** Convierte una URL relativa (p. ej. imágenes locales) en absoluta. */
function toAbsolute(url?: string | null) {
  if (!url) return undefined
  return /^https?:\/\//.test(url) ? url : absoluteUrl(url)
}

/**
 * Tipo de Schema.org del inmueble a partir del texto libre «Tipo de inmueble».
 * Si no se reconoce se usa el genérico `Accommodation`.
 */
export function schemaAccommodationType(propertyType?: string | null) {
  const value = (propertyType || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
  if (/(villa|chalet|casa|house|unifamiliar|adosad|pareado|detached|bungalow|cottage|townhouse|finca)/.test(value)) {
    return 'SingleFamilyResidence'
  }
  if (/(piso|apartamento|apartment|atico|penthouse|duplex|estudio|studio|loft|flat|triplex)/.test(value)) {
    return 'Apartment'
  }
  return 'Accommodation'
}

type ListingLabels = {
  usableArea: string
  reference: string
  energyConsumption: string
  energyEmissions: string
}

const listingLabels: Record<Locale, ListingLabels> = {
  es: {
    usableArea: 'Superficie útil',
    reference: 'Referencia',
    energyConsumption: 'Calificación energética (consumo)',
    energyEmissions: 'Calificación energética (emisiones)'
  },
  en: {
    usableArea: 'Usable floor area',
    reference: 'Reference',
    energyConsumption: 'Energy rating (consumption)',
    energyEmissions: 'Energy rating (emissions)'
  }
}

const squareMetres = (value: number) => ({ '@type': 'QuantitativeValue', value, unitCode: 'MTK', unitText: 'm²' })

/** Elimina claves con valor vacío para no publicar propiedades sin dato. */
function compact<T extends Record<string, unknown>>(object: T): T {
  return Object.fromEntries(
    Object.entries(object).filter(([, value]) => {
      if (value == null || value === '') return false
      if (Array.isArray(value)) return value.length > 0
      return true
    })
  ) as T
}

/**
 * Datos estructurados de una ficha: `RealEstateListing` (el anuncio) cuyo
 * `mainEntity` es el inmueble (`Apartment`, `SingleFamilyResidence` o
 * `Accommodation`). La oferta describe venta o alquiler sin propiedades de
 * comercio electrónico (envío, devoluciones, marca, reseñas).
 */
export function realEstateListingJsonLd(property: PublicProperty, locale: Locale = 'es') {
  const labels = listingLabels[locale]
  const url = absoluteUrl(propertyPath(property.slug, locale))
  // Sólo fotografías reales: el logotipo de relleno de las fichas sin foto no se publica.
  const images = Array.from(
    new Set(
      [property.mainImageUrl, ...(property.galleryUrls || [])]
        .filter((src) => src && src !== PROPERTY_PLACEHOLDER_IMAGE)
        .map(toAbsolute)
        .filter(Boolean) as string[]
    )
  )
  const isRent = property.operation === 'rent'
  const availability = isNoLongerAvailable(property.commercialStatus)
    ? 'https://schema.org/SoldOut'
    : property.commercialStatus === 'reserved'
      ? 'https://schema.org/LimitedAvailability'
      : 'https://schema.org/InStock'

  const address = compact({
    '@type': 'PostalAddress',
    streetAddress: property.address,
    postalCode: property.postalCode,
    addressLocality: property.location,
    addressRegion: property.city && property.city !== 'Otra' ? property.city : undefined,
    addressCountry: 'ES'
  })

  const geo =
    property.latitude != null && property.longitude != null
      ? { '@type': 'GeoCoordinates', latitude: property.latitude, longitude: property.longitude }
      : undefined

  const additionalProperty = [
    property.usableArea
      ? { '@type': 'PropertyValue', name: labels.usableArea, value: property.usableArea, unitCode: 'MTK', unitText: 'm²' }
      : undefined,
    property.energy?.status === 'available' && property.energy.consumptionRating
      ? { '@type': 'PropertyValue', name: labels.energyConsumption, value: property.energy.consumptionRating }
      : undefined,
    property.energy?.status === 'available' && property.energy.emissionsRating
      ? { '@type': 'PropertyValue', name: labels.energyEmissions, value: property.energy.emissionsRating }
      : undefined
  ].filter(Boolean)

  const accommodation = compact({
    '@type': schemaAccommodationType(property.propertyType),
    '@id': `${url}#property`,
    name: property.title,
    description: property.description,
    image: images,
    floorSize: property.area ? squareMetres(property.area) : undefined,
    numberOfBedrooms: property.rooms ?? undefined,
    numberOfBathroomsTotal: property.bathrooms ?? undefined,
    yearBuilt: property.year ?? undefined,
    address,
    geo,
    amenityFeature: (property.features || []).map((feature) => ({
      '@type': 'LocationFeatureSpecification',
      name: feature.label,
      value: true
    })),
    additionalProperty
  })

  const offer = compact({
    '@type': 'Offer',
    url,
    businessFunction: isRent ? 'http://purl.org/goodrelations/v1#LeaseOut' : 'http://purl.org/goodrelations/v1#Sell',
    price: property.price ?? undefined,
    priceCurrency: property.price != null ? 'EUR' : undefined,
    // En alquiler el precio es mensual.
    priceSpecification:
      isRent && property.price != null
        ? {
            '@type': 'UnitPriceSpecification',
            price: property.price,
            priceCurrency: 'EUR',
            unitCode: 'MON',
            unitText: locale === 'en' ? 'per month' : 'al mes'
          }
        : undefined,
    availability,
    offeredBy: { '@id': absoluteUrl('/#organization') }
  })

  return compact({
    '@context': 'https://schema.org',
    '@type': 'RealEstateListing',
    '@id': `${url}#listing`,
    url,
    name: property.title,
    description: property.description,
    inLanguage: locale === 'en' ? 'en-GB' : 'es-ES',
    image: images,
    identifier: property.reference || undefined,
    datePosted: property.publishedAt || undefined,
    dateModified: property.updatedAt || undefined,
    provider: { '@id': absoluteUrl('/#organization') },
    mainEntity: accommodation,
    offers: offer
  })
}

export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path)
    }))
  }
}

export function jsonLdScript(data: unknown) {
  return {
    __html: JSON.stringify(data).replace(/</g, '\\u003c')
  }
}
