import { getGuides, getProperties, getServices, getSiteSettings } from '@/src/lib/content'
import { allLandings, landingCopy, landingPath } from '@/src/lib/landings'
import { absoluteUrl, defaultSeo } from '@/src/lib/seo'

export async function GET() {
  const [settings, services, properties, guides] = await Promise.all([getSiteSettings(), getServices(), getProperties(), getGuides('es')])
  const body = [
    '# Viakasa',
    '',
    '> Asesoría inmobiliaria integral en Madrid y Tenerife.',
    '',
    `Sitio oficial: ${absoluteUrl('/')}`,
    `Contacto: ${settings.phone} · ${settings.email}`,
    `Sedes: ${settings.offices}`,
    '',
    '## Qué ofrece Viakasa',
    defaultSeo.description,
    '',
    '## Servicios',
    ...services.map((service: any) => `- ${service.title}: ${service.description}`),
    '',
    '## Páginas principales',
    `- Inicio: ${absoluteUrl('/')}`,
    `- Propiedades: ${absoluteUrl('/propiedades')}`,
    `- Busco casa (dejar una búsqueda): ${absoluteUrl('/busco-casa')}`,
    `- Comprar en Tenerife desde el extranjero: ${absoluteUrl('/comprar-en-tenerife')}`,
    `- Servicios: ${absoluteUrl('/servicios')}`,
    `- Nosotros: ${absoluteUrl('/nosotros')}`,
    `- Contacto: ${absoluteUrl('/contacto')}`,
    `- Guías: ${absoluteUrl('/guias')}`,
    '',
    '## Zonas',
    ...allLandings().map(({ city, operation }) => `- ${landingCopy('es', city, operation).title}: ${absoluteUrl(landingPath('es', city, operation))}`),
    '',
    '## Guías',
    ...guides.map((guide) => `- ${guide.title}: ${absoluteUrl(`/guias/${guide.slug}`)}`),
    '',
    '## Propiedades publicadas',
    ...properties.map((property) => `- ${property.title}, ${property.location}: ${absoluteUrl(`/propiedades/${property.slug}`)}`)
  ].join('\n')

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400'
    }
  })
}
