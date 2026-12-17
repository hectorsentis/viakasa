import type { Metadata } from 'next'

import { pageMetadata } from '@/src/lib/seo'
import { SearchPage } from '@/src/ui/SearchPage'

export const metadata: Metadata = pageMetadata({
  title: 'Find a home in Madrid or Tenerife',
  description: 'Tell us what home you are looking for, to buy or rent, and Viakasa will help you find it in Madrid, Tenerife or elsewhere in Spain.',
  path: '/en/find-a-home',
  locale: 'en'
})

export default function Page() {
  return <SearchPage locale="en" />
}
