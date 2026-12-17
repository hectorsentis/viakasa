import type { Metadata } from 'next'

import { pageMetadata } from '@/src/lib/seo'
import { SearchPage } from '@/src/ui/SearchPage'

export const metadata: Metadata = pageMetadata({
  title: 'Busco casa en Madrid o Tenerife',
  description: 'Cuéntanos qué casa buscas, en compra o alquiler, y Viakasa te ayuda a encontrarla en Madrid, Tenerife u otra zona.',
  path: '/busco-casa'
})

export default function Page() {
  return <SearchPage locale="es" />
}
