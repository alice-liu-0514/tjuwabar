import { test, expect } from '@playwright/test'

const roomIds = ['room-0', 'room-1', 'room-2', 'room-3', 'room-4', 'room-5', 'room-6', 'exit']

test('主頁滾動可以走完七個展間與出口', async ({ page }) => {
  await page.goto('/')
  for (const id of roomIds) {
    await page.locator(`#${id}`).scrollIntoViewIfNeeded()
    await expect(page.locator(`#${id}`)).toBeVisible()
  }
})

test('序廳的「走進第一展間」按鈕會捲動到第一展間', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: '走進第一展間' }).click()
  await expect(page.locator('#room-1')).toBeInViewport()
})

test('第三展間顯示參觀禮儀提醒', async ({ page }) => {
  await page.goto('/')
  await page.locator('#room-3').scrollIntoViewIfNeeded()
  await expect(page.getByText('參觀禮儀')).toBeVisible()
})
