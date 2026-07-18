import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { site } from '@/lib/content'

export function daysUntil(nextYear: number, now: Date): number {
  const target = new Date(Date.UTC(nextYear, 0, 1))
  const msPerDay = 1000 * 60 * 60 * 24
  return Math.max(0, Math.ceil((target.getTime() - now.getTime()) / msPerDay))
}

// 琉璃珠串倒數計時器——主頁上唯一的全圓元素群，天精度、不做秒針跳動。
// `now` 只在測試時傳入，用來固定「現在」的時間點；正常使用時一律用系統時間。
export function MilletCountdown({ now: fixedNow }: { now?: Date } = {}) {
  const { t } = useTranslation()
  const [now, setNow] = useState(() => fixedNow ?? new Date())

  useEffect(() => {
    if (fixedNow) return
    // 一天更新一次即可（設計原則 §5：不做秒針跳動），每小時檢查一次是否跨日。
    const id = setInterval(() => setNow(new Date()), 1000 * 60 * 60)
    return () => clearInterval(id)
  }, [fixedNow])

  const isFestivalYear = now.getUTCFullYear() === site.maljeveq.nextYear
  const days = daysUntil(site.maljeveq.nextYear, now)
  const digits = String(days).split('')

  return (
    <div className="inline-flex flex-col items-center gap-4">
      <p className="text-[13px] tracking-[0.12em] uppercase text-[var(--clay-dim)] font-medium">
        {t('home.countdownTitle')}
      </p>

      {isFestivalYear ? (
        <p
          className="px-6 py-3 rounded-full text-[1.1rem] font-['Noto_Serif_TC'] font-black text-[var(--wood-deep)]"
          style={{ background: 'var(--millet-gold)', boxShadow: 'var(--lamp)' }}
        >
          {t('home.countdownFestivalYear')}
        </p>
      ) : (
        <div className="relative flex items-center">
          <span
            aria-hidden
            className="absolute left-0 right-0 top-1/2 h-px -translate-y-1/2"
            style={{ background: 'var(--border-carve-light)' }}
          />
          <ol className="relative flex items-center gap-2" aria-label={`${days} ${t('home.countdownDays')}`}>
            {digits.map((digit, i) => (
              <li
                key={i}
                aria-hidden
                className="grid h-12 w-12 place-items-center rounded-full font-['Fraunces'] text-[1.35rem] font-semibold text-[var(--wood-deep)]"
                style={{ background: 'var(--millet-gold)', boxShadow: 'var(--lamp)' }}
              >
                {digit}
              </li>
            ))}
          </ol>
        </div>
      )}

      {!isFestivalYear && (
        <p className="text-[15px] text-[var(--clay-dim)]">{t('home.countdownDays')}</p>
      )}
      <p className="text-[13px] text-[var(--clay-dim)] opacity-80">{site.maljeveq.note}</p>
    </div>
  )
}
