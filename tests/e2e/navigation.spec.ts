import { test, expect } from '@playwright/test'

const pages: { link: string; heading: string; url: string }[] = [
  { link: '文化誌', heading: '文化誌', url: '/culture' },
  { link: '地圖走讀', heading: '地圖走讀', url: '/map' },
  { link: '商店與體驗', heading: '商店與體驗', url: '/visit' },
  { link: '學校誌', heading: '學校誌', url: '/school' },
  { link: '旅人須知', heading: '旅人須知', url: '/guide' },
]

for (const p of pages) {
  test(`可以從導覽列前往「${p.link}」分頁`, async ({ page }) => {
    await page.goto('/')
    // 手機版導覽列收在漢堡選單裡，桌機版則直接看得到連結。
    const menuButton = page.getByRole('button', { name: 'open menu' })
    if (await menuButton.isVisible()) {
      await menuButton.click()
    }
    await page.getByRole('link', { name: p.link, exact: true }).click()
    await expect(page).toHaveURL(p.url)
    await expect(page.getByRole('heading', { level: 2, name: p.heading })).toBeVisible()
  })
}

test('從主頁滾動到底部後點連結換頁，新頁面會回到頂端', async ({ page }) => {
  await page.goto('/')
  await page.locator('#exit').scrollIntoViewIfNeeded()
  await page.getByRole('link', { name: '查看走讀地圖' }).click()
  await expect(page).toHaveURL('/map')
  expect(await page.evaluate(() => window.scrollY)).toBe(0)
})

test('不存在的路徑會顯示 404 頁面並可回到首頁', async ({ page }) => {
  await page.goto('/this-page-does-not-exist')
  await expect(page.getByText('這個展間還沒開放')).toBeVisible()
  await page.getByRole('link', { name: '回到展覽首頁' }).click()
  await expect(page).toHaveURL('/')
})
