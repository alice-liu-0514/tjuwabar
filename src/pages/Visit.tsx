import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { RoomLintel, ShopCard } from '@/components/ui'
import { shops } from '@/lib/content'
import type { Shop } from '@/schemas'
import type { SupportedLang } from '@/lib/i18n'

const categories: { key: Shop['category'] | 'all'; labelKey: string }[] = [
  { key: 'all', labelKey: 'visit.filterAll' },
  { key: 'workshop', labelKey: 'visit.filterWorkshop' },
  { key: 'food', labelKey: 'visit.filterFood' },
  { key: 'stay', labelKey: 'visit.filterStay' },
  { key: 'tour', labelKey: 'visit.filterTour' },
]

export default function Visit() {
  const { t, i18n } = useTranslation()
  const lang = (i18n.resolvedLanguage ?? 'zh') as SupportedLang
  const [filter, setFilter] = useState<Shop['category'] | 'all'>('all')

  const visible = filter === 'all' ? shops : shops.filter((s) => s.category === filter)

  return (
    <div className="px-6 py-16 md:py-[calc(var(--corridor-desktop)/2)]">
      <div className="mx-auto max-w-[1120px]">
        <RoomLintel number="店" titleZh={t('visit.title')} titleEn={t('visit.subtitleEn')} accent="millet-gold" />
        <p className="mt-8 max-w-[62ch] text-[17px] leading-[1.85] text-[var(--clay-dim)]">{t('visit.intro')}</p>

        <div className="mt-10 flex flex-wrap gap-3">
          {categories.map((c) => (
            <button
              key={c.key}
              onClick={() => setFilter(c.key)}
              aria-pressed={filter === c.key}
              className={`px-4 py-2 text-[13px] tracking-[0.12em] rounded-none shadow-[var(--carve-inset)] transition-colors duration-[180ms] ${
                filter === c.key ? 'bg-[var(--ochre-red)] text-[var(--clay)]' : 'bg-[var(--wood)] text-[var(--clay-dim)]'
              }`}
            >
              {t(c.labelKey)}
            </button>
          ))}
        </div>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {visible.map((shop) => (
            <ShopCard
              key={shop.id}
              name={shop.name}
              namePaiwan={shop.namePaiwan}
              category={t(categories.find((c) => c.key === shop.category)?.labelKey ?? '')}
              description={lang === 'zh' ? shop.descriptionZh : shop.descriptionEn}
              illustration={shop.illustration}
              mapUrl={shop.mapUrl}
              mapLabel={t('common.openInGoogleMaps')}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
