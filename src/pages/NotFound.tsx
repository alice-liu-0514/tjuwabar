import { useTranslation } from 'react-i18next'
import { RouterLinkButton } from '@/components/ui/Button'

export default function NotFound() {
  const { t } = useTranslation()
  return (
    <section className="mx-auto max-w-[62ch] px-6 py-32 text-center">
      <p className="text-[13px] tracking-[0.12em] uppercase text-[var(--clay-dim)]">404</p>
      <h1 className="mt-4 font-['Noto_Serif_TC'] font-black text-[clamp(1.8rem,4vw,2.6rem)] text-[var(--clay)]">
        {t('notFound.title')}
      </h1>
      <p className="mt-4 text-[17px] leading-[1.85] text-[var(--clay-dim)]">{t('notFound.body')}</p>
      <RouterLinkButton to="/" variant="primary" className="mt-8">
        {t('notFound.backHome')}
      </RouterLinkButton>
    </section>
  )
}
