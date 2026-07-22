import { motion, useReducedMotion } from 'framer-motion'
import { RoomLintel, EtiquetteNotice, RouterLinkButton } from '@/components/ui'
import { autoLinkPaiwanTerms } from '@/lib/paiwanAutoLink'
import { withBase } from '@/lib/assetPath'
import type { RoomContent } from '@/schemas'
import type { SupportedLang } from '@/lib/i18n'

type RoomSectionProps = {
  room: RoomContent
  lang: SupportedLang
  reverse: boolean
}

// 展間之間用 corridor 間距分隔,每個展間只編排一次進場動畫(reveal)。
// 圖文欄位交錯 reverse,並帶 ±24px 非對稱錯位,避免完美置中的模板感。
export function RoomSection({ room, lang, reverse }: RoomSectionProps) {
  const reduceMotion = useReducedMotion()

  return (
    <section
      id={room.id}
      className="relative"
      style={{ marginTop: 'var(--corridor-mobile)' }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2"
        style={{ boxShadow: 'var(--lamp)' }}
      />
      <div
        className={`relative mx-auto max-w-[1120px] px-6 grid md:grid-cols-2 gap-12 items-center ${
          reverse ? 'md:[direction:rtl]' : ''
        }`}
      >
        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className={reverse ? 'md:[direction:ltr] md:translate-x-6' : 'md:-translate-x-6'}
        >
          <RoomLintel
            number={room.number}
            titleZh={room.titleZh}
            titleEn={room.titleEn}
            titlePaiwan={room.titlePaiwan}
            accent={room.accent}
          />
          <div className="mt-8 space-y-6 max-w-[62ch]">
            {room.body[lang].map((paragraph, i) => (
              <p key={i} className="text-[17px] leading-[1.85] text-[var(--clay-dim)]">
                {autoLinkPaiwanTerms(paragraph)}
              </p>
            ))}
          </div>

          {room.etiquette && (
            <div className="mt-8 max-w-[62ch]">
              <EtiquetteNotice
                title={lang === 'zh' ? room.etiquette.titleZh : room.etiquette.titleEn}
                items={lang === 'zh' ? room.etiquette.itemsZh : room.etiquette.itemsEn}
              />
            </div>
          )}

          {room.exitLinks && (
            <div className="mt-10 grid sm:grid-cols-2 gap-4 max-w-[62ch]">
              {room.exitLinks.map((link) => (
                <RouterLinkButton key={link.to} to={link.to} variant="secondary" className="justify-between">
                  <span>{lang === 'zh' ? link.descriptionZh : link.descriptionEn}</span>
                </RouterLinkButton>
              ))}
            </div>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
          className={reverse ? 'md:[direction:ltr] md:-translate-x-6' : 'md:translate-x-6'}
        >
          <div className="aspect-[4/3] bg-[var(--wood-deep)] rounded-[2px] shadow-[var(--carve-inset)] overflow-hidden">
            <img
              src={withBase(room.illustration)}
              alt={`${room.titleZh} 插畫`}
              loading="lazy"
              className="h-full w-full object-contain p-6 opacity-0 transition-opacity duration-[700ms] [&.loaded]:opacity-100"
              onLoad={(e) => e.currentTarget.classList.add('loaded')}
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
