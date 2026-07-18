import { test, expect } from '@playwright/test'

test('prefers-reduced-motion 開啟時，主頁仍可正常瀏覽七個展間', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')

  for (const id of ['room-0', 'room-3', 'room-6', 'exit']) {
    await page.locator(`#${id}`).scrollIntoViewIfNeeded()
    await expect(page.locator(`#${id}`)).toBeVisible()
  }
})
