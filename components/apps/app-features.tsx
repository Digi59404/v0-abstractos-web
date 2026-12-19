import { getI18n } from '@/i18n/server'
import type { AppProduct } from '@/lib/apps'

export function AppFeatures({ app }: { app: AppProduct }) {
  const { m } = getI18n()
  const copy = m.apps.items[app.slug]

  return (
    <section aria-labelledby="features-title" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-24">
      <h2 id="features-title" className="sr-only">
        {m.apps.page.featuresTitle}
      </h2>
      <ul className="grid gap-10 md:grid-cols-3">
        {copy.features.map((feature) => (
          <li key={feature.title} className="flex flex-col gap-2 border-t-2 border-foreground pt-5">
            <h3 className="font-heading text-lg font-semibold">{feature.title}</h3>
            <p className="leading-relaxed text-muted-foreground">{feature.description}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
