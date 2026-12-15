import type { Metadata } from 'next'

import { AreaLanding, landingMetadata, landingStaticParams, resolveLanding } from '@/src/ui/AreaLanding'

type Props = { params: Promise<{ ciudad: string; operacion: string }> }

export const dynamicParams = false
export function generateStaticParams() {
  return landingStaticParams('es', true).map(({ city, operation }) => ({ ciudad: city, operacion: operation! }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { ciudad, operacion } = await params
  const { city, operation } = resolveLanding('es', ciudad, operacion)
  return landingMetadata('es', city, operation)
}

export default async function CityOperationPage({ params }: Props) {
  const { ciudad, operacion } = await params
  const { city, operation } = resolveLanding('es', ciudad, operacion)
  return <AreaLanding locale="es" city={city} operation={operation} />
}
