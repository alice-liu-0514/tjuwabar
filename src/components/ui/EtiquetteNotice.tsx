type EtiquetteNoticeProps = {
  title: string
  items: string[]
}

// 禮儀提醒用琥珀色框線（notice-amber），刻意不用紅色警示——
// 這是給觀眾的尊重提醒，不是錯誤或危險警告（設計原則 §1）。
export function EtiquetteNotice({ title, items }: EtiquetteNoticeProps) {
  return (
    <aside
      className="border border-[var(--notice-amber)] bg-[var(--wood)] p-6 rounded-none"
      style={{ borderWidth: '1.5px' }}
    >
      <p className="text-[13px] tracking-[0.12em] uppercase text-[var(--notice-amber)] font-medium">{title}</p>
      <ul className="mt-4 space-y-2">
        {items.map((item, i) => (
          <li key={i} className="flex gap-3 text-[17px] leading-[1.85] text-[var(--clay-dim)]">
            <span aria-hidden className="mt-[0.9em] h-[3px] w-[3px] shrink-0 rounded-full bg-[var(--notice-amber)]" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </aside>
  )
}
