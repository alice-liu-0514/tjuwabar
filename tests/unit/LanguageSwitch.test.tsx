import { describe, it, expect, afterEach } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Nav } from '@/components/ui/Nav'
import { PaiwanTerm } from '@/components/ui/PaiwanTerm'
import { renderWithProviders, i18n } from './test-utils'

function Page() {
  return (
    <>
      <Nav />
      <p>
        文字段落 <PaiwanTerm term="maljeveq" />
      </p>
    </>
  )
}

describe('三語系統：語言切換', () => {
  afterEach(async () => {
    await i18n.changeLanguage('zh')
  })

  it('切換到英文後，介面文案改變，但排灣語詞彙原文保持不變', async () => {
    const user = userEvent.setup()
    renderWithProviders(<Page />)

    expect(screen.getByText('展覽')).toBeInTheDocument()
    expect(screen.getByText('maljeveq')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'EN' }))

    expect(screen.getByText('Exhibition')).toBeInTheDocument()
    expect(screen.getByText('maljeveq')).toBeInTheDocument()
  })

  it('切換回中文後排灣語詞彙依然存在', async () => {
    const user = userEvent.setup()
    renderWithProviders(<Page />)

    await user.click(screen.getByRole('button', { name: 'EN' }))
    await user.click(screen.getByRole('button', { name: '中文' }))

    expect(screen.getByText('展覽')).toBeInTheDocument()
    expect(screen.getByText('maljeveq')).toBeInTheDocument()
  })
})
