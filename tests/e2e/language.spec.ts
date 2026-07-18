import { test, expect } from '@playwright/test'

async function openMobileMenuIfNeeded(page: import('@playwright/test').Page) {
  const menuButton = page.getByRole('button', { name: 'open menu' })
  if (await menuButton.isVisible()) {
    await menuButton.click()
  }
}

test('切換到英文後導覽列與內文改變，排灣語詞彙依然存在', async ({ page }) => {
  await page.goto('/')
  await openMobileMenuIfNeeded(page)
  await expect(page.getByRole('link', { name: '展覽', exact: true })).toBeVisible()

  await page.getByRole('button', { name: 'EN', exact: true }).click()

  await expect(page.getByRole('link', { name: 'Exhibition', exact: true })).toBeVisible()
  await expect(page.getByRole('button', { name: 'maljeveq' }).first()).toBeVisible()
})

test('語言切換不造成明顯版面跳動（切換前後頁首高度一致）', async ({ page }) => {
  await page.goto('/')
  const header = page.locator('header').first()
  const before = await header.boundingBox()

  await openMobileMenuIfNeeded(page)
  await page.getByRole('button', { name: 'EN', exact: true }).click()
  const after = await header.boundingBox()

  expect(before).not.toBeNull()
  expect(after).not.toBeNull()
  expect(Math.abs((after?.height ?? 0) - (before?.height ?? 0))).toBeLessThanOrEqual(1)
})
