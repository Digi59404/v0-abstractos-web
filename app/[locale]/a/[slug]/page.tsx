import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { AppHero } from '@/components/apps/app-hero'
import { AppDownloads } from '@/components/apps/app-downloads'
import { AppFeatures } from '@/components/apps/app-features'
import { AppSbom } from '@/components/apps/app-sbom'
import { format } from '@/i18n/format'
import { initI18n } from '@/i18n/server'
import { apps, getApp } from '@/lib/apps'

export const dynamicParams = false

export function generateStaticParams() {
  return apps.map((app) => ({ slug: app.slug }))
}

export async function generateMetadata({ params }: PageProps<'/[locale]/a/[slug]'>): Promise<Metadata> {
  const { m } = await initI18n(params)
  const app = getApp((await params).slug)
  if (!app) return {}
  const copy = m.apps.items[app.slug]
  return {
    title: format(m.apps.meta.appTitle, { name: copy.name, tagline: copy.tagline }),
    description: copy.description,
    openGraph: { images: [app.screenshot] },
  }
}

export default async function AppPage({ params }: PageProps<'/[locale]/a/[slug]'>) {
  await initI18n(params)
  const app = getApp((await params).slug)
  if (!app) notFound()

  return (
    <>
      <AppHero app={app} />
      <AppDownloads app={app} />
      <AppFeatures app={app} />
      <AppSbom app={app} />
    </>
  )
}
