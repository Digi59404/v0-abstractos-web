import { ArrowUpRightIcon } from 'lucide-react'
import { cn } from 'cn'
import { buttonVariants } from '@/components/ui/button'
import { LogoMark } from '@/components/site/logo'
import { format, rich } from '@/i18n/format'
import { getI18n } from '@/i18n/server'
import { links } from '@/lib/site'

const accent = (chunk: React.ReactNode) => <span className="text-gradient-brand">{chunk}</span>

const followLinks = [
  { key: 'gitlab', href: links.gitlab },
  { key: 'reddit', href: links.reddit },
  { key: 'matrix', href: links.matrix },
  { key: 'mastodon', href: links.mastodon },
] as const

export function ComingSoon() {
  const { m } = getI18n()
  const c = m.comingSoon

  return (
    <main className="relative isolate flex flex-1 flex-col overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[32rem] bg-linear-to-b from-brand-sand to-transparent"
      />

      <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center gap-8 px-4 py-20 text-center sm:px-6">
        <div className="animate-rise rounded-3xl border border-border/70 bg-background p-5 shadow-sm">
          <LogoMark className="size-16 md:size-20" />
        </div>

        <p className="animate-rise font-heading text-sm font-semibold tracking-widest text-primary uppercase [animation-delay:120ms]">
          {c.eyebrow}
        </p>

        <h1 className="animate-rise max-w-2xl text-4xl font-bold tracking-tight [animation-delay:200ms] sm:text-5xl md:text-6xl">
          {rich(c.title, { accent })}
        </h1>

        <p className="animate-rise max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground [animation-delay:280ms]">
          {c.description}
        </p>

        <div className="animate-rise flex flex-col items-center gap-4 pt-4 [animation-delay:380ms]">
          <h2 className="text-sm font-medium text-muted-foreground">{c.follow}</h2>
          <ul className="flex flex-wrap justify-center gap-2">
            {followLinks.map((link) => (
              <li key={link.key}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'rounded-full bg-background px-4')}
                >
                  {c.links[link.key]}
                  <ArrowUpRightIcon data-icon="inline-end" />
                  <span className="sr-only">{m.common.opensInNewTab}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <footer className="px-4 pb-8 text-center text-sm text-muted-foreground">
        {format(c.legal, { year: new Date().getFullYear() })}
      </footer>
    </main>
  )
}
