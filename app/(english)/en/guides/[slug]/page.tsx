import type { Metadata } from 'next'
import { notFound, redirect } from 'next/navigation'

import { getGuide } from '@/src/lib/content'
import { defaultShareImage, metaDescription, pageMetadata } from '@/src/lib/seo'
import { GuideArticle } from '@/src/ui/Guides'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const guide = await getGuide(slug, 'en')
  if (!guide || !guide.hasEnglish) return { robots: { index: false, follow: false } }
  return pageMetadata({
    title: guide.seo?.title || guide.title,
    description: metaDescription(guide.seo?.description || guide.excerpt),
    path: `/en/guides/${guide.slug}`,
    image: guide.coverImageUrl || defaultShareImage,
    type: 'article',
    locale: 'en',
    noIndex: Boolean(guide.seo?.noIndex)
  })
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params
  const guide = await getGuide(slug, 'en')
  if (!guide) notFound()
  // Not translated yet: send readers to the Spanish article (temporary, it may be translated later).
  if (!guide.hasEnglish) redirect(`/guias/${guide.slug}`)
  return <GuideArticle guide={guide} locale="en" />
}
