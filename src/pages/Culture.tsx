import { useTranslation } from 'react-i18next'
import { RoomLintel } from '@/components/ui'
import { autoLinkPaiwanTerms } from '@/lib/paiwanAutoLink'

const sections = [
  { titleKey: 'culture.mythTitle', bodyKey: 'culture.mythBody' },
  { titleKey: 'culture.maljeveqTitle', bodyKey: 'culture.maljeveqBody' },
  { titleKey: 'culture.familiesTitle', bodyKey: 'culture.familiesBody' },
] as const

// 資訊分頁承接主頁的材質語言,但無視差、corridor 減半(設計原則 §1)。
export default function Culture() {
  const { t } = useTranslation()

  return (
    <div className="px-6 py-16 md:py-[calc(var(--corridor-desktop)/2)]">
      <div className="mx-auto max-w-[1120px]">
        <RoomLintel number="誌" titleZh={t('culture.title')} titleEn={t('culture.subtitleEn')} />
        <p className="mt-8 max-w-[62ch] text-[17px] leading-[1.85] text-[var(--clay-dim)]">{t('culture.intro')}</p>

        <div className="mt-16 space-y-16">
          {sections.map((s) => (
            <section key={s.titleKey} className="max-w-[62ch]">
              <h3 className="font-['Noto_Serif_TC'] font-black text-[1.35rem] text-[var(--clay)]">
                {autoLinkPaiwanTerms(t(s.titleKey))}
              </h3>
              <p className="mt-4 text-[17px] leading-[1.85] text-[var(--clay-dim)]">
                {autoLinkPaiwanTerms(t(s.bodyKey))}
              </p>
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}
