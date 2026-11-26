import { Header } from '@/components/layout/Header'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { LanguageProvider } from '@/contexts/LanguageContext'
import { PublicContentProvider } from '@/components/layout/PublicContentProvider'
import { loadPublicCmsState } from '@/lib/loadPublicCmsState'

export const dynamic = 'force-dynamic'
export const revalidate = 0

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { overrides } = await loadPublicCmsState()
  return (
    <LanguageProvider>
      <PublicContentProvider store={overrides}>
      <Header />
      {/* --symbol-detail-room 은 더 이상 채우지 않는다. 남아 있으면 0으로 둔다. */}
      <main className="min-h-screen" style={{ paddingBottom: 'var(--symbol-detail-room, 0px)' }}>
        {children}
      </main>
      <SiteFooter />
      </PublicContentProvider>
    </LanguageProvider>
  )
}
