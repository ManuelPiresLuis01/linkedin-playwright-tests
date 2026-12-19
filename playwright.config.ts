import { defineConfig, devices } from '@playwright/test';
import { appConfig } from './config/environment.config';

export default defineConfig({
  testDir: './tests/ui/specs',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  timeout: appConfig.testTimeout,
  expect: { timeout: appConfig.expectTimeout },
  reporter: [['html', { outputFolder: 'reports/html', open: 'never' }]],
  outputDir: 'test-results',
  use: {
    baseURL: appConfig.baseUrl,
    headless: appConfig.headless,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
