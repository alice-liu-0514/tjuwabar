import { useTranslation } from 'react-i18next'
import { RoomLintel } from '@/components/ui'
import { autoLinkPaiwanTerms } from '@/lib/paiwanAutoLink'
import { school } from '@/lib/content'
import type { SupportedLang } from '@/lib/i18n'

export default function School() {
  const { t, i18n } = useTranslation()
  const lang = (i18n.resolvedLanguage ?? 'zh') as SupportedLang

  return (
    <div className="px-6 py-16 md:py-[calc(var(--corridor-desktop)/2)]">
      <div className="mx-auto max-w-[1120px]">
        <RoomLintel
          number="校"
          titleZh={t('school.title')}
          titleEn={t('school.subtitleEn')}
          titlePaiwan="vusam"
          accent="millet-green"
        />
        <p className="mt-8 max-w-[62ch] text-[17px] leading-[1.85] text-[var(--clay-dim)]">
          {autoLinkPaiwanTerms(school.vusamNote[lang])}
        </p>

        <section className="mt-16">
          <h3 className="font-['Noto_Serif_TC'] font-black text-[1.35rem] text-[var(--clay)]">
            {t('school.philosophyTitle')}
          </h3>
          <ul className="mt-6 grid sm:grid-cols-3 gap-6">
            {school.philosophy.map((p, i) => (
              <li key={i} className="bg-[var(--wood)] rounded-[2px] shadow-[var(--carve-inset)] p-5 text-[17px] leading-[1.85] text-[var(--clay-dim)]">
                {p[lang]}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16">
          <h3 className="font-['Noto_Serif_TC'] font-black text-[1.35rem] text-[var(--clay)]">
            {t('school.coursesTitle')}
          </h3>
          <ul className="mt-6 grid sm:grid-cols-2 gap-6">
            {school.courses.map((c) => (
              <li key={c.id} className="bg-[var(--wood)] rounded-[2px] shadow-[var(--carve-inset)] p-5">
                <p className="text-[13px] tracking-[0.12em] text-[var(--millet-green)] font-medium">
                  {lang === 'zh' ? c.seasonZh : c.seasonEn}
                </p>
                <h4 className="mt-1 font-['Noto_Serif_TC'] font-black text-[1.1rem] text-[var(--clay)]">
                  {lang === 'zh' ? c.titleZh : c.titleEn}
                </h4>
                <p className="mt-2 text-[17px] leading-[1.85] text-[var(--clay-dim)]">
                  {lang === 'zh' ? c.descriptionZh : c.descriptionEn}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16 max-w-[62ch]">
          <h3 className="font-['Noto_Serif_TC'] font-black text-[1.35rem] text-[var(--clay)]">
            {t('school.innovativeTitle')}
          </h3>
          <ul className="mt-6 space-y-4">
            {school.innovativeTeaching.map((item, i) => (
              <li key={i} className="flex gap-3 text-[17px] leading-[1.85] text-[var(--clay-dim)]">
                <span aria-hidden className="mt-[0.9em] h-[3px] w-[3px] shrink-0 rounded-full bg-[var(--millet-green)]" />
                <span>{autoLinkPaiwanTerms(item[lang])}</span>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-16 grid md:grid-cols-2 gap-16">
          <section>
            <h3 className="font-['Noto_Serif_TC'] font-black text-[1.35rem] text-[var(--clay)]">
              {t('school.honorsTitle')}
            </h3>
            {school.honors.length === 0 ? (
              <p className="mt-4 text-[15px] text-[var(--clay-dim)] opacity-70">{t('common.placeholderPending')}</p>
            ) : (
              <ul className="mt-4 space-y-3">
                {school.honors.map((h) => (
                  <li key={h.id} className="text-[17px] leading-[1.85] text-[var(--clay-dim)]">
                    {h.year && <span className="text-[var(--millet-green)] mr-2">{h.year}</span>}
                    {lang === 'zh' ? h.titleZh : h.titleEn}
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section>
            <h3 className="font-['Noto_Serif_TC'] font-black text-[1.35rem] text-[var(--clay)]">
              {t('school.newsTitle')}
            </h3>
            {school.news.length === 0 ? (
              <p className="mt-4 text-[15px] text-[var(--clay-dim)] opacity-70">{t('common.placeholderPending')}</p>
            ) : (
              <ul className="mt-4 space-y-6">
                {school.news.map((n) => (
                  <li key={n.id}>
                    {n.date && <p className="text-[13px] tracking-[0.12em] text-[var(--clay-dim)]">{n.date}</p>}
                    <p className="font-medium text-[var(--clay)]">{lang === 'zh' ? n.titleZh : n.titleEn}</p>
                    <p className="mt-1 text-[17px] leading-[1.85] text-[var(--clay-dim)]">
                      {lang === 'zh' ? n.bodyZh : n.bodyEn}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </div>
  )
}
