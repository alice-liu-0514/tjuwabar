export type LintelAccent = 'millet-gold' | 'ochre-red' | 'bead-teal' | 'millet-green'

const accentVar: Record<LintelAccent, string> = {
  'millet-gold': 'var(--millet-gold)',
  'ochre-red': 'var(--ochre-red)',
  'bead-teal': 'var(--bead-teal)',
  'millet-green': 'var(--millet-green)',
}

type RoomLintelProps = {
  number: string
  titleZh: string
  titleEn: string
  titlePaiwan?: string | null
  accent?: LintelAccent
  as?: 'header' | 'div'
}

export function RoomLintel({
  number,
  titleZh,
  titleEn,
  titlePaiwan,
  accent = 'millet-gold',
  as: Tag = 'header',
}: RoomLintelProps) {
  const accentColor = accentVar[accent]
  return (
    <Tag className="max-w-[62ch]">
      <div className="flex items-center gap-4 motion-safe:animate-[lintel-carve_700ms_var(--ease-carve)_both]">
        <span
          aria-hidden
          className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-[13px] font-medium"
          style={{ background: accentColor, color: 'var(--wood-deep)' }}
        >
          {number}
        </span>
        <svg aria-hidden className="h-3 flex-1" preserveAspectRatio="none" viewBox="0 0 400 12">
          <path
            d="M0 6 L12 1 L24 11 L36 1 L48 11 L60 1 L72 11 L84 6 H400"
            fill="none"
            stroke={accentColor}
            strokeWidth="1.5"
            opacity="0.7"
          />
        </svg>
      </div>
      <p className="mt-6 text-[13px] tracking-[0.12em] uppercase text-[var(--clay-dim)] font-medium">
        {titleEn}
        {titlePaiwan && (
          <>
            {' '}
            · <span className="font-['Fraunces'] italic normal-case text-[var(--bead-teal)]">{titlePaiwan}</span>
          </>
        )}
      </p>
      <h2
        className="mt-2 font-['Noto_Serif_TC'] font-black tracking-[0.06em] text-[var(--clay)]
                     text-[clamp(1.8rem,4vw,2.6rem)]"
      >
        {titleZh}
      </h2>
    </Tag>
  )
}
