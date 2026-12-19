import Link from 'next/link'
import { DownloadIcon } from 'lucide-react'
import { cn } from 'cn'
import { buttonVariants } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { SectionHeading } from '@/components/site/section-heading'
import { DeviceBadge } from '@/components/apps/device-badge'
import { PlatformLogo } from '@/components/apps/platform-logo'
import { localeTags } from '@/i18n/config'
import { format } from '@/i18n/format'
import { getI18n } from '@/i18n/server'
import { supportedPlatforms, unsupportedPlatforms, type AppProduct } from '@/lib/apps'

export function AppDownloads({ app }: { app: AppProduct }) {
  const { locale, m } = getI18n()
  const p = m.apps.page
  const name = m.apps.items[app.slug].name
  const missing = unsupportedPlatforms(app).map((key) => m.apps.platforms[key])

  return (
    <section id="downloads" aria-labelledby="downloads-title" className="scroll-mt-20 bg-brand-sand/50 py-20 md:py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 sm:px-6">
        <SectionHeading
          align="left"
          eyebrow={p.downloadsEyebrow}
          title={<span id="downloads-title">{format(p.downloadsTitle, { name })}</span>}
          description={p.downloadsDescription}
        />

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {supportedPlatforms(app).map((platform) => {
            const build = app.downloads[platform]!
            const label = m.apps.platforms[platform]
            return (
              <li key={platform}>
                <Card className="h-full">
                  <CardHeader className="gap-4">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex size-11 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                        <PlatformLogo platform={platform} />
                      </div>
                      <DeviceBadge platform={platform} />
                    </div>
                    <CardTitle className="font-heading text-xl">{label}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm">
                    <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5">
                      <dt className="text-muted-foreground">{p.format}</dt>
                      <dd>{build.format}</dd>
                      {build.arch && (
                        <>
                          <dt className="text-muted-foreground">{p.architecture}</dt>
                          <dd className="font-mono text-xs leading-5">{build.arch}</dd>
                        </>
                      )}
                      {build.size && (
                        <>
                          <dt className="text-muted-foreground">{p.size}</dt>
                          <dd>{build.size}</dd>
                        </>
                      )}
                    </dl>
                  </CardContent>
                  <CardFooter className="mt-auto">
                    <Link
                      href={build.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${format(p.downloadLabel, { name, platform: label })} ${p.newTab}`}
                      className={cn(buttonVariants({ size: 'lg' }), 'h-11 w-full rounded-full')}
                    >
                      <DownloadIcon data-icon="inline-start" />
                      {p.download}
                    </Link>
                  </CardFooter>
                </Card>
              </li>
            )
          })}
        </ul>

        {missing.length > 0 && (
          <p className="text-sm text-muted-foreground">
            {format(p.notAvailable, {
              platforms: new Intl.ListFormat(localeTags[locale], { type: 'disjunction' }).format(missing),
            })}
          </p>
        )}
      </div>
    </section>
  )
}
