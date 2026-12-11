import { expect, test } from '@playwright/test'

test('renders SEBA storefront and navigates to design system route', async ({
  page,
}) => {
  await page.goto('/')

  await expect(
    page.getByRole('heading', { name: 'Smell Expensive, Every Day' })
  ).toBeVisible()
  await expect(
    page.getByRole('heading', { name: 'Live Catalog' })
  ).toBeVisible()

  await page.goto('/design-system')
  await expect(
    page.getByRole('heading', { name: 'SEBA Atelier' })
  ).toBeVisible()
})
