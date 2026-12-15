import type { Metadata } from 'next'

import { getGuides } from '@/src/lib/content'
import { pageMetadata } from '@/src/lib/seo'
import { GuideIndex } from '@/src/ui/Guides'

export const metadata: Metadata = pageMetadata({
  title: 'Guías inmobiliarias',
  description: 'Guías prácticas de Viakasa para comprar, vender y alquilar vivienda en Madrid y Tenerife: pasos, documentos y costes.',
  path: '/guias'
})

export default async function GuidesPage() {
  return <GuideIndex guides={await getGuides('es')} locale="es" />
}
