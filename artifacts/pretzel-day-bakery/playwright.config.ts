import { defineConfig, devices } from '@playwright/test';

// Smoke tests run against the production build (`pnpm run build` first),
// served like GitHub Pages so the 404.html SPA fallback is exercised.
export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['github'], ['list']] : 'list',
  use: {
    baseURL: 'http://127.0.0.1:4173/pretzel-day-bakery/',
    trace: 'retain-on-failure',
    launchOptions: process.env.PW_CHROMIUM_PATH ? { executablePath: process.env.PW_CHROMIUM_PATH } : {},
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: 'node e2e/pages-server.mjs',
    url: 'http://127.0.0.1:4173/pretzel-day-bakery/',
    reuseExistingServer: !process.env.CI,
  },
});
