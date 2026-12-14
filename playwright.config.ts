import { defineConfig, devices } from '@playwright/test'

/**
 * Two builds are tested: the PUBLIC build (port 3000) and the local REVIEW build (port 3001).
 * EMAIL_TEST_MODE=true guarantees that no real email is ever sent by the test servers.
 * Build first: `npm run build && npm run build:review`.
 */
export default defineConfig({
  testDir: 'tests/e2e',
  timeout: 60_000,
  fullyParallel: true,
  workers: 3,
  reporter: [['list']],
  use: { trace: 'off', reducedMotion: 'reduce' },
  webServer: [
    { command: 'next start -p 3000', port: 3000, reuseExistingServer: true, env: { EMAIL_TEST_MODE: 'true' } },
    { command: 'next start -p 3001', port: 3001, reuseExistingServer: true, env: { EMAIL_TEST_MODE: 'true', NEXT_PUBLIC_REVIEW_MODE: 'true' } },
  ],
  projects: [
    { name: 'public', testMatch: /public\.[^/]*\.spec\.ts$/, use: { ...devices['Desktop Chrome'], baseURL: 'http://localhost:3000' } },
    { name: 'review', testMatch: /review[^/]*\.spec\.ts$/, use: { ...devices['Desktop Chrome'], baseURL: 'http://localhost:3001' } },
  ],
})
