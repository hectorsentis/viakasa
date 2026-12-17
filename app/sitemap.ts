import type { MetadataRoute } from 'next'

import { getGuides, getProperties, type PublicProperty } from '@/src/lib/content'
import { allLandings, landingPath, landingProperties } from '@/src/lib/landings'
import { absoluteUrl, alternatesFor, isIndexableProperty, propertyPath } from '@/src/lib/seo'

type Entry = MetadataRoute.Sitemap[number]

/** Fecha de la última modificación de un conjunto de fichas (o nada si no hay). */
function latestUpdate(properties: PublicProperty[]) {
  const times = properties.map((property) => (property.updatedAt ? Date.parse(property.updatedAt) : NaN)).filter(Number.isFinite)
  return times.length ? new Date(Math.max(...times)) : undefined
}

function entry(path: string, { hasEnglish = true, ...rest }: Omit<Entry, 'url'> & { hasEnglish?: boolean } = {}): Entry {
  const languages = alternatesFor(path, 'es', { hasEnglish }).languages as Record<string, string>
  return { url: absoluteUrl(path), alternates: { languages }, ...rest }
}

/** Ambas versiones (es y en) de una ruta con su hreflang. */
function bilingual(esPath: string, enPath: string, options: Omit<Entry, 'url'> = {}): Entry[] {
  return [entry(esPath, options), entry(enPath, options)]
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [properties, guidesEs] = await Promise.all([getProperties(), getGuides('es')])
  const propertiesUpdated = latestUpdate(properties)

  // Páginas institucionales: sin lastModified (no tienen una fecha de cambio fiable).
  const staticRoutes: Entry[] = [
    ...bilingual('/', '/en', { changeFrequency: 'weekly', priority: 1, lastModified: propertiesUpdated }),
    ...bilingual('/propiedades', '/en/properties', { changeFrequency: 'daily', priority: 0.9, lastModified: propertiesUpdated }),
    ...bilingual('/busco-casa', '/en/find-a-home', { changeFrequency: 'monthly', priority: 0.8 }),
    ...bilingual('/comprar-en-tenerife', '/en/buying-in-tenerife', { changeFrequency: 'monthly', priority: 0.8 }),
    ...bilingual('/servicios', '/en/services', { changeFrequency: 'monthly', priority: 0.8 }),
    ...bilingual('/nosotros', '/en/about', { changeFrequency: 'monthly', priority: 0.7 }),
    ...bilingual('/contacto', '/en/contact', { changeFrequency: 'monthly', priority: 0.8 }),
    ...bilingual('/guias', '/en/guides', { changeFrequency: 'weekly', priority: 0.6 }),
    ...bilingual('/aviso-legal', '/en/legal-notice', { changeFrequency: 'yearly', priority: 0.2 }),
    ...bilingual('/privacidad', '/en/privacy', { changeFrequency: 'yearly', priority: 0.2 }),
    ...bilingual('/cookies', '/en/cookies', { changeFrequency: 'yearly', priority: 0.2 })
  ]

  // Páginas de zona: sólo las que tienen fichas vigentes (las vacías llevan noindex).
  const landingRoutes: Entry[] = allLandings().flatMap(({ city, operation }) => {
    const items = landingProperties(properties, city, operation)
    if (!items.length) return []
    return bilingual(landingPath('es', city, operation), landingPath('en', city, operation), {
      changeFrequency: 'daily',
      priority: operation ? 0.8 : 0.85,
      lastModified: latestUpdate(items)
    })
  })

  // Fichas: publicadas (getProperties ya filtra), sin noindex y no vendidas/alquiladas.
  // La versión inglesa sólo si está traducida.
  const propertyRoutes: Entry[] = properties
    .filter((property) => isIndexableProperty(property, 'es'))
    .flatMap((property) => {
      const hasEnglish = isIndexableProperty(property, 'en')
      const options = {
        hasEnglish,
        changeFrequency: 'weekly' as const,
        priority: property.featured ? 0.85 : 0.75,
        lastModified: property.updatedAt ? new Date(property.updatedAt) : undefined
      }
      const routes = [entry(propertyPath(property.slug, 'es'), options)]
      if (hasEnglish) routes.push(entry(propertyPath(property.slug, 'en'), options))
      return routes
    })

  const guideRoutes: Entry[] = guidesEs
    .filter((guide) => !guide.seo?.noIndex)
    .flatMap((guide) => {
      const options = {
        hasEnglish: guide.hasEnglish,
        changeFrequency: 'monthly' as const,
        priority: 0.6,
        lastModified: guide.updatedAt ? new Date(guide.updatedAt) : undefined
      }
      const routes = [entry(`/guias/${guide.slug}`, options)]
      if (guide.hasEnglish) routes.push(entry(`/en/guides/${guide.slug}`, options))
      return routes
    })

  return [...staticRoutes, ...landingRoutes, ...propertyRoutes, ...guideRoutes]
}
