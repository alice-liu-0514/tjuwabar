import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { RoomLintel } from '@/components/ui'
import { autoLinkPaiwanTerms } from '@/lib/paiwanAutoLink'
import { mapPoints } from '@/lib/content'
import { withBase } from '@/lib/assetPath'
import type { SupportedLang } from '@/lib/i18n'

export default function MapPage() {
  const { t, i18n } = useTranslation()
  const lang = (i18n.resolvedLanguage ?? 'zh') as SupportedLang
  const [activeId, setActiveId] = useState<string | null>(null)
  const active = mapPoints.find((p) => p.id === activeId) ?? null

  return (
    <div className="px-6 py-16 md:py-[calc(var(--corridor-desktop)/2)]">
      <div className="mx-auto max-w-[1120px]">
        <RoomLintel number="圖" titleZh={t('map.title')} titleEn={t('map.subtitleEn')} accent="bead-teal" />
        <p className="mt-8 max-w-[62ch] text-[17px] leading-[1.85] text-[var(--clay-dim)]">{t('map.intro')}</p>

        <div className="mt-10 grid lg:grid-cols-[1.5fr_1fr] gap-8">
          <div
            className="relative aspect-[10/7] bg-[var(--wood-deep)] rounded-[2px] shadow-[var(--carve-inset)] overflow-hidden bg-cover bg-center"
            style={{ backgroundImage: `url('${withBase('/illustrations/map-background.svg')}')` }}
          >
            {mapPoints.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setActiveId(p.id)}
                aria-pressed={activeId === p.id}
                aria-label={lang === 'zh' ? p.nameZh : p.nameEn}
                className="absolute -translate-x-1/2 -translate-y-1/2 grid place-items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--millet-gold)]"
                style={{ left: `${p.x}%`, top: `${p.y}%` }}
              >
                <span
                  aria-hidden
                  className={`h-4 w-4 rounded-full transition-transform duration-[180ms] ${
                    activeId === p.id ? 'scale-125' : ''
                  }`}
                  style={{
                    background: activeId === p.id ? 'var(--millet-gold)' : 'var(--bead-teal)',
                    boxShadow: 'var(--lamp)',
                  }}
                />
              </button>
            ))}
          </div>

          <div>
            {active ? (
              <article className="bg-[var(--wood)] rounded-[2px] shadow-[var(--carve-inset)] p-6">
                <button
                  type="button"
                  onClick={() => setActiveId(null)}
                  className="text-[13px] tracking-[0.12em] text-[var(--clay-dim)] hover:text-[var(--clay)] underline decoration-dotted underline-offset-4"
                >
                  {t('map.closeCard')}
                </button>
                <h3 className="mt-4 font-['Noto_Serif_TC'] font-black text-[1.35rem] text-[var(--clay)]">
                  {lang === 'zh' ? active.nameZh : active.nameEn}
                  {active.namePaiwan && (
                    <span className="ml-2 font-['Fraunces'] italic font-medium text-base text-[var(--bead-teal)]">
                      {active.namePaiwan}
                    </span>
                  )}
                </h3>
                <p className="mt-3 text-[17px] leading-[1.85] text-[var(--clay-dim)]">
                  {autoLinkPaiwanTerms(lang === 'zh' ? active.storyZh : active.storyEn)}
                </p>
                {active.mapUrl && (
                  <a
                    href={active.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-block text-[var(--clay-dim)] underline decoration-dotted underline-offset-4 hover:text-[var(--clay)] hover:decoration-solid"
                  >
                    {t('common.openInGoogleMaps')}
                  </a>
                )}
              </article>
            ) : (
              <p className="text-[15px] text-[var(--clay-dim)] opacity-70 p-6 shadow-[var(--carve-inset)] bg-[var(--wood)] rounded-[2px]">
                {t('map.intro')}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
