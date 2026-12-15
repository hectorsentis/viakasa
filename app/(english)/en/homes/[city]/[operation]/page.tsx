import type { Metadata } from 'next'

import { AreaLanding, landingMetadata, landingStaticParams, resolveLanding } from '@/src/ui/AreaLanding'

type Props = { params: Promise<{ city: string; operation: string }> }

export const dynamicParams = false
export function generateStaticParams() {
  return landingStaticParams('en', true).map(({ city, operation }) => ({ city, operation: operation! }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city: citySegment, operation: operationSegment } = await params
  const { city, operation } = resolveLanding('en', citySegment, operationSegment)
  return landingMetadata('en', city, operation)
}

export default async function CityOperationPage({ params }: Props) {
  const { city: citySegment, operation: operationSegment } = await params
  const { city, operation } = resolveLanding('en', citySegment, operationSegment)
  return <AreaLanding locale="en" city={city} operation={operation} />
}
