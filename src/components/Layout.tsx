import { Outlet } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Nav } from '@/components/ui'

export function Layout() {
  const { t } = useTranslation()
  return (
    <div className="min-h-screen flex flex-col">
      <Nav />
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t border-t-[rgba(232,220,200,0.14)] py-8 px-6 text-center">
        <p className="text-[13px] tracking-[0.12em] text-[var(--clay-dim)]">{t('footer.text')}</p>
      </footer>
    </div>
  )
}
