import { Fragment, type ReactNode } from 'react'
import { PaiwanTerm } from '@/components/ui/PaiwanTerm'
import { glossary } from '@/lib/content'

// 內文裡任何出現在 glossary.json 的排灣語詞彙，一律自動包上 PaiwanTerm，
// 不需要維護者在內容檔裡手動標記——這樣「文案內文」跟「詞彙標註」可以分開維護。
// 比對大小寫不敏感（英文句首常大寫，例如 "Maljeveq"），但顯示文字保留原文大小寫，
// 查釋義則一律用 glossary.json 裡登記的原始 key。
function escapeRegExp(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

const canonicalKeys = Object.keys(glossary).sort((a, b) => b.length - a.length)
const lowerToCanonical = new Map(canonicalKeys.map((k) => [k.toLowerCase(), k]))
const pattern = canonicalKeys.length
  ? new RegExp(`\\b(${canonicalKeys.map(escapeRegExp).join('|')})\\b`, 'gi')
  : null

export function autoLinkPaiwanTerms(text: string): ReactNode {
  if (!pattern) return text
  pattern.lastIndex = 0
  const parts: ReactNode[] = []
  let lastIndex = 0
  let key = 0
  let match: RegExpExecArray | null
  while ((match = pattern.exec(text))) {
    if (match.index > lastIndex) {
      parts.push(<Fragment key={key++}>{text.slice(lastIndex, match.index)}</Fragment>)
    }
    const matched = match[0]
    const canonical = lowerToCanonical.get(matched.toLowerCase()) ?? matched
    parts.push(
      <PaiwanTerm key={key++} term={canonical}>
        {matched}
      </PaiwanTerm>,
    )
    lastIndex = match.index + matched.length
  }
  if (lastIndex < text.length) {
    parts.push(<Fragment key={key++}>{text.slice(lastIndex)}</Fragment>)
  }
  return parts
}
