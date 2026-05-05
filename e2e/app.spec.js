import { test, expect } from '@playwright/test'

test.describe('Article App', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('displays the header with app title', async ({ page }) => {
    await expect(page.getByText('The Daily Read')).toBeVisible()
  })

  test('displays navigation links', async ({ page }) => {
    await expect(page.getByText('All')).toBeVisible()
    await expect(page.getByText('Technology')).toBeVisible()
    await expect(page.getByText('Business')).toBeVisible()
  })

  test('shows loading skeleton initially', async ({ page }) => {
    // Intercept the fetch to delay it
    await page.route('**/gist.githubusercontent.com/**', async (route) => {
      await new Promise(r => setTimeout(r, 500))
      await route.continue()
    })
    await page.reload()
    await expect(page.getByTestId('loading-skeleton')).toBeVisible()
  })

  test('renders article list after load', async ({ page }) => {
    await expect(page.getByTestId('article-list')).toBeVisible({ timeout: 10000 })
  })

  test('renders at least one regular article card', async ({ page }) => {
    await page.waitForSelector('[data-testid^="article-card-"]', { timeout: 10000 })
    const articleCards = page.locator('[data-testid^="article-card-"]')
    await expect(articleCards.first()).toBeVisible()
  })

  test('renders at least one sponsored card', async ({ page }) => {
    await page.waitForSelector('[data-testid^="sponsored-card-"]', { timeout: 10000 })
    const sponsoredCards = page.locator('[data-testid^="sponsored-card-"]')
    await expect(sponsoredCards.first()).toBeVisible()
  })

  test('sponsored cards have Sponsored badge', async ({ page }) => {
    await page.waitForSelector('[data-testid^="sponsored-card-"]', { timeout: 10000 })
    const sponsoredCard = page.locator('[data-testid^="sponsored-card-"]').first()
    await expect(sponsoredCard.locator('.sponsored-label')).toContainText('Sponsored')
  })

  test('shows error state when fetch fails', async ({ page }) => {
    await page.route('**/gist.githubusercontent.com/**', route => route.abort())
    await page.reload()
    await expect(page.getByTestId('error-state')).toBeVisible({ timeout: 10000 })
  })

  test('can retry after error', async ({ page }) => {
    // First request fails
    let callCount = 0
    await page.route('**/gist.githubusercontent.com/**', async (route) => {
      callCount++
      if (callCount <= 2) {
        await route.abort()
      } else {
        await route.continue()
      }
    })
    await page.reload()
    await expect(page.getByTestId('error-state')).toBeVisible({ timeout: 10000 })
    await page.getByText('Try Again').click()
    // After retry the error may show again or articles load
    // Just check the retry button triggered a new fetch
    expect(callCount).toBeGreaterThan(2)
  })

  test('sponsored card is at position 5 (prime > 3)', async ({ page }) => {
    await page.waitForSelector('[data-testid^="article-card-"], [data-testid^="sponsored-card-"]', { timeout: 10000 })
    
    // Get all cards in order
    const allCards = await page.locator('.article-grid > *').all()
    expect(allCards.length).toBeGreaterThan(5)

    // The 5th card (index 4, 1-based: 5) should be a sponsored card
    const fifthCard = await page.locator('.article-grid > *').nth(4)
    const testId = await fifthCard.getAttribute('data-testid')
    expect(testId).toMatch(/^sponsored-card-/)
  })

  test('article count is displayed in page intro', async ({ page }) => {
    await expect(page.locator('.section-subtitle')).toBeVisible({ timeout: 10000 })
    const subtitle = await page.locator('.section-subtitle').textContent()
    expect(subtitle).toMatch(/articles/)
    expect(subtitle).toMatch(/sponsored/)
  })
})
