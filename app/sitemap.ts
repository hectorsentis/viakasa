import type { MetadataRoute } from 'next'

import { getProperties } from '@/src/lib/content'
import { absoluteUrl, alternatesFor, propertyPath } from '@/src/lib/seo'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date()
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: absoluteUrl('/'), lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: absoluteUrl('/propiedades'), lastModified: now, changeFrequency: 'daily', priority: 0.9 },
    { url: absoluteUrl('/servicios'), lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: absoluteUrl('/nosotros'), lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: absoluteUrl('/contacto'), lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: absoluteUrl('/aviso-legal'), lastModified: now, changeFrequency: 'yearly', priority: 0.2 },
    { url: absoluteUrl('/privacidad'), lastModified: now, changeFrequency: 'yearly', priority: 0.2 },
    { url: absoluteUrl('/cookies'), lastModified: now, changeFrequency: 'yearly', priority: 0.2 },
    { url: absoluteUrl('/en'), lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: absoluteUrl('/en/properties'), lastModified: now, changeFrequency: 'daily', priority: 0.9 },
    { url: absoluteUrl('/en/services'), lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: absoluteUrl('/en/about'), lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: absoluteUrl('/en/contact'), lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: absoluteUrl('/en/legal-notice'), lastModified: now, changeFrequency: 'yearly', priority: 0.2 },
    { url: absoluteUrl('/en/privacy'), lastModified: now, changeFrequency: 'yearly', priority: 0.2 },
    { url: absoluteUrl('/en/cookies'), lastModified: now, changeFrequency: 'yearly', priority: 0.2 }
  ]

  // Sólo propiedades publicadas (getProperties ya filtra borradores, despublicadas
  // y archivadas); se excluyen además las marcadas como noindex.
  const properties = (await getProperties()).filter((property) => !property.seo?.noIndex)
  const propertyRoutes: MetadataRoute.Sitemap = properties.flatMap((property) =>
    (['es', 'en'] as const).map((locale) => ({
      url: absoluteUrl(propertyPath(property.slug, locale)),
      lastModified: property.updatedAt ? new Date(property.updatedAt) : now,
      changeFrequency: 'weekly' as const,
      priority: property.featured ? 0.85 : 0.75
    }))
  )

  // hreflang en el sitemap: cada URL declara su versión española, inglesa y x-default.
  return [...staticRoutes, ...propertyRoutes].map((entry) => {
    const languages = alternatesFor(new URL(entry.url).pathname).languages as Record<string, string>
    return { ...entry, alternates: { languages } }
  })
}
