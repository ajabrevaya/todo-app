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

  // Shared settings for all the projects below
  use: {
    baseURL: 'http://127.0.0.1:8080',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },

  // Note: webServer is disabled since we run the server manually
  // To enable auto-start, uncomment below and ensure 'npm run start' works:
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://127.0.0.1:8080',
  //   reuseExistingServer: !process.env.CI,
  // },

  // Run tests in files with extensions .ts, .tsx, .test.ts etc
  testMatch: /.*\.spec\.ts/,

  // Reporter to use
  reporter: 'html',

  // Projects for major browsers
  // Note: WebKit is disabled due to macOS sandbox/permission issues
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    // WebKit disabled: causes permission errors on macOS sandbox
    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },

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
