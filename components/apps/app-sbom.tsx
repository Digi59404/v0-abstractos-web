import Link from 'next/link'
import { ArrowUpRightIcon, BookOpenIcon, CodeIcon, FileCheck2Icon } from 'lucide-react'
import { cn } from 'cn'
import { Badge } from '@/components/ui/badge'
import { buttonVariants } from '@/components/ui/button'
import { format, formatDate } from '@/i18n/format'
import { getI18n } from '@/i18n/server'
import type { AppProduct } from '@/lib/apps'

export function AppSbom({ app }: { app: AppProduct }) {
  const { locale, m } = getI18n()
  const p = m.apps.page
  const s = p.sbom
  const name = m.apps.items[app.slug].name

  return (
    <section aria-labelledby="sbom-title" className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
      <div className="flex flex-col gap-8 rounded-3xl border bg-card p-6 text-card-foreground sm:p-10 md:flex-row md:items-start md:justify-between">
        <div className="flex max-w-xl flex-col items-start gap-4">
          <Badge variant="secondary">{s.eyebrow}</Badge>
          <div className="flex items-center gap-3">
            <FileCheck2Icon className="size-6 shrink-0" aria-hidden="true" />
            <h2 id="sbom-title" className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
              {s.title}
            </h2>
          </div>
          <p className="text-pretty leading-relaxed text-muted-foreground">{s.description}</p>

          {app.sbom ? (
            <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5 text-sm">
              <dt className="text-muted-foreground">{s.format}</dt>
              <dd>
                {app.sbom.format} {app.sbom.specVersion}
              </dd>
              <dt className="text-muted-foreground">{s.release}</dt>
              <dd className="font-mono">{app.version}</dd>
              <dt className="text-muted-foreground">{s.generated}</dt>
              <dd>
                <time dateTime={app.sbom.generated}>{formatDate(locale, app.sbom.generated)}</time>
              </dd>
            </dl>
          ) : (
            <p className="rounded-lg bg-muted px-3 py-2 text-sm">{s.unavailable}</p>
          )}
        </div>

        <div className="flex flex-col gap-3 md:w-56">
          {app.sbom && (
            <Link
              href={app.sbom.url}
              target="_blank"
              rel="noreferrer"
              aria-label={`${format(s.viewLabel, { name })} ${p.newTab}`}
              className={cn(buttonVariants({ size: 'lg' }), 'h-11 rounded-full')}
            >
              <FileCheck2Icon data-icon="inline-start" />
              {s.view}
            </Link>
          )}
          <Link
            href={app.sourceUrl}
            target="_blank"
            rel="noreferrer"
            className={cn(buttonVariants({ size: 'lg', variant: 'outline' }), 'h-11 rounded-full')}
          >
            <CodeIcon data-icon="inline-start" />
            {p.source}
            <ArrowUpRightIcon data-icon="inline-end" />
            <span className="sr-only">{p.newTab}</span>
          </Link>
          {app.docsHref && (
            <Link href={app.docsHref} className={cn(buttonVariants({ size: 'lg', variant: 'ghost' }), 'h-11 rounded-full')}>
              <BookOpenIcon data-icon="inline-start" />
              {p.docs}
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}
