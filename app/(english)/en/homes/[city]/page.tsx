import type { Metadata } from 'next'

import { AreaLanding, landingMetadata, landingStaticParams, resolveLanding } from '@/src/ui/AreaLanding'

type Props = { params: Promise<{ city: string }> }

export const dynamicParams = false
export function generateStaticParams() {
  return landingStaticParams('en', false).map(({ city }) => ({ city }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city: segment } = await params
  const { city } = resolveLanding('en', segment)
  return landingMetadata('en', city, null)
}

export default async function CityPage({ params }: Props) {
  const { city: segment } = await params
  const { city } = resolveLanding('en', segment)
  return <AreaLanding locale="en" city={city} operation={null} />
}
