import { ArrowDownIcon } from 'lucide-react'
import { cn } from 'cn'
import { Badge } from '@/components/ui/badge'
import { buttonVariants } from '@/components/ui/button'
import { AbstractShapes } from '@/components/site/abstract-shapes'
import { DesktopFrame } from '@/components/site/device-frames'
import { DocIcon } from '@/components/docs/doc-icon'
import { PlatformLogo } from '@/components/apps/platform-logo'
import { PrimaryDownload } from '@/components/apps/primary-download'
import { format } from '@/i18n/format'
import { getI18n } from '@/i18n/server'
import { supportedPlatforms, type AppProduct } from '@/lib/apps'

export function AppHero({ app }: { app: AppProduct }) {
  const { m } = getI18n()
  const copy = m.apps.items[app.slug]
  const platforms = supportedPlatforms(app)
  const options = platforms.map((platform) => ({ platform, url: app.downloads[platform]!.url }))

  return (
    <section className="relative isolate overflow-hidden">
      <AbstractShapes />
      <div className="mx-auto flex max-w-6xl flex-col gap-14 px-4 pt-16 pb-16 sm:px-6 md:pt-24">
        <div className="flex max-w-2xl flex-col items-start gap-6">
          <div className="flex items-center gap-4">
            <div className={cn('flex size-16 items-center justify-center rounded-2xl text-foreground', app.tile)}>
              <DocIcon name={app.icon} className="size-8" />
            </div>
            <Badge variant="secondary">{format(m.apps.page.version, { version: app.version })}</Badge>
          </div>

          <div className="flex flex-col gap-3">
            <h1 className="font-heading text-4xl font-bold tracking-tight text-balance sm:text-5xl md:text-6xl">
              {copy.name}
            </h1>
            <p className="font-heading text-xl text-balance text-muted-foreground sm:text-2xl">{copy.tagline}</p>
          </div>

          <p className="text-pretty text-lg leading-relaxed">{copy.description}</p>

          <div className="flex flex-wrap items-center gap-3">
            <PrimaryDownload options={options} />
            <a href="#downloads" className={cn(buttonVariants({ size: 'lg', variant: 'outline' }), 'h-12 rounded-full px-6 text-base')}>
              <ArrowDownIcon data-icon="inline-start" />
              {m.apps.page.allDownloads}
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
            <span>{m.apps.page.availableOn}</span>
            <ul className="flex flex-wrap items-center gap-3">
              {platforms.map((platform) => (
                <li key={platform} className="flex items-center gap-1.5 text-foreground">
                  <PlatformLogo platform={platform} className="size-4" />
                  {m.apps.platforms[platform]}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <DesktopFrame src={app.screenshot} alt={copy.screenshotAlt} priority className="mx-auto w-full max-w-5xl" />
      </div>
    </section>
  )
}
