import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright configuration for the todo app
 * See https://playwright.dev/docs/intro
 */
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,

  // Coverage collection (see tests/coverage/) is opt-in via COVERAGE=1
  // so everyday local runs aren't slowed down by instrumentation.
  globalSetup: './tests/coverage/global-setup.ts',
  globalTeardown: './tests/coverage/global-teardown.ts',

  // Shared settings for all the projects below
  use: {
    baseURL: 'http://127.0.0.1:8080',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },

  // Starts the app automatically so CI doesn't depend on a server
  // already being up; locally it reuses one you started by hand.
  webServer: {
    command: 'npm run start',
    url: 'http://127.0.0.1:8080',
    reuseExistingServer: !process.env.CI,
  },

  // Run tests in files with extensions .ts, .tsx, .test.ts etc
  testMatch: /.*\.spec\.ts/,

  // Reporter to use
  reporter: 'html',

  // Projects for major browsers
  // Note: WebKit fails locally on macOS sandbox permissions for some setups;
  // it runs fine in CI (Linux). Skip it locally with `--project=chromium --project=firefox` if needed.
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },

    // Test against branded browsers
    {
      name: 'Microsoft Edge',
      use: { ...devices['Desktop Edge'] },
    },

    {
      name: 'Google Chrome',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
