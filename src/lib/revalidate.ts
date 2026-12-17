import { revalidatePath } from 'next/cache'

const landingPaths = [
  '/inmuebles/madrid',
  '/inmuebles/madrid/venta',
  '/inmuebles/madrid/alquiler',
  '/inmuebles/tenerife',
  '/inmuebles/tenerife/venta',
  '/inmuebles/tenerife/alquiler',
  '/en/homes/madrid',
  '/en/homes/madrid/for-sale',
  '/en/homes/madrid/to-rent',
  '/en/homes/tenerife',
  '/en/homes/tenerife/for-sale',
  '/en/homes/tenerife/to-rent'
]

function revalidateAll(paths: Iterable<string>, patterns: string[]) {
  try {
    for (const path of paths) revalidatePath(path)
    // Las rutas dinámicas se invalidan por patrón (incluyendo el grupo de rutas).
    for (const pattern of patterns) revalidatePath(pattern, 'page')
  } catch {
    // Sin contexto de petición de Next.js.
  }
}

/**
 * Invalida la caché de las páginas públicas que muestran propiedades.
 *
 * Se llama desde los hooks de Payload. Fuera de una petición de Next (seed,
 * migraciones) `revalidatePath` lanza porque no hay store de caché: se ignora,
 * ya que en esos casos el despliegue reconstruye las páginas.
 */
export function revalidatePublicSite(slugs: Array<string | null | undefined> = []) {
  const paths = new Set(['/', '/en', '/propiedades', '/en/properties', '/busco-casa', '/en/find-a-home', '/comprar-en-tenerife', '/en/buying-in-tenerife', '/sitemap.xml', '/llms.txt', '/llms-full.txt', ...landingPaths])
  for (const slug of slugs) {
    if (!slug) continue
    paths.add(`/propiedades/${slug}`)
    paths.add(`/en/properties/${slug}`)
  }
  revalidateAll(paths, [
    '/(frontend)/propiedades/[slug]',
    '/(english)/en/properties/[slug]',
    '/(frontend)/inmuebles/[ciudad]',
    '/(frontend)/inmuebles/[ciudad]/[operacion]',
    '/(english)/en/homes/[city]',
    '/(english)/en/homes/[city]/[operation]'
  ])
}

/** Invalida el blog de guías (índices, fichas y sitemap). */
export function revalidateGuides(slugs: Array<string | null | undefined> = []) {
  const paths = new Set(['/guias', '/en/guides', '/sitemap.xml', '/llms.txt'])
  for (const slug of slugs) {
    if (!slug) continue
    paths.add(`/guias/${slug}`)
    paths.add(`/en/guides/${slug}`)
  }
  revalidateAll(paths, ['/(frontend)/guias/[slug]', '/(english)/en/guides/[slug]'])
}

/** Los ajustes (teléfono, textos…) aparecen en todas las páginas: se invalidan todas. */
export function revalidateSettings() {
  try {
    revalidatePath('/', 'layout')
  } catch {
    // Sin contexto de petición de Next.js.
  }
}
