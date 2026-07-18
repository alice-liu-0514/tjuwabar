import { describe, it, expect } from 'vitest'
import { screen } from '@testing-library/react'
import { MilletCountdown, daysUntil } from '@/components/features/MilletCountdown'
import { site } from '@/lib/content'
import { renderWithProviders } from './test-utils'

describe('daysUntil（跨年計算）', () => {
  it('目標年份 1 月 1 日 UTC 與現在相差整年天數', () => {
    const now = new Date(Date.UTC(2025, 0, 1))
    expect(daysUntil(2026, now)).toBe(365)
  })

  it('跨越年底時天數會隨著時間推進而減少', () => {
    const early = daysUntil(2026, new Date(Date.UTC(2025, 0, 1)))
    const late = daysUntil(2026, new Date(Date.UTC(2025, 11, 31)))
    expect(late).toBeLessThan(early)
  })

  it('已經過了目標年份的 1 月 1 日不會回傳負數', () => {
    expect(daysUntil(2020, new Date(Date.UTC(2025, 0, 1)))).toBe(0)
  })
})

describe('MilletCountdown（祭典年狀態）', () => {
  it('非祭典年顯示天數珠串', () => {
    const now = new Date(Date.UTC(site.maljeveq.nextYear - 1, 0, 1))
    renderWithProviders(<MilletCountdown now={now} />)
    expect(screen.getByRole('list')).toBeInTheDocument()
  })

  it('祭典年（現在的年份等於 nextYear）顯示特別狀態文字，不顯示天數珠串', () => {
    const now = new Date(Date.UTC(site.maljeveq.nextYear, 5, 1))
    renderWithProviders(<MilletCountdown now={now} />)
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
  })
})
