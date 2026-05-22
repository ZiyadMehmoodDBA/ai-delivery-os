import { defineConfig, devices } from '@playwright/test'
import path from 'path'

export default defineConfig({
  testDir: '../../tests/platform',
  fullyParallel: false,
  retries: 0,
  use: {
    baseURL: 'http://localhost:3001',
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
  webServer: {
    command: 'pnpm dev --port 3001',
    url: 'http://localhost:3001',
    reuseExistingServer: true,
    cwd: path.resolve(__dirname),
  },
})
