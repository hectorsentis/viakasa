import type { MetadataRoute } from 'next'

import { siteUrl } from '@/src/lib/seo'

// Zonas privadas o sin valor de búsqueda. Se repiten en cada grupo porque un
// rastreador sólo aplica el grupo más específico que le corresponde.
const privatePaths = ['/admin', '/api', '/payload', '/vista-previa']

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: privatePaths
      },
      {
        userAgent: ['GPTBot', 'ChatGPT-User', 'OAI-SearchBot', 'PerplexityBot', 'ClaudeBot', 'Google-Extended'],
        allow: '/',
        disallow: privatePaths
      }
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl
  }
}
