import { InternationalPage, internationalMetadata } from '@/src/ui/InternationalPage'

export const metadata = internationalMetadata('en')

export default function Page() {
  return <InternationalPage locale="en" />
}
