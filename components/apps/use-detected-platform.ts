'use client'

import { useSyncExternalStore } from 'react'
import type { PlatformKey } from '@/lib/apps'

const subscribe = () => () => {}

function detect(): PlatformKey | null {
  const ua = navigator.userAgent
  if (/iPhone|iPod/.test(ua)) return 'ios'
  if (/Android/.test(ua)) return 'android'
  if (/Windows/.test(ua)) return 'windows'
  // iPadOS reports itself as a Mac; treat touch Macs as iOS devices.
  if (/Macintosh|Mac OS X/.test(ua)) return navigator.maxTouchPoints > 1 ? 'ios' : 'macos'
  if (/Linux|X11|CrOS/.test(ua)) return 'linux'
  return null
}

/** The visitor's platform on the client, `null` during server rendering. */
export function useDetectedPlatform() {
  return useSyncExternalStore(subscribe, detect, () => null)
}
