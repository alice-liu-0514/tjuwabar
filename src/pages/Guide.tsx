import { useTranslation } from 'react-i18next'
import { RoomLintel, EtiquetteNotice } from '@/components/ui'
import { autoLinkPaiwanTerms } from '@/lib/paiwanAutoLink'
import { guide } from '@/lib/content'
import type { SupportedLang } from '@/lib/i18n'

export default function Guide() {
  const { t, i18n } = useTranslation()
  const lang = (i18n.resolvedLanguage ?? 'zh') as SupportedLang

  return (
    <div className="px-6 py-16 md:py-[calc(var(--corridor-desktop)/2)]">
      <div className="mx-auto max-w-[1120px]">
        <RoomLintel number="須" titleZh={t('guide.title')} titleEn={t('guide.subtitleEn')} accent="bead-teal" />

        <div className="mt-16 grid md:grid-cols-2 gap-16">
          <section className="max-w-[62ch]">
            <h3 className="font-['Noto_Serif_TC'] font-black text-[1.35rem] text-[var(--clay)]">
              {t('guide.transportationTitle')}
            </h3>
            <ul className="mt-4 space-y-4">
              {guide.transportation.map((item, i) => (
                <li key={i} className="text-[17px] leading-[1.85] text-[var(--clay-dim)]">
                  {autoLinkPaiwanTerms(item[lang])}
                </li>
              ))}
            </ul>
          </section>

          <section className="max-w-[62ch]">
            <h3 className="font-['Noto_Serif_TC'] font-black text-[1.35rem] text-[var(--clay)]">
              {t('guide.seasonsTitle')}
            </h3>
            <ul className="mt-4 space-y-4">
              {guide.seasons.map((item, i) => (
                <li key={i} className="text-[17px] leading-[1.85] text-[var(--clay-dim)]">
                  {autoLinkPaiwanTerms(item[lang])}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="mt-16 max-w-[62ch]">
          <EtiquetteNotice
            title={lang === 'zh' ? guide.etiquette.titleZh : guide.etiquette.titleEn}
            items={lang === 'zh' ? guide.etiquette.itemsZh : guide.etiquette.itemsEn}
          />
        </div>

        <section className="mt-16 max-w-[62ch]">
          <h3 className="font-['Noto_Serif_TC'] font-black text-[1.35rem] text-[var(--clay)]">
            {t('guide.faqTitle')}
          </h3>
          <dl className="mt-4 space-y-8">
            {guide.faq.map((item) => (
              <div key={item.id} className="shadow-[var(--carve-inset)] bg-[var(--wood)] rounded-[2px] p-5">
                <dt className="font-medium text-[var(--clay)]">
                  {autoLinkPaiwanTerms(lang === 'zh' ? item.questionZh : item.questionEn)}
                </dt>
                <dd className="mt-2 text-[17px] leading-[1.85] text-[var(--clay-dim)]">
                  {autoLinkPaiwanTerms(lang === 'zh' ? item.answerZh : item.answerEn)}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </div>
  )
}
