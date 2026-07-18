import { useTranslation } from 'react-i18next'
import { RoomLintel } from '@/components/ui'
import { site } from '@/lib/content'
import type { SupportedLang } from '@/lib/i18n'

export default function About() {
  const { t, i18n } = useTranslation()
  const lang = (i18n.resolvedLanguage ?? 'zh') as SupportedLang

  return (
    <div className="px-6 py-16 md:py-[calc(var(--corridor-desktop)/2)]">
      <div className="mx-auto max-w-[62ch]">
        <RoomLintel number="關" titleZh={t('about.title')} titleEn={t('about.subtitleEn')} accent="bead-teal" />

        <section className="mt-16">
          <h3 className="font-['Noto_Serif_TC'] font-black text-[1.35rem] text-[var(--clay)]">
            {t('about.sourceTitle')}
          </h3>
          <p className="mt-4 text-[17px] leading-[1.85] text-[var(--clay-dim)]">{t('about.sourceBody')}</p>
        </section>

        <section className="mt-16">
          <h3 className="font-['Noto_Serif_TC'] font-black text-[1.35rem] text-[var(--clay)]">
            {t('about.ethicsTitle')}
          </h3>
          <p className="mt-4 text-[17px] leading-[1.85] text-[var(--clay-dim)]">{t('about.ethicsBody')}</p>
        </section>

        <section className="mt-16">
          <h3 className="font-['Noto_Serif_TC'] font-black text-[1.35rem] text-[var(--clay)]">
            {t('about.contactTitle')}
          </h3>
          <p className="mt-4 text-[17px] leading-[1.85] text-[var(--clay-dim)]">{t('about.contactBody')}</p>
          <p className="mt-2 text-[17px] leading-[1.85] text-[var(--clay-dim)]">
            {lang === 'zh' && site.contact.note ? site.contact.note : site.contact.email ?? t('about.contactPending')}
          </p>
        </section>
      </div>
    </div>
  )
}
