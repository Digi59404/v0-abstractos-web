import type { Metadata } from 'next'
import { AbstractShapes } from '@/components/site/abstract-shapes'
import { SectionHeading } from '@/components/site/section-heading'
import { AppCard } from '@/components/apps/app-card'
import { rich } from '@/i18n/format'
import { initI18n } from '@/i18n/server'
import { apps } from '@/lib/apps'

export async function generateMetadata({ params }: PageProps<'/[locale]/a'>): Promise<Metadata> {
  const { m } = await initI18n(params)
  return { title: m.apps.meta.title, description: m.apps.meta.description }
}

export default async function AppsIndexPage({ params }: PageProps<'/[locale]/a'>) {
  const { m } = await initI18n(params)
  const i = m.apps.index

  return (
    <section className="relative isolate overflow-hidden">
      <AbstractShapes />
      <div className="mx-auto flex max-w-6xl flex-col gap-14 px-4 pt-20 pb-24 sm:px-6 md:pt-28">
        <SectionHeading
          as="h1"
          eyebrow={i.eyebrow}
          title={rich(i.title, { accent: (chunk) => <span className="text-gradient-brand">{chunk}</span> })}
          description={i.description}
        />
        <ul className="grid gap-5 md:grid-cols-2">
          {apps.map((app) => (
            <li key={app.slug}>
              <AppCard app={app} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
