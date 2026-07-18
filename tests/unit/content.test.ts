import { describe, it, expect } from 'vitest'
import * as content from '@/lib/content'

// lib/content.ts 在載入時就會用 zod parse 所有內容檔；
// 如果格式錯誤，import 這一步就會丟出例外，這個測試檔會直接失敗。
// 完整、可定位到欄位的中文錯誤訊息另外由 `npm run validate-content` 提供。
describe('content 載入器', () => {
  it('site.json 通過驗證並可讀取', () => {
    expect(typeof content.site.maljeveq.nextYear).toBe('number')
  })

  it('七個展間加出口共 8 筆資料', () => {
    expect(content.rooms).toHaveLength(7)
    expect(content.exit.id).toBe('exit')
  })

  it('地圖點位至少 8 筆', () => {
    expect(content.mapPoints.length).toBeGreaterThanOrEqual(8)
  })

  it('第三展間附有禮儀提醒，其餘展間沒有', () => {
    const room3 = content.rooms.find((r) => r.id === 'room-3')
    expect(room3?.etiquette).not.toBeNull()
    const others = content.rooms.filter((r) => r.id !== 'room-3')
    expect(others.every((r) => r.etiquette === null)).toBe(true)
  })

  it('millet-green 限定色只出現在第六展間', () => {
    const greenRooms = content.rooms.filter((r) => r.accent === 'millet-green')
    expect(greenRooms.map((r) => r.id)).toEqual(['room-6'])
  })
})
