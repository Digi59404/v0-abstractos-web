import { cn } from 'cn'
import type { PlatformKey } from '@/lib/apps'

const logos: Record<PlatformKey, string> = {
  linux: '/platforms/linux.svg',
  windows: '/platforms/windows.svg',
  macos: '/platforms/apple.svg',
  ios: '/platforms/apple.svg',
  android: '/platforms/android.svg',
}

/** Brand marks (via theSVG) rendered as a mask so they inherit `currentColor`. */
export function PlatformLogo({ platform, className }: { platform: PlatformKey; className?: string }) {
  const mask = `url(${logos[platform]}) center / contain no-repeat`
  return (
    <span
      aria-hidden="true"
      className={cn('inline-block size-5 shrink-0 bg-current', className)}
      style={{ mask, WebkitMask: mask }}
    />
  )
}
