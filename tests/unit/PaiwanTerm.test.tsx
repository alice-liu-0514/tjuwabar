import { describe, it, expect } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { PaiwanTerm } from '@/components/ui/PaiwanTerm'
import { renderWithProviders } from './test-utils'

describe('PaiwanTerm', () => {
  it('顯示詞彙原文，預設不展開釋義卡', () => {
    renderWithProviders(<PaiwanTerm term="maljeveq" />)
    expect(screen.getByText('maljeveq')).toBeInTheDocument()
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument()
  })

  it('點擊可以展開並再次點擊關閉釋義卡（鍵盤可操作的 button）', async () => {
    const user = userEvent.setup()
    renderWithProviders(<PaiwanTerm term="maljeveq" />)
    const button = screen.getByRole('button', { name: 'maljeveq' })

    await user.click(button)
    expect(screen.getByRole('tooltip')).toBeInTheDocument()
    expect(button).toHaveAttribute('aria-expanded', 'true')

    await user.click(button)
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument()
    expect(button).toHaveAttribute('aria-expanded', 'false')
  })

  it('鍵盤 Tab 可以聚焦、Enter 可以展開，Escape 可以關閉', async () => {
    const user = userEvent.setup()
    renderWithProviders(<PaiwanTerm term="vusam" />)
    await user.tab()
    const button = screen.getByRole('button', { name: 'vusam' })
    expect(button).toHaveFocus()

    await user.keyboard('{Enter}')
    expect(screen.getByRole('tooltip')).toBeInTheDocument()

    await user.keyboard('{Escape}')
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument()
  })

  it('找不到詞彙時仍以斜體顯示原文，不會整頁噴錯', () => {
    renderWithProviders(<PaiwanTerm term="not-in-glossary" />)
    expect(screen.getByText('not-in-glossary')).toBeInTheDocument()
  })
})
