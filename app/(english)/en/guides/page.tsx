import type { Metadata } from 'next'

import { getGuides } from '@/src/lib/content'
import { pageMetadata } from '@/src/lib/seo'
import { GuideIndex } from '@/src/ui/Guides'

export const metadata: Metadata = pageMetadata({
  title: 'Property guides',
  description: 'Practical Viakasa guides to buying, selling and renting a home in Madrid and Tenerife: steps, paperwork and costs.',
  path: '/en/guides',
  locale: 'en'
})

export default async function GuidesPage() {
  return <GuideIndex guides={await getGuides('en')} locale="en" />
}
