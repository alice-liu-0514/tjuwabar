import { useId, useState, type KeyboardEvent, type ReactNode } from 'react'
import { glossary } from '@/lib/content'

type PaiwanTermProps = {
  /** glossary.json 的 key（查釋義用，大小寫需完全相符） */
  term: string
  /** 實際顯示的文字；沒有給的話就顯示 term 原文（例如句首大寫的 "Maljeveq"） */
  children?: ReactNode
}

export function PaiwanTerm({ term, children }: PaiwanTermProps) {
  const [open, setOpen] = useState(false)
  const id = useId()
  const entry = glossary[term]
  const label = children ?? term

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'Escape') setOpen(false)
  }

  if (!entry) {
    if (import.meta.env.DEV) {
      console.warn(`[PaiwanTerm] 找不到詞彙「${term}」，請確認 content/glossary.json 有這個 key`)
    }
    return <span className="font-['Fraunces'] italic">{label}</span>
  }

  return (
    <span className="relative inline-block">
      <button
        type="button"
        aria-expanded={open}
        aria-describedby={open ? id : undefined}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={handleKeyDown}
        onBlur={() => setOpen(false)}
        className="font-['Fraunces'] italic font-medium tracking-[0.02em]
                   text-[var(--bead-teal)] underline decoration-dotted underline-offset-4
                   hover:decoration-solid cursor-help rounded-none"
      >
        {label}
      </button>
      {open && (
        <span
          role="tooltip"
          id={id}
          className="absolute left-0 top-full mt-2 z-20 w-64 p-3 text-sm not-italic
                     bg-[var(--wood)] text-[var(--clay)] shadow-[var(--carve-inset)]"
        >
          <span className="block">{entry.zh}</span>
          <span className="block mt-1 text-[var(--clay-dim)]">{entry.en}</span>
        </span>
      )}
    </span>
  )
}
