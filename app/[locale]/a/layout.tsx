import { SiteHeader } from '@/components/site/site-header'
import { SiteFooter } from '@/components/site/site-footer'
import { showAppPageChrome } from '@/lib/apps'

export default function AppsLayout({ children }: { children: React.ReactNode }) {
  const chrome = showAppPageChrome()

  return (
    <>
      {chrome && <SiteHeader />}
      <main className="flex-1">{children}</main>
      {chrome && <SiteFooter />}
    </>
  )
}
