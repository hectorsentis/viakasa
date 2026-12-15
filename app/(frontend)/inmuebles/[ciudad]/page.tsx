import type { Metadata } from 'next'

import { AreaLanding, landingMetadata, landingStaticParams, resolveLanding } from '@/src/ui/AreaLanding'

type Props = { params: Promise<{ ciudad: string }> }

export const dynamicParams = false
export function generateStaticParams() {
  return landingStaticParams('es', false).map(({ city }) => ({ ciudad: city }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { ciudad } = await params
  const { city } = resolveLanding('es', ciudad)
  return landingMetadata('es', city, null)
}

export default async function CityPage({ params }: Props) {
  const { ciudad } = await params
  const { city } = resolveLanding('es', ciudad)
  return <AreaLanding locale="es" city={city} operation={null} />
}
