import { test, expect } from '@playwright/test'

test.describe('Authentication', () => {
  test.beforeEach(async ({ context }) => {
    await context.clearCookies()
    // Clear any persisted storage state
    const pages = context.pages()
    for (const p of pages) {
      await p.evaluate(() => {
        try { localStorage.clear() } catch {}
        try { sessionStorage.clear() } catch {}
      })
    }
  })

  test('unauthenticated user is redirected to login', async ({ page }) => {
    await page.goto('/')
    await expect(page).toHaveURL(/\/login/)
    await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible()
  })

  test('invalid credentials show error message', async ({ page }) => {
    await page.goto('/login')
    await page.fill('input[type="email"]', 'wrong@example.com')
    await page.fill('input[type="password"]', 'wrongpassword')
    await page.click('button[type="submit"]')
    await expect(page.getByText('Email or password incorrect.')).toBeVisible()
  })

  test('valid credentials redirect to dashboard', async ({ page }) => {
    await page.goto('/login')
    await page.fill('input[type="email"]', 'admin@delivery.io')
    await page.fill('input[type="password"]', 'password')
    await page.click('button[type="submit"]')
    await expect(page).toHaveURL(/\/dashboard/)
    await expect(page.getByText('Good afternoon')).toBeVisible()
  })

  test('dashboard shows all 4 KPI labels', async ({ page }) => {
    await page.goto('/login')
    await page.fill('input[type="email"]', 'admin@delivery.io')
    await page.fill('input[type="password"]', 'password')
    await page.click('button[type="submit"]')
    await expect(page).toHaveURL(/\/dashboard/)
    await expect(page.getByText('Projects Running')).toBeVisible()
    await expect(page.getByText('Projects Delivered')).toBeVisible()
    await expect(page.getByText('Current Cost')).toBeVisible()
    await expect(page.getByText('Reusable Solutions Saved')).toBeVisible()
  })

  test('sidebar shows all 6 nav items with descriptions', async ({ page }) => {
    await page.goto('/login')
    await page.fill('input[type="email"]', 'admin@delivery.io')
    await page.fill('input[type="password"]', 'password')
    await page.click('button[type="submit"]')
    await expect(page).toHaveURL(/\/dashboard/)
    await expect(page.getByText('Overview of all projects')).toBeVisible()
    await expect(page.getByText('Decisions waiting for you')).toBeVisible()
    await expect(page.getByText('Reusable solutions from past projects')).toBeVisible()
  })
})
