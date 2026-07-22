import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { RoomLintel, Button } from '@/components/ui'
import { autoLinkPaiwanTerms } from '@/lib/paiwanAutoLink'
import { withBase } from '@/lib/assetPath'
import { MilletCountdown } from './MilletCountdown'
import type { RoomContent } from '@/schemas'
import type { SupportedLang } from '@/lib/i18n'

type PrologueRoomProps = {
  room: RoomContent
  lang: SupportedLang
  onEnter: () => void
}

// 序廳:全站唯一使用三層視差的展間(前景 0.85 / 中景 0.5 / 遠景 0.18)。
// prefers-reduced-motion 時三層皆停用位移,只留 opacity 進場。
export function PrologueRoom({ room, lang, onEnter }: PrologueRoomProps) {
  const { t } = useTranslation()
  const sectionRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })

  const bgY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 90])
  const midY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 250])
  const fgY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 425])

  return (
    <section id={room.id} ref={sectionRef} className="relative min-h-screen overflow-hidden flex items-center">
      <motion.img
        aria-hidden
        src={withBase('/illustrations/room-0-bg.svg')}
        style={{ y: bgY }}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />
      <motion.img
        aria-hidden
        src={withBase('/illustrations/room-0-mid.svg')}
        style={{ y: midY }}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />
      <motion.img
        aria-hidden
        src={withBase('/illustrations/room-0-fg.svg')}
        style={{ y: fgY }}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />

      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/3 h-40 w-40 -translate-x-1/2"
        style={{ boxShadow: 'var(--lamp)' }}
      />

      <motion.div
        initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto max-w-[62ch] px-6 py-32"
      >
        <RoomLintel number={room.number} titleZh={room.titleZh} titleEn={room.titleEn} titlePaiwan={room.titlePaiwan} accent={room.accent} />
        <div className="mt-8 space-y-6">
          {room.body[lang].map((paragraph, i) => (
            <p key={i} className="text-[17px] leading-[1.85] text-[var(--clay-dim)]">
              {autoLinkPaiwanTerms(paragraph)}
            </p>
          ))}
        </div>
        <div className="mt-12 flex flex-col md:flex-row md:items-end gap-10">
          <Button variant="primary" onClick={onEnter}>
            {t('home.startButton')}
          </Button>
          <MilletCountdown />
        </div>
      </motion.div>
    </section>
  )
}
