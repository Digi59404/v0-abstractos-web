'use client'

import Link from 'next/link'
import { cn } from 'cn'
import { buttonVariants } from '@/components/ui/button'
import { useI18n } from '@/components/i18n/i18n-provider'
import { PlatformLogo } from '@/components/apps/platform-logo'
import { useDetectedPlatform } from '@/components/apps/use-detected-platform'
import { format } from '@/i18n/format'
import type { PlatformKey } from '@/lib/apps'

type PrimaryDownloadProps = {
  options: { platform: PlatformKey; url: string }[]
}

export function PrimaryDownload({ options }: PrimaryDownloadProps) {
  const { m } = useI18n()
  const detected = useDetectedPlatform()
  const choice = options.find((o) => o.platform === detected) ?? options[0]
  if (!choice) return null

  return (
    <Link
      href={choice.url}
      target="_blank"
      rel="noreferrer"
      className={cn(buttonVariants({ size: 'lg' }), 'h-12 rounded-full px-6 text-base')}
    >
      <PlatformLogo platform={choice.platform} className="size-4" />
      {format(m.apps.page.downloadFor, { platform: m.apps.platforms[choice.platform] })}
      <span className="sr-only">{m.apps.page.newTab}</span>
    </Link>
  )
}
