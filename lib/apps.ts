import type { Messages } from '@/i18n/messages'

export const platformKeys = ['linux', 'windows', 'macos', 'ios', 'android'] as const
export type PlatformKey = (typeof platformKeys)[number]

export type AppSlug = keyof Messages['apps']['items']

export type AppDownload = {
  url: string
  /** Package or store, e.g. ".dmg", "Flatpak", "App Store". */
  format: string
  arch?: string
  size?: string
}

export type AppSbom = {
  url: string
  format: 'CycloneDX' | 'SPDX'
  specVersion: string
  /** ISO date the SBOM was generated. */
  generated: string
}

export type AppProduct = {
  slug: AppSlug
  /** Icon name understood by `DocIcon`. */
  icon: string
  /** Full class names so Tailwind picks them up. */
  tile: string
  version: string
  screenshot: string
  /** Omit until the app has user docs. */
  docsHref?: string
  sourceUrl: string
  /** Only list the platforms the app actually ships on. */
  downloads: Partial<Record<PlatformKey, AppDownload>>
  sbom?: AppSbom
}

const latest = (repo: string, file: string) =>
  `https://gitlab.com/abstract/${repo}/-/releases/permalink/latest/downloads/${file}`

export const apps: AppProduct[] = [
  {
    slug: 'exposition',
    icon: 'store',
    tile: 'bg-brand-blue/20',
    version: '0.1.4',
    screenshot: '/screenshots/exposition.webp',
    docsHref: '/docs/users/exposition',
    sourceUrl: 'https://gitlab.com/abstract/exposition',
    downloads: {
      linux: { url: latest('exposition', 'exposition-x86_64.flatpak'), format: 'Flatpak', arch: 'x86_64, aarch64', size: '18 MB' },
      android: { url: latest('exposition', 'exposition.apk'), format: 'APK', arch: 'arm64-v8a', size: '14 MB' },
    },
    sbom: {
      url: latest('exposition', 'exposition.cdx.json'),
      format: 'CycloneDX',
      specVersion: '1.6',
      generated: '2026-12-02',
    },
  },
  {
    slug: 'turbine',
    icon: 'globe',
    tile: 'bg-brand-teal/50',
    version: '0.1.6',
    screenshot: '/screenshots/turbine.webp',
    docsHref: '/docs/users/turbine',
    sourceUrl: 'https://gitlab.com/abstract/turbine',
    downloads: {
      linux: { url: latest('turbine', 'turbine-x86_64.flatpak'), format: 'Flatpak', arch: 'x86_64, aarch64', size: '92 MB' },
      windows: { url: latest('turbine', 'turbine-x64.msi'), format: '.msi', arch: 'x64, ARM64', size: '88 MB' },
      macos: { url: latest('turbine', 'turbine-universal.dmg'), format: '.dmg', arch: 'Universal', size: '131 MB' },
      ios: { url: 'https://apps.apple.com/app/turbine-browser/id6450000000', format: 'App Store' },
      android: { url: 'https://play.google.com/store/apps/details?id=org.abstractos.turbine', format: 'Google Play' },
    },
    sbom: {
      url: latest('turbine', 'turbine.spdx.json'),
      format: 'SPDX',
      specVersion: '2.3',
      generated: '2026-12-10',
    },
  },
  {
    slug: 'files',
    icon: 'folder',
    tile: 'bg-brand-sun/50',
    version: '0.1.3',
    screenshot: '/screenshots/files-light.webp',
    docsHref: '/docs/users/files',
    sourceUrl: 'https://gitlab.com/abstract/files',
    downloads: {
      linux: { url: latest('files', 'files-x86_64.flatpak'), format: 'Flatpak', arch: 'x86_64, aarch64', size: '24 MB' },
      windows: { url: latest('files', 'files-x64.msi'), format: '.msi', arch: 'x64', size: '31 MB' },
      macos: { url: latest('files', 'files-universal.dmg'), format: '.dmg', arch: 'Universal', size: '36 MB' },
      android: { url: 'https://f-droid.org/packages/org.abstractos.files/', format: 'F-Droid' },
    },
    sbom: {
      url: latest('files', 'files.cdx.json'),
      format: 'CycloneDX',
      specVersion: '1.6',
      generated: '2026-11-28',
    },
  },
  {
    slug: 'disk-utility',
    icon: 'hard-drive',
    tile: 'bg-brand-coral/30',
    version: '0.1.1',
    screenshot: '/screenshots/usb-utility.webp',
    docsHref: '/docs/users/disk-utility',
    sourceUrl: 'https://gitlab.com/abstract/disk-utility',
    downloads: {
      linux: { url: latest('disk-utility', 'disk-utility-x86_64.AppImage'), format: 'AppImage', arch: 'x86_64', size: '21 MB' },
      windows: { url: latest('disk-utility', 'disk-utility-x64.exe'), format: '.exe', arch: 'x64', size: '19 MB' },
      macos: { url: latest('disk-utility', 'disk-utility-universal.dmg'), format: '.dmg', arch: 'Universal', size: '26 MB' },
    },
  },
  {
    slug: 'settings',
    icon: 'settings',
    tile: 'bg-brand-blue/35',
    version: '0.1.2',
    screenshot: '/screenshots/settings.webp',
    docsHref: '/docs/users/settings',
    sourceUrl: 'https://gitlab.com/abstract/settings',
    downloads: {
      linux: { url: latest('settings', 'abstract-settings-x86_64.apk'), format: 'Alpine APK', arch: 'x86_64, aarch64', size: '9 MB' },
    },
    sbom: {
      url: latest('settings', 'settings.cdx.json'),
      format: 'CycloneDX',
      specVersion: '1.6',
      generated: '2026-12-08',
    },
  },
  {
    slug: 'marker',
    icon: 'notebook-pen',
    tile: 'bg-brand-sun/30',
    version: '0.1.0',
    screenshot: '/screenshots/marker.webp',
    sourceUrl: 'https://gitlab.com/abstract/marker',
    downloads: {
      linux: { url: latest('marker', 'marker-x86_64.AppImage'), format: 'AppImage', arch: 'x86_64, aarch64', size: '12 MB' },
      macos: { url: latest('marker', 'marker-universal.dmg'), format: '.dmg', arch: 'Universal', size: '17 MB' },
      android: { url: 'https://f-droid.org/packages/org.abstractos.marker/', format: 'F-Droid' },
    },
    sbom: {
      url: latest('marker', 'marker.cdx.json'),
      format: 'CycloneDX',
      specVersion: '1.6',
      generated: '2026-12-12',
    },
  },
  {
    slug: 'register',
    icon: 'file-code',
    tile: 'bg-brand-teal/25',
    version: '0.1.0',
    screenshot: '/screenshots/register.webp',
    sourceUrl: 'https://gitlab.com/abstract/register',
    downloads: {
      linux: { url: latest('register', 'register-x86_64.AppImage'), format: 'AppImage', arch: 'x86_64, aarch64', size: '10 MB' },
      windows: { url: latest('register', 'register-x64.msi'), format: '.msi', arch: 'x64', size: '14 MB' },
      macos: { url: latest('register', 'register-universal.dmg'), format: '.dmg', arch: 'Universal', size: '15 MB' },
    },
    sbom: {
      url: latest('register', 'register.spdx.json'),
      format: 'SPDX',
      specVersion: '2.3',
      generated: '2026-12-12',
    },
  },
  {
    slug: 'review',
    icon: 'eye',
    tile: 'bg-brand-coral/15',
    version: '0.1.0',
    screenshot: '/screenshots/review.webp',
    sourceUrl: 'https://gitlab.com/abstract/review',
    downloads: {
      linux: { url: latest('review', 'review-x86_64.AppImage'), format: 'AppImage', arch: 'x86_64, aarch64', size: '6 MB' },
    },
  },
]

export function getApp(slug: string) {
  return apps.find((app) => app.slug === slug)
}

export function supportedPlatforms(app: AppProduct) {
  return platformKeys.filter((key) => app.downloads[key])
}

export function unsupportedPlatforms(app: AppProduct) {
  return platformKeys.filter((key) => !app.downloads[key])
}

const hiddenValues = new Set(['false', '0', 'no', 'off', 'hidden'])

/**
 * `APP_PAGES_SHOW_CHROME` toggles the site header and footer on `/a/*` pages.
 * Visible unless set to false/0/no/off/hidden, e.g. when the pages are embedded in Exposition.
 */
export function showAppPageChrome() {
  const value = process.env.APP_PAGES_SHOW_CHROME?.trim().toLowerCase()
  return !value || !hiddenValues.has(value)
}
