import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { getGuide } from '@/src/lib/content'
import { defaultShareImage, metaDescription, pageMetadata } from '@/src/lib/seo'
import { GuideArticle } from '@/src/ui/Guides'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const guide = await getGuide(slug, 'es')
  if (!guide) return { robots: { index: false, follow: false } }
  return pageMetadata({
    title: guide.seo?.title || guide.title,
    description: metaDescription(guide.seo?.description || guide.excerpt),
    path: `/guias/${guide.slug}`,
    image: guide.coverImageUrl || defaultShareImage,
    type: 'article',
    hasEnglish: guide.hasEnglish,
    noIndex: Boolean(guide.seo?.noIndex)
  })
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params
  const guide = await getGuide(slug, 'es')
  if (!guide) notFound()
  return <GuideArticle guide={guide} locale="es" />
}
