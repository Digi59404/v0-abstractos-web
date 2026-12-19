import type { Metadata } from 'next'
import { ComingSoon } from '@/components/coming-soon/coming-soon'
import { initI18n } from '@/i18n/server'

export async function generateMetadata({ params }: PageProps<'/[locale]'>): Promise<Metadata> {
  const { m } = await initI18n(params)
  return {
    title: m.comingSoon.meta.title,
    description: m.comingSoon.meta.description,
  }
}

export default async function ComingSoonPage({ params }: PageProps<'/[locale]'>) {
  await initI18n(params)
  return <ComingSoon />
}
