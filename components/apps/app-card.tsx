import Link from 'next/link'
import { ArrowRightIcon } from 'lucide-react'
import { cn } from 'cn'
import { DocIcon } from '@/components/docs/doc-icon'
import { PlatformLogo } from '@/components/apps/platform-logo'
import { getI18n } from '@/i18n/server'
import { supportedPlatforms, type AppProduct } from '@/lib/apps'

export function AppCard({ app }: { app: AppProduct }) {
  const { m } = getI18n()
  const copy = m.apps.items[app.slug]

  return (
    <Link
      href={`/a/${app.slug}`}
      className="group flex h-full flex-col gap-5 rounded-3xl border bg-card p-6 text-card-foreground transition-shadow hover:shadow-xl hover:shadow-foreground/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      <div className="flex items-start justify-between gap-4">
        <div className={cn('flex size-14 items-center justify-center rounded-2xl text-foreground', app.tile)}>
          <DocIcon name={app.icon} className="size-7" />
        </div>
        <ArrowRightIcon
          className="size-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-foreground"
          aria-hidden="true"
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <h2 className="font-heading text-2xl font-bold tracking-tight">{copy.name}</h2>
        <p className="leading-relaxed text-muted-foreground">{copy.tagline}</p>
      </div>
      <ul className="mt-auto flex flex-wrap gap-3" aria-label={m.apps.page.availableOn}>
        {supportedPlatforms(app).map((platform) => (
          <li key={platform} className="flex items-center gap-1.5 text-sm">
            <PlatformLogo platform={platform} className="size-4" />
            {m.apps.platforms[platform]}
          </li>
        ))}
      </ul>
    </Link>
  )
}
