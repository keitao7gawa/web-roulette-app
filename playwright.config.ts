import { defineConfig, devices } from '@playwright/test';

const url = process.env.ROULETTE_E2E_URL ?? 'http://localhost:43172';

export default defineConfig({
  testDir: './e2e',
  forbidOnly: Boolean(process.env.CI),
  retries: 0,
  workers: 2,
  use: { baseURL: url, locale: 'en-US' },
  webServer: process.env.ROULETTE_E2E_URL ? undefined : {
    command: 'npm run start -- --hostname localhost --port 43172',
    url: url + '/en',
    reuseExistingServer: false,
    env: { NEXT_TELEMETRY_DISABLED: '1' },
  },
  projects: [
    { name: 'desktop', use: devices['Desktop Chrome'] },
    { name: 'mobile', use: devices['Pixel 7'], testMatch: '**/wheel-display.spec.ts' },
  ],
});
