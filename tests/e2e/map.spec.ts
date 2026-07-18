import { test, expect } from '@playwright/test'

test('地圖走讀頁點擊點位會展開故事卡', async ({ page }) => {
  await page.goto('/map')
  await expect(page.getByText('點擊地圖上的圓點').first()).toBeVisible()

  await page.getByRole('button', { name: '部落入口公共藝術' }).click()

  await expect(page.getByRole('heading', { name: '部落入口公共藝術' })).toBeVisible()
  await expect(page.getByRole('button', { name: '關閉' })).toBeVisible()
})
