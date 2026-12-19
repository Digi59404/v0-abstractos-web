'use client'

import { Badge } from '@/components/ui/badge'
import { useI18n } from '@/components/i18n/i18n-provider'
import { useDetectedPlatform } from '@/components/apps/use-detected-platform'
import type { PlatformKey } from '@/lib/apps'

export function DeviceBadge({ platform }: { platform: PlatformKey }) {
  const { m } = useI18n()
  const detected = useDetectedPlatform()
  if (detected !== platform) return null
  return <Badge>{m.apps.page.yourDevice}</Badge>
}
