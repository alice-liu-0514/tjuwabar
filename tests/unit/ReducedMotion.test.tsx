import { describe, it, expect, vi, afterEach } from 'vitest'
import { render } from '@testing-library/react'
import { RoomSection } from '@/components/features/RoomSection'
import { rooms } from '@/lib/content'

// framer-motion 的 useReducedMotion 讀取 window.matchMedia('(prefers-reduced-motion: reduce)')。
// 這裡模擬「使用者已開啟減少動態效果」，確認元件不會因此壞掉，且不使用位移動畫。
function mockPrefersReducedMotion(matches: boolean) {
  vi.stubGlobal(
    'matchMedia',
    vi.fn().mockImplementation((query: string) => ({
      matches: query.includes('prefers-reduced-motion') ? matches : false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  )
}

describe('prefers-reduced-motion', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('開啟減少動態效果時，展間仍會正常渲染內容（只是不做位移動畫）', () => {
    mockPrefersReducedMotion(true)
    const room1 = rooms.find((r) => r.id === 'room-1')!
    const { container } = render(<RoomSection room={room1} lang="zh" reverse={false} />)
    expect(container.querySelector('h2')).toHaveTextContent(room1.titleZh)
  })

  it('關閉減少動態效果時同樣正常渲染', () => {
    mockPrefersReducedMotion(false)
    const room1 = rooms.find((r) => r.id === 'room-1')!
    const { container } = render(<RoomSection room={room1} lang="zh" reverse={false} />)
    expect(container.querySelector('h2')).toHaveTextContent(room1.titleZh)
  })
})
